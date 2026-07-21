// controllers/ticketController.js
// Handles maintenance tickets. When a ticket is opened or resolved, the
// linked asset's status is updated too, so the two stay in sync.

const Ticket = require('../models/Ticket');
const Asset = require('../models/Asset');

// @route  POST /api/tickets
// @access Private/Employee
const createTicket = async (req, res) => {
  try {
    const { assetId, issueDescription, priority } = req.body;

    if (!assetId || !issueDescription) {
      return res.status(400).json({ message: 'Please select an asset and describe the issue' });
    }

    const asset = await Asset.findById(assetId);
    if (!asset) {
      return res.status(404).json({ message: 'Asset not found' });
    }

    // Employees can only raise tickets for assets assigned to them
    if (!asset.assignedTo || asset.assignedTo.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only raise tickets for assets assigned to you' });
    }

    const ticket = await Ticket.create({
      asset: assetId,
      createdBy: req.user._id,
      issueDescription,
      priority: priority || 'Medium',
    });

    // Reflect the open issue on the asset itself
    asset.status = 'Under Maintenance';
    await asset.save();

    res.status(201).json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/tickets/my
// @access Private/Employee
const getMyTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find({ createdBy: req.user._id })
      .populate('asset', 'name serialNumber')
      .sort({ createdAt: -1 });

    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/tickets
// @access Private/Admin
// Supports: ?status=Open
const getAllTickets = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;

    const tickets = await Ticket.find(filter)
      .populate('asset', 'name serialNumber')
      .populate('createdBy', 'name email department')
      .sort({ createdAt: -1 });

    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  PUT /api/tickets/:id
// @access Private/Admin
// Body: { status, resolutionNotes }
const updateTicketStatus = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    const { status, resolutionNotes } = req.body;

    ticket.status = status ?? ticket.status;
    ticket.resolutionNotes = resolutionNotes ?? ticket.resolutionNotes;
    await ticket.save();

    // When a ticket is resolved, put the asset back into normal circulation
    if (status === 'Resolved') {
      const asset = await Asset.findById(ticket.asset);
      if (asset) {
        asset.status = asset.assignedTo ? 'Assigned' : 'Available';
        await asset.save();
      }
    }

    res.status(200).json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createTicket, getMyTickets, getAllTickets, updateTicketStatus };
