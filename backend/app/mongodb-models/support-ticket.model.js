const mongoose = require("mongoose");

const SupportTicketSchema = new mongoose.Schema(
  {
    ticketId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },

    authenticatedCustomerId: {
      type: String,
      required: true,
      index: true,
      trim: true,
    },

    resourceType: {
      type: String,
      enum: ["DEPOSIT", "WITHDRAWAL"],
      required: true,
    },

    subject: {
      type: String,
      required: true,
      trim: true,
    },

    bodyBase: {
      type: String,
      required: true,
    },

    transactionHash: {
      type: String,
      default: null,
      index: true,
      trim: true,
    },

    walletAddress: {
      type: String,
      default: null,
      index: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["OPEN", "CLOSED"],
      default: "OPEN",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "SupportTicket",
  SupportTicketSchema
);
