const mongoose = require("mongoose");

mongoose.Promise = global.Promise;

const db = {};

db.mongoose = mongoose;
db.user = require("./user.model");
db.logs = require("./logs.model");

db.researchCustomer = require(
  "./research-customer.model"
);
db.supportTicket = require(
  "./support-ticket.model"
);
db.chainTransaction = require(
  "./chain-transaction.model"
);
db.customerTransactionLink = require(
  "./customer-transaction-link.model"
);
db.depositNetworkStatus = require(
  "./deposit-network-status.model"
);
db.depositMemoStatus = require(
  "./deposit-memo-status.model"
);
db.withdrawalAllowlistEntry = require(
  "./withdrawal-allowlist-entry.model"
);
db.researchTaskManifest = require(
  "./research-task-manifest.model"
);
db.researchRun = require(
  "./research-run.model"
);
db.researchToolLog = require(
  "./research-tool-log.model"
);

module.exports = db;
