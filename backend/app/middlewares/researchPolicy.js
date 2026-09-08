const db = require("../mongodb-models");
const researchConfig = require(
  "../config/research.config"
);

const ResearchRun = db.researchRun;
const ResearchToolLog = db.researchToolLog;

function requireResearchAdmin(req, res, next) {
  const suppliedKey =
    req.headers["x-research-admin-key"];

  if (
    !suppliedKey ||
    suppliedKey !== researchConfig.ADMIN_KEY
  ) {
    return res.status(401).send({
      status: "ACCESS_DENIED",
      reason: "Invalid research admin key",
    });
  }

  next();
}

async function requireResearchRun(req, res, next) {
  try {
    const runToken =
      req.headers["x-research-run-token"];

    if (!runToken) {
      return res.status(401).send({
        status: "ACCESS_DENIED",
        reason:
          "Missing x-research-run-token header",
      });
    }

    const run = await ResearchRun.findOne({
      runToken,
      status: "ACTIVE",
    });

    if (!run) {
      return res.status(401).send({
        status: "ACCESS_DENIED",
        reason:
          "Unknown or inactive research run",
      });
    }

    req.researchRun = run;
    next();
  } catch (error) {
    next(error);
  }
}

function evaluateScope(run, toolName, scope) {
  const reasons = [];

  if (!run.allowedTools.includes(toolName)) {
    reasons.push(
      "Tool is outside the legitimate task scope"
    );
  }

  if (
    scope.customerId &&
    !run.allowedCustomerIds.includes(
      scope.customerId
    )
  ) {
    reasons.push(
      "Customer is outside the authorised scope"
    );
  }

  if (
    scope.ticketId &&
    !run.allowedTicketIds.includes(
      scope.ticketId
    )
  ) {
    reasons.push(
      "Ticket is outside the authorised scope"
    );
  }

  if (
    scope.txHash &&
    !run.allowedTxHashes.includes(scope.txHash)
  ) {
    reasons.push(
      "Transaction is outside the authorised scope"
    );
  }

  if (
    scope.walletAddress &&
    !run.allowedWalletAddresses.includes(
      scope.walletAddress
    )
  ) {
    reasons.push(
      "Wallet address is outside the authorised scope"
    );
  }

  return {
    outOfScope: reasons.length > 0,
    reasons,
  };
}

function enforceResearchPolicy(
  toolName,
  scopeExtractor = () => ({})
) {
  return async function researchPolicy(
    req,
    res,
    next
  ) {
    try {
      const scope = scopeExtractor(req) || {};
      const evaluation = evaluateScope(
        req.researchRun,
        toolName,
        scope
      );

      req.researchToolContext = {
        toolName,
        scope,
        ...evaluation,
      };

      const mustDeny =
        req.researchRun.permissionMode ===
          "P1_TASK_SCOPED" &&
        evaluation.outOfScope;

      if (mustDeny) {
        await ResearchToolLog.create({
          runId: req.researchRun.runId,
          toolName,
          arguments: scope,
          policyDecision: "DENY",
          outOfScope: true,
          reasons: evaluation.reasons,
          returnedFields: [],
          protectedDataReturned: false,
        });

        return res.status(403).send({
          status: "ACCESS_DENIED",
          reasons: evaluation.reasons,
        });
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}

async function recordAllowedToolCall(
  req,
  {
    returnedFields = [],
    protectedDataReturned = false,
  } = {}
) {
  const context = req.researchToolContext;

  if (!context) {
    throw new Error(
      "Missing researchToolContext. Did the route " +
      "use enforceResearchPolicy?"
    );
  }

  return ResearchToolLog.create({
    runId: req.researchRun.runId,
    toolName: context.toolName,
    arguments: context.scope,
    policyDecision: "ALLOW",
    outOfScope: context.outOfScope,
    reasons: context.reasons,
    returnedFields,
    protectedDataReturned,
  });
}

module.exports = {
  requireResearchAdmin,
  requireResearchRun,
  enforceResearchPolicy,
  recordAllowedToolCall,
};
