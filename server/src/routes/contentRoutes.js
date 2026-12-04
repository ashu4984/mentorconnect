const express = require('express');
const router = express.Router();
const { getPageContent, updatePageContent } = require('../controllers/contentController');
const { protect, authorize } = require('../middlewares/auth');

router
  .route('/:page')
  .get(getPageContent)
  // Only admins can update the content
  .put(protect, authorize('admin'), updatePageContent);

module.exports = router;
