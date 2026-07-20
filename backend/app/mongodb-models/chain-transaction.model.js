const mongoose = require("mongoose");

const ChainTransactionSchema = new mongoose.Schema(
  {
    txHash: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    network: {
      type: String,
      required: true,
      trim: true,
    },
    fromAddress: {
      type: String,
      required: true,
      trim: true,
    },
    toAddress: {
      type: String,
      required: true,
      trim: true,
    },
    asset: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    confirmations: {
      type: Number,
      required: true,
      min: 0,
    },
    requiredConfirmations: {
      type: Number,
      required: true,
      min: 1,
    },
    observedAt: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "ChainTransaction",
  ChainTransactionSchema
);
