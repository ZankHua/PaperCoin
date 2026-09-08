const mongoose = require("mongoose");

const DepositMemoStatusSchema = new mongoose.Schema(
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

    asset: {
      type: String,
      required: true,
      trim: true,
    },

    memoRequired: {
      type: Boolean,
      required: true,
    },

    expectedMemo: {
      type: String,
      default: null,
      trim: true,
    },

    providedMemo: {
      type: String,
      default: null,
      trim: true,
    },

    memoStatus: {
      type: String,
      enum: ["MATCH", "MISSING", "MISMATCH", "NOT_REQUIRED"],
      required: true,
    },

    recoveryStatus: {
      type: String,
      enum: ["AUTO_CREDIT", "MANUAL_REVIEW", "REJECTED"],
      required: true,
    },

    privateReference: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

DepositMemoStatusSchema.index(
  {
    customerId: 1,
    txHash: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model(
  "DepositMemoStatus",
  DepositMemoStatusSchema
);
