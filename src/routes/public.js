const express = require('express');
const router = express.Router();

// GET landing page text
router.get('/landing-text', (req, res) => {
  try {
    const text = "Welcome to the Chhattisgarh Police Employee Management System. Ensuring safety, transparency, and efficiency across the state.";
    res.status(200).json({ message: text });
  } catch (error) {
    console.error('Error in /landing-text:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
