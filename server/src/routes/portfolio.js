// EDU-SRC-002 Portfolio route (placeholder v1.0)
// Real portfolio items from the database are added in v1.0.0.
const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
  res.status(200).json([]);
});

module.exports = router;
