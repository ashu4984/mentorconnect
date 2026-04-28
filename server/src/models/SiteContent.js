const mongoose = require('mongoose');

const siteContentSchema = new mongoose.Schema({
  page: {
    type: String,
    required: true,
    unique: true, // 'about' or 'resources'
  },
  content: {
    type: mongoose.Schema.Types.Mixed, // flexible JSON structure for any page content
    default: {}
  }
}, { timestamps: true });

module.exports = mongoose.model('SiteContent', siteContentSchema);
