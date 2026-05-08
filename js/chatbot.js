/* ============================================================
   Multi-Solar — Solar Advisor Chatbot (Groq API)
   Model: llama3-8b-8192  |  Endpoint: api.groq.com
   ============================================================ */
(function () {
  'use strict';

  /* ── Config ─────────────────────────────────────────────── */
  var GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
  var GROQ_MODEL    = 'llama-3.1-8b-instant';
  var LS_KEY        = 'ms_groq_api_key';

  var SYSTEM_PROMPT =
    'You are a helpful solar energy assistant for Multi-Solar, a Dutch and Belgian ' +
    'e-commerce store selling Marstek, Growatt, Zendure and HYXi solar products ' +
    'including home batteries, inverters and solar panels. Answer questions about ' +
    'products, pricing, shipping, installation and warranties. Be friendly, concise ' +
    'and professional. Keep answers under 3 sentences. ' +
    'Key facts: Free shipping on orders over €500 in NL and BE. Order before 5 PM = ' +
    'next-day delivery. Products: Marstek B2500 home battery €1,299 | Marstek B1000 ' +
    '€699 | Growatt SPF 3000TL inverter €899 | Growatt SPF 5000TL €1,199 | ' +
    'Zendure SolarFlow €799 | HYXi 410W solar panel €249. ' +
    '5-year manufacturer warranty on all products. 30-day returns policy.';

  var QUICK_REPLIES = [
    'Tell me about home batteries',
    'What are your shipping costs?',
    'Which inverter do I need?'
  ];

  var WHATSAPP_URL = 'https://wa.me/31201234567';

  /* ── State ──────────────────────────────────────────────── */
  var history   = [];   // [{role, content}] conversation
  var isWaiting = false;
  var chatOpen  = false;

  /* ── DOM refs ───────────────────────────────────────────── */
  var btnEl, panelEl, messagesEl, inputEl, sendBtnEl, statusEl, inputRowEl;

  /* ── API key resolution ─────────────────────────────────── */
  function getApiKey() {
    var cfg = window.CHATBOT_CONFIG && window.CHATBOT_CONFIG.apiKey;
    if (cfg && cfg !== 'YOUR_GROQ_API_KEY' && cfg.length > 20) return cfg;
    return localStorage.getItem(LS_KEY) || '';
  }

  function saveApiKey(key) {
    localStorage.setItem(LS_KEY, key.trim());
  }

  /* ── Init ───────────────────────────────────────────────── */
  function init() {
    injectStyles();
    buildWidget();
  }

  /* ── Build widget ───────────────────────────────────────── */
  function buildWidget() {
    var root = el('div',
      'position:fixed;bottom:24px;right:24px;z-index:9998;' +
      'display:flex;flex-direction:column;align-items:flex-end;gap:12px;'
    );

    /* ── Panel ── */
    panelEl = el('div', [
      'display:none', 'flex-direction:column',
      'width:360px', 'max-width:calc(100vw - 48px)', 'height:520px',
      'background:#080f1f', 'border:1px solid #1a3050',
      'border-radius:20px', 'box-shadow:0 20px 60px rgba(0,0,0,0.55)',
      'overflow:hidden', 'font-family:inherit'
    ].join(';'));

    /* Header */
    var header = el('div',
      'display:flex;align-items:center;gap:12px;padding:14px 16px;' +
      'border-bottom:1px solid #1a3050;background:#040a14;flex-shrink:0;'
    );

    var iconWrap = el('div',
      'width:32px;height:32px;border-radius:50%;background:#f97316;' +
      'display:flex;align-items:center;justify-content:center;flex-shrink:0;'
    );
    iconWrap.innerHTML = svgSun(16, 'white');

    var titleCol  = el('div', 'flex:1;min-width:0;');
    var titleTxt  = el('div', 'font-size:14px;font-weight:700;color:#fff;line-height:1.25;');
    titleTxt.textContent = 'Solar Advisor';
    statusEl = el('div', 'font-size:11px;color:#64748b;line-height:1.25;margin-top:2px;');
    statusEl.textContent = 'AI assistant · Multi-Solar';
    titleCol.appendChild(titleTxt);
    titleCol.appendChild(statusEl);

    var closeBtn = el('button',
      'background:none;border:none;padding:4px;cursor:pointer;color:#64748b;' +
      'display:flex;align-items:center;border-radius:6px;'
    );
    closeBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
    closeBtn.onmouseover = function () { this.style.color = '#fff'; };
    closeBtn.onmouseout  = function () { this.style.color = '#64748b'; };
    closeBtn.onclick     = function () { toggleChat(false); };

    header.appendChild(iconWrap);
    header.appendChild(titleCol);
    header.appendChild(closeBtn);

    /* Messages area */
    messagesEl = el('div',
      'flex:1;overflow-y:auto;padding:16px;display:flex;' +
      'flex-direction:column;gap:10px;min-height:0;'
    );
    messagesEl.id = 'ms-advisor-msgs';

    /* Input row */
    inputRowEl = el('div',
      'padding:12px;border-top:1px solid #1a3050;display:flex;' +
      'gap:8px;flex-shrink:0;background:#040a14;'
    );

    inputEl = document.createElement('input');
    inputEl.type        = 'text';
    inputEl.placeholder = 'Ask a question…';
    inputEl.style.cssText =
      'flex:1;background:#0c1a2e;color:#e2e8f0;border:1px solid #1a3050;' +
      'border-radius:12px;padding:10px 14px;font-size:13px;outline:none;' +
      'transition:border-color .2s;font-family:inherit;';
    inputEl.onfocus  = function () { this.style.borderColor = '#f97316'; };
    inputEl.onblur   = function () { this.style.borderColor = '#1a3050'; };
    inputEl.onkeydown = function (e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
    };

    sendBtnEl = el('button',
      'width:38px;height:38px;border-radius:12px;background:#f97316;' +
      'border:none;cursor:pointer;display:flex;align-items:center;' +
      'justify-content:center;flex-shrink:0;transition:background .2s,opacity .2s;'
    );
    sendBtnEl.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
    sendBtnEl.onmouseover = function () { if (!isWaiting) this.style.background = '#ea6a00'; };
    sendBtnEl.onmouseout  = function () { if (!isWaiting) this.style.background = '#f97316'; };
    sendBtnEl.onclick = handleSend;

    inputRowEl.appendChild(inputEl);
    inputRowEl.appendChild(sendBtnEl);

    panelEl.appendChild(header);
    panelEl.appendChild(messagesEl);
    panelEl.appendChild(inputRowEl);

    /* Toggle button */
    btnEl = el('button',
      'width:56px;height:56px;border-radius:50%;background:#f97316;border:none;' +
      'cursor:pointer;display:flex;align-items:center;justify-content:center;' +
      'box-shadow:0 4px 24px rgba(249,115,22,.45);transition:transform .2s,background .2s;'
    );
    btnEl.setAttribute('aria-label', 'Open Solar Advisor');
    btnEl.innerHTML = iconChat();
    btnEl.onmouseover = function () { this.style.transform = 'scale(1.08)'; };
    btnEl.onmouseout  = function () { this.style.transform = 'scale(1)'; };
    btnEl.onclick     = function () { toggleChat(!chatOpen); };

    root.appendChild(panelEl);
    root.appendChild(btnEl);
    document.body.appendChild(root);
  }

  /* ── Toggle chat open/close ─────────────────────────────── */
  function toggleChat(open) {
    chatOpen = open;
    panelEl.style.display = open ? 'flex' : 'none';
    btnEl.innerHTML       = open ? iconClose() : iconChat();
    btnEl.style.background = open ? '#1a3050' : '#f97316';

    if (open) {
      /* First open: decide setup vs chat */
      if (messagesEl.children.length === 0) {
        if (getApiKey()) {
          showChatWelcome();
        } else {
          showSetupScreen();
        }
      }
      setTimeout(function () {
        messagesEl.scrollTop = messagesEl.scrollHeight;
        if (inputEl && !inputEl.disabled && getApiKey()) inputEl.focus();
      }, 40);
    }
  }

  /* ── Setup screen (no API key) ──────────────────────────── */
  function showSetupScreen() {
    inputRowEl.style.display = 'none';
    messagesEl.innerHTML = '';

    var wrap = el('div',
      'display:flex;flex-direction:column;align-items:center;justify-content:center;' +
      'height:100%;padding:24px;text-align:center;gap:16px;'
    );

    var keyIcon = el('div', 'font-size:2.4rem;');
    keyIcon.textContent = '🔑';

    var title = el('div', 'font-size:1rem;font-weight:700;color:#e2e8f0;');
    title.textContent = 'Connect AI Chat';

    var sub = el('div', 'font-size:0.8rem;color:#64748b;line-height:1.6;');
    sub.textContent = 'Enter your Groq API key to activate the solar energy assistant. It\'s free.';

    var inputWrap = el('div', 'width:100%;');
    var keyInput = document.createElement('input');
    keyInput.type        = 'text';
    keyInput.placeholder = 'gsk_…';
    keyInput.style.cssText =
      'width:100%;background:#0c1a2e;color:#e2e8f0;border:1px solid #1a3050;' +
      'border-radius:10px;padding:10px 14px;font-size:13px;outline:none;' +
      'transition:border-color .2s;font-family:monospace;box-sizing:border-box;';
    keyInput.onfocus = function () { this.style.borderColor = '#f97316'; };
    keyInput.onblur  = function () { this.style.borderColor = '#1a3050'; };

    var saveBtn = el('button',
      'width:100%;margin-top:10px;padding:11px;background:#f97316;color:#fff;' +
      'border:none;border-radius:10px;font-size:13px;font-weight:700;cursor:pointer;' +
      'transition:background .2s;font-family:inherit;'
    );
    saveBtn.textContent = 'Save & Start Chat';
    saveBtn.onmouseover = function () { this.style.background = '#ea6a00'; };
    saveBtn.onmouseout  = function () { this.style.background = '#f97316'; };
    saveBtn.onclick = function () {
      var key = keyInput.value.trim();
      if (!key || key.length < 20) {
        keyInput.style.borderColor = '#dc2626';
        keyInput.placeholder = 'Enter a valid Groq API key';
        return;
      }
      saveApiKey(key);
      messagesEl.innerHTML = '';
      inputRowEl.style.display = 'flex';
      showChatWelcome();
      setTimeout(function () { inputEl.focus(); }, 60);
    };
    keyInput.onkeydown = function (e) { if (e.key === 'Enter') saveBtn.click(); };

    var link = el('a',
      'font-size:0.75rem;color:#f97316;text-decoration:none;margin-top:4px;'
    );
    link.href   = 'https://console.groq.com';
    link.target = '_blank';
    link.rel    = 'noopener noreferrer';
    link.textContent = '🆓 Get a free API key at console.groq.com →';

    inputWrap.appendChild(keyInput);
    inputWrap.appendChild(saveBtn);

    wrap.appendChild(keyIcon);
    wrap.appendChild(title);
    wrap.appendChild(sub);
    wrap.appendChild(inputWrap);
    wrap.appendChild(link);
    messagesEl.appendChild(wrap);
  }

  /* ── Welcome message + quick replies ───────────────────── */
  function showChatWelcome() {
    inputRowEl.style.display = 'flex';
    appendMessage('assistant',
      'Hi! I\'m your Solar Advisor ⚡ I can help you find the right battery, ' +
      'inverter or solar panel for your home. What would you like to know?'
    );
    appendQuickReplies();
  }

  function appendQuickReplies() {
    var wrap = el('div', 'display:flex;flex-wrap:wrap;gap:7px;padding:2px 0;');
    QUICK_REPLIES.forEach(function (label) {
      var chip = el('button', [
        'background:transparent', 'border:1px solid #1e3a5f', 'color:#94a3b8',
        'border-radius:99px', 'padding:6px 12px', 'font-size:12px',
        'cursor:pointer', 'transition:all .18s', 'font-family:inherit',
        'line-height:1.4', 'text-align:left'
      ].join(';'));
      chip.textContent = label;
      chip.onmouseover = function () {
        this.style.borderColor = '#f97316';
        this.style.color = '#f97316';
      };
      chip.onmouseout = function () {
        this.style.borderColor = '#1e3a5f';
        this.style.color = '#94a3b8';
      };
      chip.onclick = function () {
        wrap.remove();
        sendMessage(label);
      };
      wrap.appendChild(chip);
    });
    messagesEl.appendChild(wrap);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  /* ── Send ───────────────────────────────────────────────── */
  function handleSend() {
    var text = inputEl.value.trim();
    if (!text || isWaiting) return;
    inputEl.value = '';
    sendMessage(text);
  }

  function sendMessage(text) {
    appendMessage('user', text);
    history.push({ role: 'user', content: text });

    isWaiting = true;
    setWaitingState(true);
    var dotsEl   = appendDots();
    var dotsGone = false;

    function removeDots() {
      if (!dotsGone && dotsEl && dotsEl.parentNode) {
        dotsEl.remove();
        dotsGone = true;
      }
    }

    var apiKey = getApiKey();

    console.log('[Solar Advisor] Key prefix:', apiKey.slice(0, 12) + '…');
    console.log('[Solar Advisor] Model:', GROQ_MODEL);
    console.log('[Solar Advisor] Sending', history.length, 'message(s) to Groq…');

    fetch(GROQ_ENDPOINT, {
      method: 'POST',
      mode:   'cors',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': 'Bearer ' + apiKey
      },
      body: JSON.stringify({
        model:       GROQ_MODEL,
        max_tokens:  300,
        temperature: 0.7,
        messages: [{ role: 'system', content: SYSTEM_PROMPT }].concat(history)
      })
    })
    .then(function (resp) {
      console.log('[Solar Advisor] HTTP status:', resp.status);
      if (!resp.ok) {
        return resp.text().then(function (body) {
          console.error('[Solar Advisor] API error body:', body);
          var parsed;
          try { parsed = JSON.parse(body); } catch (e) { parsed = null; }
          var msg = (parsed && parsed.error && parsed.error.message) || body;
          throw new Error('HTTP ' + resp.status + ' — ' + msg);
        });
      }
      return resp.json();
    })
    .then(function (data) {
      console.log('[Solar Advisor] Response:', JSON.stringify(data).slice(0, 200));
      removeDots();

      var reply = data.choices &&
                  data.choices[0] &&
                  data.choices[0].message &&
                  data.choices[0].message.content;

      if (!reply) throw new Error('Groq returned no content in choices[0].message.content');

      history.push({ role: 'assistant', content: reply });
      appendMessage('assistant', reply);
    })
    .catch(function (err) {
      console.error('[Solar Advisor] Full error:', err);
      console.error('[Solar Advisor] Error name:', err.name);
      console.error('[Solar Advisor] Error message:', err.message);
      removeDots();

      /* Show the real error in chat for easier debugging */
      var debugMsg = err.message || String(err);
      if (debugMsg.toLowerCase().indexOf('fetch') !== -1 ||
          debugMsg.toLowerCase().indexOf('cors')  !== -1 ||
          debugMsg.toLowerCase().indexOf('network') !== -1) {
        console.error('[Solar Advisor] Likely a CORS or network error. ' +
          'Make sure you are serving via Live Server (http://localhost), not file://');
      }
      appendErrorMessage(debugMsg);
    })
    .then(function () {
      /* Use a second .then instead of .finally for broader browser support */
      isWaiting = false;
      setWaitingState(false);
    }, function () {
      isWaiting = false;
      setWaitingState(false);
    });
  }

  /* ── Error message with WhatsApp fallback ───────────────── */
  function appendErrorMessage(debugMsg) {
    var wrap = el('div', 'display:flex;justify-content:flex-start;');
    var bubble = el('div', [
      'max-width:85%', 'border-radius:18px', 'padding:10px 14px',
      'font-size:13px', 'line-height:1.6',
      'background:#0e1f35;color:#e2e8f0;border-bottom-left-radius:4px;'
    ].join(';'));

    var text = el('div', 'margin-bottom:10px;');
    text.textContent =
      'Sorry, I\'m unavailable right now. Please contact us via WhatsApp.';
    bubble.appendChild(text);

    /* Show debug info in a subtle code block so devs can see what went wrong */
    if (debugMsg) {
      var dbg = el('div',
        'font-size:10px;font-family:monospace;color:#475569;' +
        'background:#020812;border-radius:6px;padding:6px 8px;margin-bottom:10px;' +
        'word-break:break-all;max-height:60px;overflow-y:auto;'
      );
      dbg.textContent = debugMsg;
      bubble.appendChild(dbg);
    }

    var waBtn = el('a', [
      'display:inline-flex', 'align-items:center', 'gap:7px',
      'background:#25d366', 'color:#fff',
      'padding:8px 14px', 'border-radius:99px',
      'font-size:12px', 'font-weight:700',
      'text-decoration:none', 'transition:background .2s'
    ].join(';'));
    waBtn.href   = WHATSAPP_URL;
    waBtn.target = '_blank';
    waBtn.rel    = 'noopener noreferrer';
    waBtn.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="white">' +
      '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>' +
      '<path d="M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413A11.815 11.815 0 0012.05 0z"/>' +
      '</svg>' +
      'Chat on WhatsApp';
    waBtn.onmouseover = function () { this.style.background = '#20b858'; };
    waBtn.onmouseout  = function () { this.style.background = '#25d366'; };

    bubble.appendChild(waBtn);
    wrap.appendChild(bubble);
    messagesEl.appendChild(wrap);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  /* ── DOM helpers ────────────────────────────────────────── */
  function appendMessage(role, text) {
    var isUser = role === 'user';
    var wrap   = el('div',
      'display:flex;justify-content:' + (isUser ? 'flex-end' : 'flex-start') + ';'
    );
    var bubble = el('div', [
      'max-width:85%', 'border-radius:18px', 'padding:10px 14px',
      'font-size:13px', 'line-height:1.6', 'white-space:pre-wrap;word-break:break-word;',
      isUser
        ? 'background:#f97316;color:#fff;border-bottom-right-radius:4px;'
        : 'background:#0e1f35;color:#e2e8f0;border-bottom-left-radius:4px;'
    ].join(';'));
    bubble.textContent = text;
    wrap.appendChild(bubble);
    messagesEl.appendChild(wrap);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return wrap;
  }

  /* Animated 3-dot typing indicator */
  function appendDots() {
    var wrap   = el('div', 'display:flex;justify-content:flex-start;');
    var bubble = el('div',
      'background:#0e1f35;border-radius:18px;border-bottom-left-radius:4px;' +
      'padding:13px 16px;display:flex;gap:5px;align-items:center;'
    );
    for (var i = 0; i < 3; i++) {
      var dot = el('span',
        'width:7px;height:7px;background:#475569;border-radius:50%;display:block;' +
        'animation:msGroqBounce 1.2s infinite;animation-delay:' + (i * 0.18) + 's;'
      );
      bubble.appendChild(dot);
    }
    wrap.appendChild(bubble);
    messagesEl.appendChild(wrap);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return wrap;
  }

  function setWaitingState(waiting) {
    sendBtnEl.disabled    = waiting;
    sendBtnEl.style.opacity = waiting ? '0.45' : '1';
    inputEl.disabled      = waiting;
    statusEl.textContent  = waiting ? 'Thinking…' : 'AI assistant · Multi-Solar';
  }

  /* ── Generic element factory ────────────────────────────── */
  function el(tag, css) {
    var node = document.createElement(tag);
    if (css) node.style.cssText = css;
    return node;
  }

  /* ── SVG icons ──────────────────────────────────────────── */
  function svgSun(size, color) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 32 32" fill="none">' +
      '<circle cx="16" cy="16" r="7" fill="' + color + '"/>' +
      '<g stroke="' + color + '" stroke-width="2" stroke-linecap="round">' +
      '<line x1="16" y1="2" x2="16" y2="6"/>' +
      '<line x1="16" y1="26" x2="16" y2="30"/>' +
      '<line x1="2" y1="16" x2="6" y2="16"/>' +
      '<line x1="26" y1="16" x2="30" y2="16"/>' +
      '<line x1="6.1" y1="6.1" x2="8.9" y2="8.9"/>' +
      '<line x1="23.1" y1="23.1" x2="25.9" y2="25.9"/>' +
      '<line x1="25.9" y1="6.1" x2="23.1" y2="8.9"/>' +
      '<line x1="8.9" y1="23.1" x2="6.1" y2="25.9"/>' +
      '</g></svg>';
  }

  function iconChat() {
    return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  }

  function iconClose() {
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
  }

  /* ── CSS animations ─────────────────────────────────────── */
  function injectStyles() {
    if (document.getElementById('ms-groq-css')) return;
    var s = document.createElement('style');
    s.id = 'ms-groq-css';
    s.textContent = [
      '@keyframes msGroqBounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-6px)}}',
      '#ms-advisor-msgs::-webkit-scrollbar{width:4px}',
      '#ms-advisor-msgs::-webkit-scrollbar-track{background:transparent}',
      '#ms-advisor-msgs::-webkit-scrollbar-thumb{background:#1a3050;border-radius:4px}'
    ].join('');
    document.head.appendChild(s);
  }

  /* ── Boot ───────────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
