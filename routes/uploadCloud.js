const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadCloud');

// Single file upload
router.post('/single', upload.single('file'), (req, res) => {
  res.json({
    success: true,
    message: 'File uploaded to Cloudinary successfully!',
    file: req.file.path  // Cloudinary file URL
  });
});

// Multiple files upload
router.post('/multiple', upload.array('files', 5), (req, res) => {
  const urls = req.files.map(file => file.path);
  res.json({
    success: true,
    message: 'Files uploaded to Cloudinary successfully!',
    files: urls
  });
});

module.exports = router;