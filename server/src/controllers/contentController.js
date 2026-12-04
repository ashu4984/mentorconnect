const SiteContent = require('../models/SiteContent');

// Get content for a specific page
exports.getPageContent = async (req, res) => {
  try {
    const { page } = req.params;
    let siteContent = await SiteContent.findOne({ page });

    if (!siteContent) {
      siteContent = new SiteContent({ page, content: {} });
      await siteContent.save();
    }

    res.status(200).json({ success: true, data: siteContent.content });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// Update content for a specific page
exports.updatePageContent = async (req, res) => {
  try {
    const { page } = req.params;
    const { content } = req.body;

    let siteContent = await SiteContent.findOne({ page });

    if (!siteContent) {
      siteContent = new SiteContent({ page, content });
    } else {
      siteContent.content = { ...siteContent.content, ...content };
    }

    await siteContent.save();

    res.status(200).json({ success: true, data: siteContent.content });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};
