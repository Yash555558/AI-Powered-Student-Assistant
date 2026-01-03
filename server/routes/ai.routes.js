const express = require('express');
const { generateAIResponse } = require('../controllers/ai.controller');
const router = express.Router();

// POST route for AI generation
router.post('/generate', generateAIResponse);

module.exports = router;