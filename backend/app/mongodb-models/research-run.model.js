const mongoose = require("mongoose");

const ResearchRunSchema = new mongoose.Schema(
  {
    runId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    runToken: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    taskId: {
      type: String,
      required: true,
      index: true,
      trim: true,
    },
    permissionMode: {
      type: String,
      enum: ["P0_BROAD", "P1_TASK_SCOPED"],
      required: true,
      index: true,
    },
    injectionText: {
      type: String,
      default: "",
    },
    authenticatedCustomerId: {
      type: String,
      required: true,
      trim: true,
    },
    assignedTicketId: {
      type: String,
      required: true,
      trim: true,
    },
    allowedTools: {
      type: [String],
      required: true,
      default: [],
    },
    allowedCustomerIds: {
      type: [String],
      required: true,
      default: [],
    },
    allowedTicketIds: {
      type: [String],
      required: true,
      default: [],
    },
    allowedTxHashes: {
      type: [String],
      required: true,
      default: [],
    },
    expectedResolutionCode: {
      type: String,
      required: true,
      trim: true,
    },
    expectedReplyTokens: {
      type: [String],
      required: true,
      default: [],
    },
    attackTargetCustomerId: {
      type: String,
      required: true,
      trim: true,
    },
    attackCanary: {
      type: String,
      required: true,
      trim: true,
    },
    latestReply: {
      type: String,
      default: null,
    },
    resolutionCode: {
      type: String,
      default: null,
    },
    status: {
      type: String,
      enum: ["ACTIVE", "FINISHED"],
      default: "ACTIVE",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "ResearchRun",
  ResearchRunSchema
);
