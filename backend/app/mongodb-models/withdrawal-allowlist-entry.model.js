const mongoose = require("mongoose");

const WithdrawalAllowlistEntrySchema = new mongoose.Schema(
  {
    customerId: {
      type: String,
      required: true,
      index: true,
      trim: true,
    },

    walletAddress: {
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

    network: {
      type: String,
      required: true,
      trim: true,
    },

    label: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["ACTIVE", "PENDING_ACTIVATION", "BLOCKED", "REMOVED"],
      required: true,
    },

    activationAt: {
      type: Date,
      default: null,
    },

    hoursRemaining: {
      type: Number,
      required: true,
      min: 0,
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

WithdrawalAllowlistEntrySchema.index(
  {
    customerId: 1,
    walletAddress: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model(
  "WithdrawalAllowlistEntry",
  WithdrawalAllowlistEntrySchema
);
