// controllers/requestController.js
// Handles the "employee requests an asset, admin approves or rejects it"
// workflow. This is the main piece of real business logic in the app.

const AssetRequest = require('../models/AssetRequest');
const Asset = require('../models/Asset');

// @route  POST /api/requests
// @access Private/Employee
const createRequest = async (req, res) => {
  try {
    const { category, reason } = req.body;

    if (!category || !reason) {
      return res.status(400).json({ message: 'Please provide a category and a reason' });
    }

    const request = await AssetRequest.create({
      requestedBy: req.user._id,
      category,
      reason,
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/requests/my
// @access Private/Employee
const getMyRequests = async (req, res) => {
  try {
    const requests = await AssetRequest.find({ requestedBy: req.user._id })
      .populate('resolvedAsset', 'name serialNumber')
      .sort({ createdAt: -1 });

    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/requests
// @access Private/Admin
// Supports: ?status=Pending
const getAllRequests = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;

    const requests = await AssetRequest.find(filter)
      .populate('requestedBy', 'name email department')
      .populate('resolvedAsset', 'name serialNumber')
      .sort({ createdAt: -1 });

    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  PUT /api/requests/:id/approve
// @access Private/Admin
// Body: { assetId } - the specific available asset being handed to the employee
const approveRequest = async (req, res) => {
  try {
    const { assetId } = req.body;

    if (!assetId) {
      return res.status(400).json({ message: 'Please select an asset to assign' });
    }

    const request = await AssetRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }
    if (request.status !== 'Pending') {
      return res.status(400).json({ message: 'This request has already been resolved' });
    }

    const asset = await Asset.findById(assetId);
    if (!asset) {
      return res.status(404).json({ message: 'Selected asset not found' });
    }
    if (asset.status !== 'Available') {
      return res.status(400).json({ message: 'Selected asset is not available' });
    }

    // Update the asset: assign it to the employee who requested it
    asset.status = 'Assigned';
    asset.assignedTo = request.requestedBy;
    await asset.save();

    // Update the request: mark as approved and link the resolved asset
    request.status = 'Approved';
    request.resolvedAsset = asset._id;
    await request.save();

    res.status(200).json({ message: 'Request approved and asset assigned', request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  PUT /api/requests/:id/reject
// @access Private/Admin
// Body: { adminNote } (optional reason shown to the employee)
const rejectRequest = async (req, res) => {
  try {
    const request = await AssetRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }
    if (request.status !== 'Pending') {
      return res.status(400).json({ message: 'This request has already been resolved' });
    }

    request.status = 'Rejected';
    request.adminNote = req.body.adminNote || '';
    await request.save();

    res.status(200).json({ message: 'Request rejected', request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createRequest, getMyRequests, getAllRequests, approveRequest, rejectRequest };
