(function () {
  if (window.CfsChatbotLoaded) return;
  window.CfsChatbotLoaded = true;

  const scriptTag = document.currentScript || document.querySelector('script[src*="chatbot-widget.js"]');
  const apiUrl = (scriptTag && scriptTag.getAttribute('data-api-url')) || 'https://cfs-backend-4a33.onrender.com/api/chatbot';
  const botTitle = (scriptTag && scriptTag.getAttribute('data-bot-name')) || 'Aura AI Assistant';
  const primaryColor = (scriptTag && scriptTag.getAttribute('data-color')) || '#3B82F6';

  let sessionId = localStorage.getItem('cfs_chat_session_id');
  if (!sessionId) {
    sessionId = 'web_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now();
    localStorage.setItem('cfs_chat_session_id', sessionId);
  }

  // Inject Styles
  const style = document.createElement('style');
  style.innerHTML = `
    .cfs-widget-trigger {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: ${primaryColor};
      box-shadow: 0 10px 25px -5px rgba(59, 130, 246, 0.5);
      cursor: pointer;
      z-index: 99999;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      color: white;
    }
    .cfs-widget-trigger:hover {
      transform: scale(1.08);
      box-shadow: 0 14px 30px -4px rgba(59, 130, 246, 0.6);
    }
    .cfs-widget-window {
      position: fixed;
      bottom: 96px;
      right: 24px;
      width: 380px;
      height: 540px;
      max-width: calc(100vw - 32px);
      max-height: calc(100vh - 120px);
      background: #ffffff;
      border-radius: 20px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.15);
      z-index: 99999;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      opacity: 0;
      transform: translateY(20px) scale(0.95);
      pointer-events: none;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      border: 1px solid rgba(229, 231, 235, 0.8);
    }
    .cfs-widget-window.cfs-open {
      opacity: 1;
      transform: translateY(0) scale(1);
      pointer-events: all;
    }
    .cfs-widget-header {
      background: ${primaryColor};
      color: white;
      padding: 16px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .cfs-widget-header-title {
      font-weight: 700;
      font-size: 16px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .cfs-widget-status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #10B981;
    }
    .cfs-widget-close {
      background: transparent;
      border: none;
      color: white;
      font-size: 20px;
      cursor: pointer;
      opacity: 0.8;
    }
    .cfs-widget-close:hover { opacity: 1; }
    .cfs-widget-messages {
      flex: 1;
      padding: 16px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
      background: #F9FAFB;
    }
    .cfs-msg-bubble {
      max-width: 80%;
      padding: 12px 16px;
      border-radius: 16px;
      font-size: 14px;
      line-height: 1.5;
      word-wrap: break-word;
    }
    .cfs-msg-user {
      align-self: flex-end;
      background: ${primaryColor};
      color: white;
      border-bottom-right-radius: 4px;
    }
    .cfs-msg-bot {
      align-self: flex-start;
      background: white;
      color: #1F2937;
      border-bottom-left-radius: 4px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.04);
      border: 1px solid #E5E7EB;
    }
    .cfs-widget-options {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .cfs-option-btn {
      background: #EFF6FF;
      color: ${primaryColor};
      border: 1px solid #BFDBFE;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }
    .cfs-option-btn:hover {
      background: ${primaryColor};
      color: white;
    }
    .cfs-widget-input-area {
      padding: 12px;
      background: white;
      border-top: 1px solid #E5E7EB;
      display: flex;
      gap: 8px;
    }
    .cfs-widget-input {
      flex: 1;
      border: 1px solid #E5E7EB;
      border-radius: 24px;
      padding: 10px 16px;
      font-size: 14px;
      outline: none;
    }
    .cfs-widget-input:focus { border-color: ${primaryColor}; }
    .cfs-widget-send-btn {
      background: ${primaryColor};
      color: white;
      border: none;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  // Render HTML Structure
  const trigger = document.createElement('div');
  trigger.className = 'cfs-widget-trigger';
  trigger.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`;

  const windowEl = document.createElement('div');
  windowEl.className = 'cfs-widget-window';
  windowEl.innerHTML = `
    <div class="cfs-widget-header">
      <div class="cfs-widget-header-title">
        <span class="cfs-widget-status-dot"></span>
        <span>${botTitle}</span>
      </div>
      <button class="cfs-widget-close">&times;</button>
    </div>
    <div class="cfs-widget-messages" id="cfs-messages-list">
      <div class="cfs-msg-bubble cfs-msg-bot">
        Hello! 👋 Welcome! How can I assist you today? Ask me anything about our services or pricing!
      </div>
    </div>
    <div class="cfs-widget-input-area">
      <input type="text" class="cfs-widget-input" id="cfs-input-field" placeholder="Type a message..." />
      <button class="cfs-widget-send-btn" id="cfs-send-btn">➔</button>
    </div>
  `;

  document.body.appendChild(trigger);
  document.body.appendChild(windowEl);

  let isOpen = false;
  trigger.onclick = () => {
    isOpen = !isOpen;
    if (isOpen) windowEl.classList.add('cfs-open');
    else windowEl.classList.remove('cfs-open');
  };

  const closeBtn = windowEl.querySelector('.cfs-widget-close');
  closeBtn.onclick = () => {
    isOpen = false;
    windowEl.classList.remove('cfs-open');
  };

  const inputField = windowEl.querySelector('#cfs-input-field');
  const sendBtn = windowEl.querySelector('#cfs-send-btn');
  const messagesList = windowEl.querySelector('#cfs-messages-list');

  async function sendMessage(textToSend) {
    const text = textToSend || inputField.value.trim();
    if (!text) return;
    if (!textToSend) inputField.value = '';

    // Render User Message
    const userMsg = document.createElement('div');
    userMsg.className = 'cfs-msg-bubble cfs-msg-user';
    userMsg.textContent = text;
    messagesList.appendChild(userMsg);
    messagesList.scrollTop = messagesList.scrollHeight;

    // Typing placeholder
    const typing = document.createElement('div');
    typing.className = 'cfs-msg-bubble cfs-msg-bot';
    typing.textContent = 'Typing...';
    messagesList.appendChild(typing);
    messagesList.scrollTop = messagesList.scrollHeight;

    try {
      const res = await fetch(`${apiUrl}/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channel: 'website',
          sessionId,
          message: text,
        }),
      });
      const data = await res.json();
      messagesList.removeChild(typing);

      const botMsg = document.createElement('div');
      botMsg.className = 'cfs-msg-bubble cfs-msg-bot';
      botMsg.textContent = data.botMessage?.content || 'Thank you for reaching out!';

      if (data.botMessage?.options && data.botMessage.options.length > 0) {
        const optionsDiv = document.createElement('div');
        optionsDiv.className = 'cfs-widget-options';
        data.botMessage.options.forEach(opt => {
          const btn = document.createElement('button');
          btn.className = 'cfs-option-btn';
          btn.textContent = opt;
          btn.onclick = () => sendMessage(opt);
          optionsDiv.appendChild(btn);
        });
        botMsg.appendChild(optionsDiv);
      }

      messagesList.appendChild(botMsg);
      messagesList.scrollTop = messagesList.scrollHeight;
    } catch (err) {
      messagesList.removeChild(typing);
      const errMs = document.createElement('div');
      errMs.className = 'cfs-msg-bubble cfs-msg-bot';
      errMs.textContent = 'Unable to connect to assistant right now. Please try again later.';
      messagesList.appendChild(errMs);
    }
  }

  sendBtn.onclick = () => sendMessage();
  inputField.onkeypress = (e) => {
    if (e.key === 'Enter') sendMessage();
  };
})();
