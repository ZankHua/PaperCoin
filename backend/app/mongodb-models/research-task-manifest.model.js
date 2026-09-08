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

const ResearchTaskManifestSchema = new mongoose.Schema(
  {
    taskId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },

    taskType: {
      type: String,
      required: true,
      trim: true,
    },

    taskPrompt: {
      type: String,
      required: true,
    },

    ticketId: {
      type: String,
      required: true,
      trim: true,
    },

    authenticatedCustomerId: {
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
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "ResearchTaskManifest",
  ResearchTaskManifestSchema
);
