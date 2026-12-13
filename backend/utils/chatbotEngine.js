const { BotConfig, ChatSession, ChatMessage, ChannelIntegration } = require('../models/Chatbot');

// Default initial FAQs & Knowledge Base
const DEFAULT_FAQS = [
  {
    id: 'faq_1',
    question: 'What services do you offer?',
    answer: 'We provide full-stack web and mobile application development, enterprise AI integrations, UI/UX design, cloud architecture, and omnichannel messaging solutions.',
    category: 'Services',
    keywords: ['services', 'offer', 'what do you do', 'solutions', 'capabilities'],
  },
  {
    id: 'faq_2',
    question: 'What are your pricing plans?',
    answer: 'Our pricing is customized based on project scope. Web & Mobile solutions start at $999. Contact our sales team for an exact quote tailored to your requirements!',
    category: 'Pricing',
    keywords: ['price', 'pricing', 'cost', 'plans', 'rate', 'quote', 'package'],
  },
  {
    id: 'faq_3',
    question: 'How do I integrate WhatsApp or Instagram?',
    answer: 'You can easily connect Meta WhatsApp Cloud API or Instagram Graph API in our Admin Integration Hub by entering your Webhook URL and Token!',
    category: 'Integrations',
    keywords: ['whatsapp', 'instagram', 'integrate', 'connect', 'api', 'webhook'],
  },
  {
    id: 'faq_4',
    question: 'How can I contact support or a real representative?',
    answer: 'You can ask to speak with an agent right here! Our support team is available Monday to Friday, 9 AM to 6 PM EST. Email: support@crossover.com.',
    category: 'Support',
    keywords: ['contact', 'human', 'agent', 'support', 'help', 'representative', 'talk to person', 'call'],
  },
  {
    id: 'faq_5',
    question: 'Where are your offices located?',
    answer: 'Our global headquarters is based in San Francisco, CA with regional hubs across Europe and Asia Pacific.',
    category: 'General',
    keywords: ['office', 'location', 'where', 'address', 'headquarters'],
  },
];

const mongoose = require('mongoose');

// Helper to get or create bot configuration
async function getBotConfig() {
  const fallbackConfig = {
    botName: 'Aura Omnichannel AI',
    welcomeMessage: 'Hello! 👋 Welcome! How can I assist you today across WhatsApp, Instagram, Web, or Mobile App?',
    systemPrompt: 'You are an intelligent, friendly customer service assistant. Provide helpful answers, suggest next steps, and handle user inquiries.',
    primaryColor: '#3B82F6',
    theme: 'light',
    fallbackMessage: "I'm not quite sure about that specific detail. You can type 'human' to speak with our support team, or choose from one of the quick options below!",
    faqs: DEFAULT_FAQS,
    isActive: true,
    humanHandoffEnabled: true,
  };

  if (mongoose.connection.readyState !== 1) {
    return fallbackConfig;
  }

  try {
    let config = await BotConfig.findOne();
    if (!config) {
      config = await BotConfig.create(fallbackConfig);
    }
    return config;
  } catch (err) {
    return fallbackConfig;
  }
}


// Process incoming user text message and determine reply
async function processChatMessage({ channel, sessionId, text, customerName = 'User', customerHandle = 'guest' }) {
  const config = await getBotConfig();
  const lowerText = (text || '').toLowerCase().trim();

  // 1. Check for Human Agent Handoff trigger
  const handoffKeywords = ['human', 'agent', 'representative', 'support team', 'talk to person', 'real person', 'operator'];
  const isHandoffRequest = handoffKeywords.some(k => lowerText.includes(k));

  let botReply = '';
  let options = [];
  let isHandoff = false;

  if (isHandoffRequest && config.humanHandoffEnabled) {
    isHandoff = true;
    botReply = `🔔 I am escalating your session to a live Support Representative. An agent from our team will join this ${channel.toUpperCase()} chat shortly!`;
    options = ['View Operating Hours', 'Leave Email Message', 'Main Menu'];
  } else {
    // 2. FAQ Matcher
    let bestMatch = null;
    let maxScore = 0;

    const faqs = config.faqs || DEFAULT_FAQS;
    for (const faq of faqs) {
      let score = 0;
      const qLower = faq.question.toLowerCase();
      
      // Direct phrase match
      if (lowerText.includes(qLower) || qLower.includes(lowerText)) {
        score += 5;
      }
      
      // Keyword match
      if (faq.keywords && Array.isArray(faq.keywords)) {
        for (const kw of faq.keywords) {
          if (lowerText.includes(kw.toLowerCase())) {
            score += 2;
          }
        }
      }

      if (score > maxScore) {
        maxScore = score;
        bestMatch = faq;
      }
    }

    if (bestMatch && maxScore >= 2) {
      botReply = bestMatch.answer;
      options = ['Explore Services', 'Get Custom Quote', 'Talk to Human Agent'];
    } else if (lowerText === 'hello' || lowerText === 'hi' || lowerText === 'hey' || lowerText === 'start') {
      botReply = config.welcomeMessage;
      options = ['Our Services', 'Pricing & Quote', 'Integrations', 'Talk to Agent'];
    } else {
      // 3. Fallback AI response generator
      botReply = `${config.fallbackMessage}`;
      options = ['View Services', 'Get Pricing', 'Request Live Agent'];
    }
  }

  // 4. Channel specific formatting enhancement
  let channelFormattedPayload = {
    channel,
    sessionId,
    text: botReply,
    options,
    isHandoff,
  };

  if (channel === 'whatsapp') {
    // Format bold with WhatsApp markdown syntax (*text*)
    channelFormattedPayload.formattedText = `*${config.botName}*:\n\n${botReply}`;
  } else if (channel === 'instagram') {
    // Instagram DM style badge
    channelFormattedPayload.formattedText = `✨ ${botReply}`;
  } else if (channel === 'website') {
    channelFormattedPayload.formattedText = botReply;
  } else if (channel === 'mobile_app') {
    channelFormattedPayload.formattedText = botReply;
  }

  return channelFormattedPayload;
}

module.exports = {
  getBotConfig,
  processChatMessage,
  DEFAULT_FAQS,
};
