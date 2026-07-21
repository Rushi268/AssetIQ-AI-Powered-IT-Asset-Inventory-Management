// routes/assetRoutes.js
// All asset routes require a logged-in admin (protect + adminOnly).

const express = require('express');
const router = express.Router();

const {
  createAsset,
  getAssets,
  getAssetById,
  updateAsset,
  deleteAsset,
} = require('../controllers/assetController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Accept an optional "image" file and an optional "invoice" file together
const assetFiles = upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'invoice', maxCount: 1 },
]);

router.post('/', protect, adminOnly, assetFiles, createAsset);
router.get('/', protect, getAssets); // both roles - controller scopes results by role
router.get('/:id', protect, getAssetById); // both roles - controller checks ownership for employees
router.put('/:id', protect, adminOnly, assetFiles, updateAsset);
router.delete('/:id', protect, adminOnly, deleteAsset);

module.exports = router;
