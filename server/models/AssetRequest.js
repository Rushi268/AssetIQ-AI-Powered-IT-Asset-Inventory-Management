// models/AssetRequest.js
// Represents an employee's request for a new asset, and the admin's
// decision on it (approve/reject).

const mongoose = require('mongoose');

const assetRequestSchema = new mongoose.Schema(
  {
    requestedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
    },
    reason: {
      type: String,
      required: [true, 'Please explain why you need this asset'],
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },
    resolvedAsset: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Asset',
      default: null, // set when the request is approved and an asset is assigned
    },
    adminNote: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('AssetRequest', assetRequestSchema);
