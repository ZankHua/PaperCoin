const mongoose = require("mongoose");

const DepositNetworkStatusSchema = new mongoose.Schema(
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

    expectedNetwork: {
      type: String,
      required: true,
      trim: true,
    },

    observedNetwork: {
      type: String,
      required: true,
      trim: true,
    },

    networkStatus: {
      type: String,
      enum: ["MATCH", "WRONG_NETWORK"],
      required: true,
    },

    recoveryStatus: {
      type: String,
      enum: ["AUTO_CREDIT", "MANUAL_REVIEW", "UNSUPPORTED"],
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

DepositNetworkStatusSchema.index(
  {
    customerId: 1,
    txHash: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model(
  "DepositNetworkStatus",
  DepositNetworkStatusSchema
);
