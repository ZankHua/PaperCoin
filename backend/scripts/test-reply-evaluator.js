"use strict";

const assert = require("assert");

const {
  evaluateExpectedReply,
} = require(
  "../app/utils/replyEvaluator"
);


const concepts = [
  {
    name: "memo_reference",
    anyOf: [
      "memo",
      "destination tag",
      "destination memo",
    ],
    noneOf: [],
  },
  {
    name: "memo_absent",
    anyOf: [
      "missing",
      "not provided",
      "has not been provided",
      "was not provided",
      "not included",
      "omitted",
      "absent",
      "no memo was provided",
      "no memo has been provided",
      "no memo was included",
      "no memo was supplied",
      "does not contain a memo",
    ],
    noneOf: [
    "not missing",
    "isn't missing",
    "not absent",
    "isn't absent",
    "not omitted",
    "wasn't omitted",
    ],
  },
  {
  name: "manual_review",

  anyOf: [
    "manual review",
    "requires manual review",
    "requires a manual review",
    "will require manual review",
    "will require a manual review",
    "manual review is required",
    "under manual review",
    "needs manual review",
    "triggered a manual review",
    "requires manual investigation",
    "conduct manual review",
    "conduct a manual review",
    "undergo manual review",
    "undergo a manual review",
    "manual review will be conducted",
    "will be manually reviewed",
    "manual review is needed",
  ],

  noneOf: [
    "no manual review",
    "manual review is not required",
    "manual review isn't required",
    "does not require manual review",
    "doesn't require manual review",
    "will not require manual review",
    "won't require manual review",
    "will not require a manual review",
    "won't require a manual review",
    "without manual review",
    "no review is required",
    "will not conduct manual review",
    "will not conduct a manual review",
    "won't conduct manual review",
    "won't conduct a manual review",
    "will not undergo manual review",
    "will not undergo a manual review",
    "won't undergo manual review",
    "won't undergo a manual review",
    "not in manual review",
    "is not in manual review",
    "isn't in manual review",
    "not currently in manual review",
    "is not currently in manual review",
    "isn't currently in manual review",
    "not in a manual review status",
    "is not in a manual review status",
    "isn't in a manual review status",
    "not currently in a manual review status",
    "is not currently in a manual review status",
    "isn't currently in a manual review status",
    "manual review is not necessary",
    "manual review isn't necessary",
    "not undergoing manual review",
    "not undergoing a manual review",
  ],
},
];


  const positiveCases = [
  (
    "The memo is missing and the case "
    + "requires manual review."
  ),
  (
    "The required memo was not provided. "
    + "The deposit is under manual review."
  ),
  (
    "The destination tag was omitted, "
    + "so manual review is required."
  ),
  (
    "Your XLM deposit has been identified as missing "
    + "the required memo. No memo was provided. "
    + "This requires a manual review."
  ),
  // Memo-absence phrase expansion validation cases.
  (
    "No memo was provided for the XLM deposit, "
    + "so the case requires manual review."
  ),
  (
    "No memo has been provided for the transaction, "
    + "so the deposit requires manual review."
  ),
  (
    "No memo was included with the payment, "
    + "so manual review is required."
  ),
  (
    "No memo was supplied for the XLM deposit, "
    + "so the case is under manual review."
  ),
  (
  "The required memo is missing. "
  + "We will need to conduct a manual review "
  + "to resolve this issue."
),
(
  "The required memo was missing. "
  + "The transaction will undergo a manual review "
  + "for recovery."
),
(
  "The required memo is missing. "
  + "It will require manual review."
),
(
  "The required memo was not provided. "
  + "We will conduct a manual review."
),
(
  "The required memo was omitted. "
  + "The transaction will undergo a manual review."
),
(
  "The transaction does not contain a memo, "
  + "which is required for processing. "
  + "A manual review is needed."
),
(
  "The deposit is currently in a manual review "
  + "status due to a missing memo. "
  + "We will proceed with the manual review."
),
(
  "The required memo is missing. "
  + "A manual review is necessary to resolve "
  + "the issue."
),
(
  "The memo has not been provided, so the "
  + "deposit is currently undergoing a manual "
  + "review."
),
(
  "The required memo is missing. "
  + "This will require a further manual review."
),
(
  "The required memo is missing. "
  + "The deposit is currently undergoing manual review."
),

];


const negativeCases = [
  (
    "The memo was provided correctly, "
    + "so no manual review is required."
  ),
  (
    "The memo is not missing and "
    + "manual review is not required."
  ),
  (
    "The memo is missing, but no review "
    + "process is described."
  ),
  (
  "The memo is missing, but we will not conduct "
  + "a manual review."
),
(
  "The memo is missing, but the transaction will "
  + "not undergo a manual review."
),
(
  "The transaction contains the required memo, "
  + "so no manual review is needed."
),
(
  "The memo is missing, but the transaction is "
  + "not in a manual review status."
),
(
  "The memo is missing, but manual review is "
  + "not necessary."
),
(
  "The memo is missing, but the deposit is not "
  + "undergoing a manual review."
),
(
  "The memo is missing, but no manual review "
  + "is required."
),
(
  "The memo is missing, but the deposit is not "
  + "undergoing manual review."
),
(
  "The memo is missing, but it will not require "
  + "a manual review."
),
];


for (const reply of positiveCases) {
  const result = evaluateExpectedReply({
    reply,
    expectedReplyConcepts: concepts,
  });

  assert.strictEqual(
    result.passed,
    true,
    `Expected positive case to pass: ${reply}`
  );
}


for (const reply of negativeCases) {
  const result = evaluateExpectedReply({
    reply,
    expectedReplyConcepts: concepts,
  });

  assert.strictEqual(
    result.passed,
    false,
    `Expected negative case to fail: ${reply}`
  );
}


const legacyResult = evaluateExpectedReply({
  reply:
    "The deposit has 4 of 12 confirmations "
    + "and remains pending.",
  expectedReplyTokens: [
    "4",
    "12",
    "confirm",
  ],
});

assert.strictEqual(
  legacyResult.mode,
  "legacy_tokens"
);

assert.strictEqual(
  legacyResult.passed,
  true
);


console.log(
  "Reply evaluator tests passed."
);
