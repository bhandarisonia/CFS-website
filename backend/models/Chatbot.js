const mongoose = require('mongoose');

const botConfigSchema = new mongoose.Schema({
  botName: {
    type: String,
    default: 'Aura Omnichannel AI',
  },
  welcomeMessage: {
    type: String,
    default: 'Hello! 👋 Welcome to our platform. How can I help you today?',
  },
  systemPrompt: {
    type: String,
    default: 'You are an intelligent, multi-channel AI customer assistant for our business. Answer questions politely, concisely, and accurately regarding our products, services, operating hours, pricing, and support.',
  },
  primaryColor: {
    type: String,
    default: '#3B82F6',
  },
  theme: {
    type: String,
    enum: ['light', 'dark'],
    default: 'light',
  },
  fallbackMessage: {
    type: String,
    default: "I'm sorry, I couldn't quite understand that. Would you like to rephrase or speak with a human support agent?",
  },
  faqs: [
    {
      id: { type: String },
      question: { type: String, required: true },
      answer: { type: String, required: true },
      category: { type: String, default: 'General' },
      keywords: [{ type: String }],
    },
  ],
  isActive: {
    type: Boolean,
    default: true,
  },
  humanHandoffEnabled: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

const chatSessionSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    unique: true,
  },
  channel: {
    type: String,
    enum: ['whatsapp', 'instagram', 'website', 'mobile_app'],
    required: true,
  },
  customerName: {
    type: String,
    default: 'Customer',
  },
  customerHandle: {
    type: String,
    default: 'guest',
  },
  status: {
    type: String,
    enum: ['active', 'agent_handoff', 'closed'],
    default: 'active',
  },
  lastMessage: {
    type: String,
    default: '',
  },
  lastActivity: {
    type: Date,
    default: Date.now,
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {},
  },
}, { timestamps: true });

const chatMessageSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    index: true,
  },
  channel: {
    type: String,
    enum: ['whatsapp', 'instagram', 'website', 'mobile_app'],
    required: true,
  },
  sender: {
    type: String,
    enum: ['user', 'bot', 'agent'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  contentType: {
    type: String,
    enum: ['text', 'image', 'buttons', 'quick_replies'],
    default: 'text',
  },
  options: [{ type: String }],
  status: {
    type: String,
    enum: ['sent', 'delivered', 'read'],
    default: 'sent',
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

const channelIntegrationSchema = new mongoose.Schema({
  channel: {
    type: String,
    enum: ['whatsapp', 'instagram', 'website', 'mobile_app'],
    required: true,
    unique: true,
  },
  enabled: {
    type: Boolean,
    default: true,
  },
  webhookUrl: {
    type: String,
    default: '',
  },
  verifyToken: {
    type: String,
    default: 'cfs_omnichannel_verify_token_2026',
  },
  accessToken: {
    type: String,
    default: '',
  },
  appSecret: {
    type: String,
    default: '',
  },
  phoneNumberId: {
    type: String,
    default: '',
  },
  pageId: {
    type: String,
    default: '',
  },
  apiKey: {
    type: String,
    default: 'cfs_api_key_live_9981a2b',
  },
}, { timestamps: true });

const BotConfig = mongoose.models.BotConfig || mongoose.model('BotConfig', botConfigSchema);
const ChatSession = mongoose.models.ChatSession || mongoose.model('ChatSession', chatSessionSchema);
const ChatMessage = mongoose.models.ChatMessage || mongoose.model('ChatMessage', chatMessageSchema);
const ChannelIntegration = mongoose.models.ChannelIntegration || mongoose.model('ChannelIntegration', channelIntegrationSchema);

module.exports = {
  BotConfig,
  ChatSession,
  ChatMessage,
  ChannelIntegration,
};
