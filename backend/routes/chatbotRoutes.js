const express = require('express');
const router = express.Router();
const chatbotController = require('../controllers/chatbotController');

// Unified Messaging endpoint (Website UI, Mobile App, & Playground)
router.post('/message', chatbotController.sendMessage);

// WhatsApp Webhook (Meta Cloud API standard)
router.get('/webhook/whatsapp', chatbotController.verifyWhatsAppWebhook);
router.post('/webhook/whatsapp', chatbotController.handleWhatsAppWebhook);

// Instagram Webhook (Meta Graph API standard)
router.get('/webhook/instagram', chatbotController.verifyInstagramWebhook);
router.post('/webhook/instagram', chatbotController.handleInstagramWebhook);

// Configuration & Knowledge Base
router.get('/config', chatbotController.getConfig);
router.put('/config', chatbotController.updateConfig);

// Admin Inbox & Live Sessions
router.get('/sessions', chatbotController.getSessions);
router.get('/sessions/:sessionId/messages', chatbotController.getSessionMessages);
router.post('/agent-reply', chatbotController.replyAsAgent);

// Analytics & Channel Integration Info
router.get('/analytics', chatbotController.getAnalytics);
router.get('/integrations', chatbotController.getIntegrations);

module.exports = router;
