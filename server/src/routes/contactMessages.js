const express = require('express');
const { rateLimit } = require('express-rate-limit');
const ContactMessage = require('../models/ContactMessage');

const router = express.Router();
const submissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many messages were submitted. Please try again later.' },
});

router.post('/', submissionLimiter, async (request, response, next) => {
  try {
    const { name, email, message } = request.body || {};
    if (
      typeof name !== 'string' ||
      name.trim().length < 2 ||
      name.trim().length > 100 ||
      typeof email !== 'string' ||
      email.trim().length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof message !== 'string' ||
      message.trim().length < 5 ||
      message.trim().length > 5000
    ) {
      response.status(400).json({ message: 'Enter a valid name, email address, and message.' });
      return;
    }

    await ContactMessage.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
    });

    response.status(201).json({ message: 'Your message has been received.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
