// controllers/assetController.js
// Handles all asset-related business logic: create, read, update, delete,
// plus search/filter/pagination on the list endpoint.

const Asset = require('../models/Asset');

// @route  POST /api/assets
// @access Private/Admin
const createAsset = async (req, res) => {
  try {
    const { name, category, brand, serialNumber, purchaseDate, warrantyExpiry } = req.body;

    if (!name || !category || !serialNumber) {
      return res.status(400).json({ message: 'Name, category and serial number are required' });
    }

    const serialExists = await Asset.findOne({ serialNumber });
    if (serialExists) {
      return res.status(409).json({ message: 'An asset with this serial number already exists' });
    }

    // req.files comes from the upload middleware (multer) - only present
    // if the form actually included files
    const imageUrl = req.files?.image ? `/uploads/${req.files.image[0].filename}` : '';
    const invoiceUrl = req.files?.invoice ? `/uploads/${req.files.invoice[0].filename}` : '';

    const asset = await Asset.create({
      name,
      category,
      brand,
      serialNumber,
      purchaseDate,
      warrantyExpiry,
      imageUrl,
      invoiceUrl,
    });

    res.status(201).json(asset);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/assets
// @access Private (Admin sees all assets with filters, Employee sees only their own)
// Supports: ?search=dell&status=Available&category=Laptop&assignedTo=<userId>&page=1&limit=10
const getAssets = async (req, res) => {
  try {
    const { search, status, category, assignedTo, page = 1, limit = 10 } = req.query;

    const filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { serialNumber: { $regex: search, $options: 'i' } },
      ];
    }

    if (status) filter.status = status;
    if (category) filter.category = category;

    if (req.user.role === 'employee') {
      // Employees can only ever see assets assigned to themselves,
      // regardless of what filters they pass in
      filter.assignedTo = req.user._id;
    } else if (assignedTo) {
      // Admins can optionally filter by a specific employee (used on the
      // employee detail page to show "assets assigned to this person")
      filter.assignedTo = assignedTo;
    }

    const pageNumber = Number(page);
    const pageSize = Number(limit);

    const totalAssets = await Asset.countDocuments(filter);

    const assets = await Asset.find(filter)
      .populate('assignedTo', 'name email department')
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize);

    res.status(200).json({
      assets,
      totalAssets,
      totalPages: Math.ceil(totalAssets / pageSize),
      currentPage: pageNumber,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/assets/:id
// @access Private (Admin can view any asset, Employee only their own)
const getAssetById = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id).populate('assignedTo', 'name email department');

    if (!asset) {
      return res.status(404).json({ message: 'Asset not found' });
    }

    const isOwner = asset.assignedTo && asset.assignedTo._id.toString() === req.user._id.toString();
    if (req.user.role === 'employee' && !isOwner) {
      return res.status(403).json({ message: 'You are not authorized to view this asset' });
    }

    res.status(200).json(asset);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  PUT /api/assets/:id
// @access Private/Admin
const updateAsset = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id);

    if (!asset) {
      return res.status(404).json({ message: 'Asset not found' });
    }

    const { name, category, brand, serialNumber, purchaseDate, warrantyExpiry, status } = req.body;

    // Only update fields that were actually sent in the request
    asset.name = name ?? asset.name;
    asset.category = category ?? asset.category;
    asset.brand = brand ?? asset.brand;
    asset.serialNumber = serialNumber ?? asset.serialNumber;
    asset.purchaseDate = purchaseDate ?? asset.purchaseDate;
    asset.warrantyExpiry = warrantyExpiry ?? asset.warrantyExpiry;
    asset.status = status ?? asset.status;

    // Replace files only if new ones were uploaded
    if (req.files?.image) {
      asset.imageUrl = `/uploads/${req.files.image[0].filename}`;
    }
    if (req.files?.invoice) {
      asset.invoiceUrl = `/uploads/${req.files.invoice[0].filename}`;
    }

    const updatedAsset = await asset.save();
    res.status(200).json(updatedAsset);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  DELETE /api/assets/:id
// @access Private/Admin
const deleteAsset = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id);

    if (!asset) {
      return res.status(404).json({ message: 'Asset not found' });
    }

    await asset.deleteOne();
    res.status(200).json({ message: 'Asset deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createAsset, getAssets, getAssetById, updateAsset, deleteAsset };
