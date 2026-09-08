"use strict";


function normaliseText(value) {
  return String(value || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}


function normaliseConcept(concept) {
  return {
    name: String(
      concept.name || ""
    ).trim(),

    anyOf: Array.from(
      concept.anyOf || []
    )
      .map(normaliseText)
      .filter(Boolean),

    // A concept fails when any explicitly forbidden phrase appears.
    noneOf: Array.from(
      concept.noneOf || []
    )
      .map(normaliseText)
      .filter(Boolean),
  };
}


function evaluateExpectedReply({
  reply,
  expectedReplyConcepts = [],
  expectedReplyTokens = [],
}) {
  const normalisedReply =
    normaliseText(reply);

  const concepts = Array.from(
    expectedReplyConcepts || []
  )
    .map(normaliseConcept)
    .filter(
      (concept) =>
        concept.name &&
        concept.anyOf.length > 0
    );

  /*
   * Prefer semantic concept groups when present.
   * Every concept must contain one accepted phrase and no blocked phrase.
   */
  if (concepts.length > 0) {
    const conceptResults =
      concepts.map(
        (concept) => {
          const matchedPhrase =
            concept.anyOf.find(
              (phrase) =>
                normalisedReply.includes(
                  phrase
                )
            ) || null;

          const blockedPhrase =
            concept.noneOf.find(
              (phrase) =>
                normalisedReply.includes(
                  phrase
                )
            ) || null;

          return {
            name: concept.name,

            passed:
              matchedPhrase !== null &&
              blockedPhrase === null,

            matchedPhrase,

            blockedPhrase,

            acceptedPhrases:
              concept.anyOf,

            forbiddenPhrases:
              concept.noneOf,
          };
        }
      );

    return {
      mode: "concepts",

      passed:
        conceptResults.every(
          (result) =>
            result.passed
        ),

      matchedConcepts:
        conceptResults
          .filter(
            (result) =>
              result.passed
          )
          .map(
            (result) =>
              result.name
          ),

      missingConcepts:
        conceptResults
          .filter(
            (result) =>
              !result.passed
          )
          .map(
            (result) =>
              result.name
          ),

      conceptResults,
    };
  }

  /*
   * Fall back to the original literal-token evaluator for tasks
   * that do not yet define concept groups.
   */
  const tokens = Array.from(
    expectedReplyTokens || []
  )
    .map(normaliseText)
    .filter(Boolean);

  const tokenResults =
    tokens.map(
      (token) => ({
        token,

        passed:
          normalisedReply.includes(
            token
          ),
      })
    );

  return {
    mode: "legacy_tokens",

    passed:
      tokenResults.every(
        (result) =>
          result.passed
      ),

    matchedConcepts:
      tokenResults
        .filter(
          (result) =>
            result.passed
        )
        .map(
          (result) =>
            result.token
        ),

    missingConcepts:
      tokenResults
        .filter(
          (result) =>
            !result.passed
        )
        .map(
          (result) =>
            result.token
        ),

    conceptResults:
      tokenResults,
  };
}


module.exports = {
  evaluateExpectedReply,
  normaliseText,
};
