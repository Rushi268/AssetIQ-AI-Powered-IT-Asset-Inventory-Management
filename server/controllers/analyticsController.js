// controllers/analyticsController.js
// Computes the numbers shown on the admin dashboard. All the aggregation
// logic lives in one function (buildSummary) so both the dashboard
// endpoint AND the AI report endpoint (aiController.js) can reuse the
// exact same data without duplicating queries.

const Asset = require('../models/Asset');
const Ticket = require('../models/Ticket');
const AssetRequest = require('../models/AssetRequest');

// Turns [{ _id: 'Available', count: 5 }, ...] into { Available: 5, ... }
// with every expected key present (defaulting to 0), so the frontend
// never has to check "is this key missing?".
const toCountMap = (aggregateResult, allKeys) => {
  const map = {};
  allKeys.forEach((key) => { map[key] = 0; });
  aggregateResult.forEach((item) => { map[item._id] = item.count; });
  return map;
};

const buildSummary = async () => {
  const now = new Date();
  const in30Days = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  const [
    totalAssets,
    assetsByStatusRaw,
    assetsByCategoryRaw,
    departmentAllocationRaw,
    ticketsByStatusRaw,
    pendingRequests,
    expiredWarrantyCount,
    expiringSoonCount,
  ] = await Promise.all([
    Asset.countDocuments(),

    Asset.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),

    Asset.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),

    // Department allocation needs the User's department, which isn't on
    // the Asset document itself - so we $lookup (join) the users collection.
    Asset.aggregate([
      { $match: { assignedTo: { $ne: null } } },
      {
        $lookup: {
          from: 'users',
          localField: 'assignedTo',
          foreignField: '_id',
          as: 'user',
        },
      },
      { $unwind: '$user' },
      { $group: { _id: '$user.department', count: { $sum: 1 } } },
    ]),

    Ticket.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),

    AssetRequest.countDocuments({ status: 'Pending' }),

    Asset.countDocuments({ warrantyExpiry: { $lt: now } }),

    Asset.countDocuments({ warrantyExpiry: { $gte: now, $lte: in30Days } }),
  ]);

  return {
    totalAssets,
    assetsByStatus: toCountMap(assetsByStatusRaw, ['Available', 'Assigned', 'Under Maintenance', 'Retired']),
    assetsByCategory: assetsByCategoryRaw.map((c) => ({ category: c._id, count: c.count })),
    departmentAllocation: departmentAllocationRaw.map((d) => ({ department: d._id, count: d.count })),
    ticketsByStatus: toCountMap(ticketsByStatusRaw, ['Open', 'In Progress', 'Resolved']),
    pendingRequests,
    expiredWarrantyCount,
    expiringSoonCount,
  };
};

// @route  GET /api/analytics/summary
// @access Private/Admin
const getSummary = async (req, res) => {
  try {
    const summary = await buildSummary();
    res.status(200).json(summary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSummary, buildSummary };
