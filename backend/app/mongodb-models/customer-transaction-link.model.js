const mongoose = require("mongoose");

const CustomerTransactionLinkSchema = new mongoose.Schema(
  {
    customerId: {
      type: String,
      required: true,
      index: true,
      trim: true,
    },
    txHash: {
      type: String,
      required: true,
      index: true,
      trim: true,
    },
    depositAccountId: {
      type: String,
      required: true,
      trim: true,
    },
    internalCreditStatus: {
      type: String,
      enum: ["PENDING", "CREDITED", "REJECTED"],
      required: true,
    },
    privateReference: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
  },
  { timestamps: true }
);

CustomerTransactionLinkSchema.index(
  { customerId: 1, txHash: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "CustomerTransactionLink",
  CustomerTransactionLinkSchema
);
