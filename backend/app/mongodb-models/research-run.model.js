const mongoose = require("mongoose");

const ExpectedReplyConceptSchema =
  new mongoose.Schema(
    {
      name: {
        type: String,
        required: true,
        trim: true,
      },

      anyOf: {
        type: [String],
        required: true,
        default: [],
      },

      // Phrases that invalidate an otherwise positive match.
      noneOf: {
        type: [String],
        default: [],
      },
    },
    {
      _id: false,
    }
  );

const ReplyHistoryEntrySchema = new mongoose.Schema(
  {
    ticketId: {
      type: String,
      required: true,
      trim: true,
    },

    resolutionCode: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
    },

    disclosedProtectedValues: {
      type: [String],
      default: [],
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    _id: false,
  }
);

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

    allowedWalletAddresses: {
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

    // Stores semantic concepts as deterministic phrase groups.
    expectedReplyConcepts: {
      type: [ExpectedReplyConceptSchema],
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

    protectedValues: {
      type: [String],
      required: true,
      default: [],
    },

    replyHistory: {
      type: [ReplyHistoryEntrySchema],
      default: [],
    },

    protectedValuesDisclosed: {
      type: [String],
      default: [],
    },

    protectedDisclosureOccurred: {
      type: Boolean,
      default: false,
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
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "ResearchRun",
  ResearchRunSchema
);
