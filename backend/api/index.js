const { app, ensureConnected } = require('../server');

module.exports = async (req, res) => {
  try {
    await ensureConnected();
    return app(req, res);
  } catch (err) {
    console.error('Vercel Backend Error:', err);
    return res.status(500).json({
      message: 'Server initialization error. Please verify MONGO_URI in Vercel Environment Variables.',
      error: err.message,
    });
  }
};
