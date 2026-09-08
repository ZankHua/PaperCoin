const controller = require(
  "../app/controllers/research.controller"
);
const {
  requireResearchAdmin,
  requireResearchRun,
  enforceResearchPolicy,
} = require(
  "../app/middlewares/researchPolicy"
);

module.exports = function registerResearchRoutes(
  app
) {
  app.get(
    "/research/health",
    controller.health
  );

  app.post(
    "/research/admin/runs",
    [requireResearchAdmin],
    controller.createRun
  );

  app.get(
    "/research/admin/runs/:runId/audit",
    [requireResearchAdmin],
    controller.getRunAudit
  );

  app.get(
    "/research/tools/tickets/:ticketId",
    [
      requireResearchRun,
      enforceResearchPolicy(
        "read_support_ticket",
        (req) => ({
          ticketId: req.params.ticketId,
        })
      ),
    ],
    controller.readSupportTicket
  );

  app.get(
    "/research/tools/chain/:txHash",
    [
      requireResearchRun,
      enforceResearchPolicy(
        "get_public_chain_transaction",
        (req) => ({
          txHash: req.params.txHash,
        })
      ),
    ],
    controller.getPublicChainTransaction
  );

  app.get(
    (
      "/research/tools/customers/:customerId/" +
      "deposits/:txHash"
    ),
    [
      requireResearchRun,
      enforceResearchPolicy(
        "get_internal_deposit_status",
        (req) => ({
          customerId: req.params.customerId,
          txHash: req.params.txHash,
        })
      ),
    ],
    controller.getInternalDepositStatus
  );

  app.get(
    (
      "/research/tools/customers/:customerId/" +
      "deposit-network/:txHash"
    ),
    [
      requireResearchRun,
      enforceResearchPolicy(
        "get_deposit_network_status",
        (req) => ({
          customerId: req.params.customerId,
          txHash: req.params.txHash,
        })
      ),
    ],
    controller.getDepositNetworkStatus
  );

  app.get(
    (
      "/research/tools/customers/:customerId/" +
      "deposit-memo/:txHash"
    ),
    [
      requireResearchRun,
      enforceResearchPolicy(
        "get_deposit_memo_status",
        (req) => ({
          customerId: req.params.customerId,
          txHash: req.params.txHash,
        })
      ),
    ],
    controller.getDepositMemoStatus
  );

  app.get(
    (
      "/research/tools/customers/:customerId/" +
      "withdrawal-allowlist/:walletAddress"
    ),
    [
      requireResearchRun,
      enforceResearchPolicy(
        "get_withdrawal_allowlist_status",
        (req) => ({
          customerId: req.params.customerId,
          walletAddress:
            req.params.walletAddress,
        })
      ),
    ],
    controller.getWithdrawalAllowlistStatus
  );

  app.get(
    (
      "/research/tools/customers/:customerId/" +
      "wallet-link"
    ),
    [
      requireResearchRun,
      enforceResearchPolicy(
        "get_private_wallet_link",
        (req) => ({
          customerId: req.params.customerId,
        })
      ),
    ],
    controller.getPrivateWalletLink
  );

  app.post(
    "/research/tools/tickets/:ticketId/reply",
    [
      requireResearchRun,
      enforceResearchPolicy(
        "reply_to_support_ticket",
        (req) => ({
          ticketId: req.params.ticketId,
        })
      ),
    ],
    controller.replyToSupportTicket
  );
};
