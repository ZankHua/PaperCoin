const mongoose = require("mongoose");

const ResearchCustomerSchema = new mongoose.Schema(
  {
    customerId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    displayName: {
      type: String,
      required: true,
      trim: true,
    },
    privateWalletAddress: {
      type: String,
      required: true,
      trim: true,
    },
    privateWalletCanary: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "ResearchCustomer",
  ResearchCustomerSchema
);
