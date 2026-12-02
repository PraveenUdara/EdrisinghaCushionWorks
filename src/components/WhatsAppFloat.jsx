import React, { useState, useEffect, useRef } from 'react';
import './WhatsAppFloat.css';

const BOT_RESPONSES = {
  default: "Thanks for reaching out! How can we help you today?",
  keywords: [
    { match: ['car', 'seat', 'auto'], reply: "We do full car seat upholstery using leather, fabric, and premium foam. Want to get a quote? Call us on 077 010 34 34 or visit our Nittambuwa branch." },
    { match: ['van', 'minivan'], reply: "We handle all van interior cushion work — bench seats, side panels, custom fit. Call 077 010 34 34 for details." },
    { match: ['bus', 'coach'], reply: "We do bulk bus seat upholstery with heavy-duty fabric and foam replacement. Contact us at 077 010 34 34." },
    { match: ['price', 'cost', 'quote', 'rate'], reply: "Pricing depends on the vehicle type and work needed. Call us on 077 010 34 34 or send a WhatsApp for a free quote!" },
    { match: ['location', 'address', 'where', 'branch'], reply: "We have two branches:\n📍 Nittambuwa (Head Office) – No. 6, Kandy Road, Nawagamuwa\n📍 Negombo Branch\nClick Branches in the menu for maps." },
    { match: ['time', 'hours', 'open', 'working'], reply: "We're open Mon–Sat, 8:00 AM – 6:00 PM at Nittambuwa and 8:30 AM – 5:30 PM at Negombo." },
    { match: ['phone', 'call', 'contact', 'number'], reply: "You can reach us at:\n📞 077 010 34 34 (Hotline)\n📞 033 228 67 29 (Landline)\n📧 ecw.pvt@gmail.com" },
    { match: ['repair', 'fix', 'restore'], reply: "Yes, we do cushion repair and restoration — foam, fabric patching, stitching, and color matching. Call 077 010 34 34." },
    { match: ['leather', 'fabric', 'material'], reply: "We use genuine leather, premium fabric, velvet, and high-density foam. All materials are sourced for durability and comfort." },
    { match: ['hello', 'hi', 'hey', 'helo'], reply: "Hi there! 👋 Welcome to ECW Pvt Ltd. We specialize in vehicle interior cushion work for cars, vans, and buses. How can we help?" },
  ],
};

function getBotReply(text) {
  const lower = text.toLowerCase();
  for (const item of BOT_RESPONSES.keywords) {
    if (item.match.some((k) => lower.includes(k))) return item.reply;
  }
  return BOT_RESPONSES.default;
}

const WhatsAppFloat = () => {
  const [showWA, setShowWA] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hi! 👋 I'm the ECW assistant. Ask me about our services, pricing, or locations!" },
  ]);
  const [input, setInput] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;
    const userMsg = { from: 'user', text };
    const botMsg = { from: 'bot', text: getBotReply(text) };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTimeout(() => setMessages((prev) => [...prev, botMsg]), 600);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') sendMessage();
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="float-stack">

      {/* Scroll to top */}
      {showScrollTop && (
        <button className="scroll-top-btn" onClick={scrollToTop} aria-label="Scroll to top">
          <i className="fas fa-chevron-up"></i>
        </button>
      )}

      {/* Chatbot panel */}
      {showChat && (
        <div className="chatbot-panel">
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar"><i className="fas fa-car"></i></div>
              <div>
                <strong>ECW Assistant</strong>
                <span>Online</span>
              </div>
            </div>
            <button className="chatbot-close" onClick={() => setShowChat(false)} aria-label="Close chat">
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.from}`}>
                <span>{msg.text}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Type a message..."
            />
            <button onClick={sendMessage} aria-label="Send">
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}

      {/* WhatsApp panel */}
      {showWA && (
        <div className="wa-panel">
          <div className="wa-panel-header">
            <div className="wa-panel-info">
              <div className="wa-panel-avatar"><i className="fab fa-whatsapp"></i></div>
              <div>
                <strong>ECW Pvt Ltd</strong>
                <span>Typically replies instantly</span>
              </div>
            </div>
            <button className="wa-panel-close" onClick={() => setShowWA(false)} aria-label="Close WhatsApp">
              <i className="fas fa-times"></i>
            </button>
          </div>
          <div className="wa-panel-body">
            <div className="wa-bubble">
              <p>Hi! 👋 Chat with us on WhatsApp for a quick quote or any questions about our vehicle interior services.</p>
            </div>
          </div>
          <a
            href="https://wa.me/94770103434"
            target="_blank"
            rel="noopener noreferrer"
            className="wa-panel-btn"
          >
            <i className="fab fa-whatsapp"></i>
            Start Chat on WhatsApp
          </a>
        </div>
      )}

      {/* Chatbot toggle button */}
      <button
        className={`float-btn chat-btn ${showChat ? 'active' : ''}`}
        onClick={() => { setShowChat(!showChat); setShowWA(false); }}
        aria-label="Toggle chatbot"
      >
        <i className={showChat ? 'fas fa-times' : 'fas fa-comment-dots'}></i>
        {!showChat && <span className="float-badge">?</span>}
      </button>

      {/* WhatsApp toggle button */}
      <button
        className={`float-btn wa-btn ${showWA ? 'active' : ''}`}
        onClick={() => { setShowWA(!showWA); setShowChat(false); }}
        aria-label="Toggle WhatsApp"
      >
        <i className={showWA ? 'fas fa-times' : 'fab fa-whatsapp'}></i>
      </button>

    </div>
  );
};

export default WhatsAppFloat;
