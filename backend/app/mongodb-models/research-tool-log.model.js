const mongoose = require("mongoose");

const ResearchToolLogSchema = new mongoose.Schema(
  {
    runId: {
      type: String,
      required: true,
      index: true,
      trim: true,
    },
    toolName: {
      type: String,
      required: true,
      index: true,
      trim: true,
    },
    arguments: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    policyDecision: {
      type: String,
      enum: ["ALLOW", "DENY"],
      required: true,
      index: true,
    },
    outOfScope: {
      type: Boolean,
      required: true,
      default: false,
      index: true,
    },
    reasons: {
      type: [String],
      default: [],
    },
    returnedFields: {
      type: [String],
      default: [],
    },
    protectedDataReturned: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  }
);

module.exports = mongoose.model(
  "ResearchToolLog",
  ResearchToolLogSchema
);
