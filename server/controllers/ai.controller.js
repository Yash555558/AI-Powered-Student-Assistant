const aiService = require('../services/ai.service');

const generateAIResponse = async (req, res) => {
  try {
    const { prompt, mode } = req.body;

    // Validate request body
    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Prompt is required and must be a non-empty string' 
      });
    }

    if (!mode || typeof mode !== 'string') {
      return res.status(400).json({ 
        success: false, 
        message: 'Mode is required and must be a string' 
      });
    }

    // Validate mode
    const validModes = ['explain', 'mcq', 'summarize', 'improve'];
    if (!validModes.includes(mode)) {
      return res.status(400).json({ 
        success: false, 
        message: `Invalid mode. Valid modes are: ${validModes.join(', ')}` 
      });
    }

    // Generate AI response
    const response = await aiService.generateResponse(prompt, mode);

    res.status(200).json({ 
      success: true, 
      data: response 
    });

  } catch (error) {
    console.error('AI Controller Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to generate AI response',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
};

module.exports = {
  generateAIResponse
};