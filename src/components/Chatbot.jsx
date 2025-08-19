import React, { useState, useRef, useEffect } from 'react';
import { FaEnvelope, FaPhone, FaGlobe, FaCheckSquare } from 'react-icons/fa';

const API_URL = 'https://server.bekitech.com/api/gemini';

const PROFILE_CONTEXT = `
You are BekiBot, a helpful assistant for Bereket Habtamu's portfolio website. Use the following information to answer questions about Bereket, his skills, services, and projects:

ABOUT:
- Bereket Habtamu is a Full-Stack Web Developer & Data Center Engineer based in Addis Ababa, Ethiopia.
- He is passionate about building beautiful, scalable, and user-focused web applications, blending strong technical skills with a love for design.
- Open to freelance and remote opportunities worldwide.
- Contact: berekethabtamu2121@gmail.com, +251-925663434, bekitech.com
- Key skills: React, Node.js, TypeScript, MySQL, UI/UX, HTML5, CSS3, Sass, Bootstrap, Tailwind CSS, JavaScript, Redux, Next.js, Vue.js, Angular, jQuery, Figma, Photoshop, Expo, Express.js, Python, Java, PHP, API Development, Socket.io, AI-powered Chatbots, Web Hosting & Deployment (Vercel, Netlify, Heroku, Firebase, AWS, Docker, Linux), MySQL, PostgreSQL, MongoDB, WordPress, Git, NPM, Yarn, Database Design.
- Integrates AI-powered chatbots and live chat features into web apps using ChatGPT APIs and custom socket-based chat.

SERVICES:
- Custom Website Development: Fully responsive and user-friendly websites tailored to business needs using modern front-end and back-end technologies.
- Full-Stack Web Applications: Dynamic web apps with integrated databases, authentication, and interactive features using React, Node.js, Express, and MySQL.
- UI/UX Design Implementation: Turns design mockups into clean, optimized front-end code with a focus on usability, accessibility, and performance.
- API Development & Integration: Creates secure and scalable RESTful APIs and integrates third-party APIs (e.g., payment gateways, chatbots, social logins).
- Database Design & Management: Designs efficient relational or NoSQL databases, manages data flow, and ensures reliable data storage and retrieval.
- Website Maintenance & Deployment: Ongoing support, bug fixing, version updates, and deployment to platforms like Vercel, Netlify, AWS, or DigitalOcean.

PROJECTS (Portfolio Highlights):
- Apple_Bootstrap: Responsive Apple homepage clone using Bootstrap.
- Apple Clone: Pixel-perfect Apple homepage clone built with React.
- Netflix Clone: Netflix UI clone with movie browsing features.
- Amazon Clone: Amazon e-commerce homepage clone with product cards.
- Evangadi Forum: Q&A platform inspired by Stack Overflow, with user authentication and real-time chat.
- Live Chat: Real-time chat app with socket.io integration.
- EST ICT Solution PLC: Corporate website for EST ICT Solution PLC.
- YBM Construction Management Consultancy: Business site for YBM Construction Management Consultancy.
- NetAPP Network Technology: Corporate site for NetAPP Network Technology.

When asked about services, projects, or skills, use this information to provide detailed, specific answers. If asked about testimonials, say they are available upon request. If asked about Bereket's background, mention his engineering and web development expertise.
`;

const BOT_AVATAR = '🤖';
const USER_AVATAR = '🧑';

// Helper to parse markdown-like lists and replace contact keywords with icons
function parseBotText(text) {
  // Replace contact info with icons
  text = text.replace(/\*\*Email:\*\*/gi, `<span class='chatbot-icon'><svg style='vertical-align:middle' width='1em' height='1em' fill='currentColor'><path d='M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2zm13 2.383-5.857 3.514a1 1 0 0 1-1.286 0L2 5.383V12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V5.383z'/></svg></span> <strong>Email:</strong>`)
    .replace(/\*\*Phone:\*\*/gi, `<span class='chatbot-icon'><svg style='vertical-align:middle' width='1em' height='1em' fill='currentColor'><path d='M3 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h.278a1 1 0 0 1 .948.684l.516 1.548a1 1 0 0 1-.21.98l-.516.516a16.018 16.018 0 0 0 6.364 6.364l.516-.516a1 1 0 0 1 .98-.21l1.548.516A1 1 0 0 1 15 14.722V15a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-.278a1 1 0 0 0-.684-.948l-1.548-.516a1 1 0 0 0-.98.21l-.516.516A16.018 16.018 0 0 1 2.636 3.636l.516-.516a1 1 0 0 0 .21-.98L2.846 1.592A1 1 0 0 0 2 1.278V1a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v.278a1 1 0 0 0 .684.948l1.548.516a1 1 0 0 0 .98-.21l.516-.516A16.018 16.018 0 0 1 14.364 12.364l-.516.516a1 1 0 0 0-.21.98l.516 1.548A1 1 0 0 0 15 14.722V15a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-.278a1 1 0 0 0-.684-.948l-1.548-.516a1 1 0 0 0-.98.21l-.516.516A16.018 16.018 0 0 1 3.636 2.636l.516-.516A1 1 0 0 0 3.942 1.14L2.394.624A1 1 0 0 0 2 1.278V2z'/></svg></span> <strong>Phone:</strong>`)
    .replace(/\*\*Website:\*\*/gi, `<span class='chatbot-icon'><svg style='vertical-align:middle' width='1em' height='1em' fill='currentColor'><path d='M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zm0 1.5A6.5 6.5 0 1 1 1.5 8 6.5 6.5 0 0 1 8 1.5zm0 1A5.5 5.5 0 1 0 13.5 8 5.5 5.5 0 0 0 8 2.5zm0 1A4.5 4.5 0 1 1 3.5 8 4.5 4.5 0 0 1 8 3.5z'/></svg></span> <strong>Website:</strong>`);

  // Inline Gemini-style bullet lists: * **...**
  const inlineListMatches = [...text.matchAll(/\* \*\*(.+?)\*\*:? ?([\s\S]*?)(?=\* \*\*|$)/g)];
  if (inlineListMatches.length > 1) {
    const items = inlineListMatches.map(m => `<li><strong>${m[1].trim()}</strong>${m[2] ? ': ' + m[2].trim() : ''}</li>`);
    text = text.replace(/(\* \*\*.+?\*\*:? ?[\s\S]*?)(?=\* \*\*|$)/g, ''); // Remove all inline list items
    text += `<ul>${items.join('')}</ul>`;
  }

  // Convert lines starting with ** to list items (unordered)
  if (/^\*\*.+\*\*/m.test(text)) {
    const lines = text.split(/\n+/);
    let inList = false;
    let html = '';
    lines.forEach(line => {
      const match = line.match(/^\*\*(.+)\*\*/);
      if (match) {
        if (!inList) { html += '<ul>'; inList = true; }
        html += `<li>${match[1].trim()}</li>`;
      } else {
        if (inList) { html += '</ul>'; inList = false; }
        html += line + '\n';
      }
    });
    if (inList) html += '</ul>';
    text = html;
  }

  // Convert markdown-style lists to HTML lists
  text = text.replace(/(?:\n|^)[*\-] (.+?)(?=\n[*\- ]|\n\d+\.|$)/gs, (match) => {
    const items = match.trim().split(/\n[*\-] /).filter(Boolean);
    if (items.length > 1) {
      return `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
    }
    return match;
  });
  text = text.replace(/(?:\n|^)(\d+)\. (.+?)(?=\n\d+\.|$)/gs, (match) => {
    const items = match.trim().split(/\n\d+\. /).filter(Boolean);
    if (items.length > 1) {
      return `<ol>${items.map(i => `<li>${i}</li>`).join('')}</ol>`;
    }
    return match;
  });
  text = text.replace(/\[x\] (.+?)(?=\n|$)/gi, `<span class='chatbot-icon'><svg style='vertical-align:middle' width='1em' height='1em' fill='currentColor'><rect width='1em' height='1em' rx='0.2em' fill='#0d6efd'/><path d='M2 6l2 2 4-4' stroke='#fff' strokeWidth='1.5' fill='none'/></svg></span> $1`);
  return text;
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I am BekiBot 🤖. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  const windowRef = useRef(null);
  const inputRef = useRef(null);

  // Close chat when clicking outside
  useEffect(() => {
    if (!open) return;
    function handleClick(e) {
      if (windowRef.current && !windowRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  // Scroll to bottom on new message
  useEffect(() => {
    if (open) chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  // Keep input focused when chat is open
  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
  }, [open, loading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = { from: 'user', text: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
      });
      const data = await res.json();
      let botText = data?.text || 'Sorry, I could not get a response.';
      // Add emoji to bot response for friendliness
      if (!botText.startsWith('Sorry')) botText = '🤖 ' + botText;
      setMessages((msgs) => [...msgs, { from: 'bot', text: botText }]);
    } catch (err) {
      setMessages((msgs) => [...msgs, { from: 'bot', text: '🤖 Sorry, there was an error connecting to the AI.' }]);
    }
    setLoading(false);
    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  return (
    <>
      <button
        className="chatbot-fab"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open chat"
        style={{ bottom: 100, right: 32, position: 'fixed' }}
      >
        <i className="bi bi-chat-dots-fill"></i>
      </button>
      {open && (
        <div
          className="chatbot-window shadow chatbot-animate"
          ref={windowRef}
          role="dialog"
          aria-modal="true"
          aria-label="Customer support chat"
        >
          <div className="chatbot-header">
            <span>BekiBot <span aria-label="robot" role="img">🤖</span></span>
            <button className="chatbot-close" onClick={() => setOpen(false)} aria-label="Close chat">&times;</button>
          </div>
          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chatbot-msg chatbot-msg-${msg.from} chatbot-msg-animate`}>
                <span className="chatbot-avatar" aria-label={msg.from === 'bot' ? 'robot' : 'user'} role="img">
                  {msg.from === 'bot' ? BOT_AVATAR : USER_AVATAR}
                </span>
                {msg.from === 'bot' ? (
                  <span className="chatbot-msg-text" dangerouslySetInnerHTML={{ __html: parseBotText(msg.text) }} />
                ) : (
                  <span className="chatbot-msg-text">{msg.text}</span>
                )}
              </div>
            ))}
            {loading && <div className="chatbot-msg chatbot-msg-bot chatbot-msg-animate"><span className="chatbot-avatar" aria-label="robot" role="img">🤖</span> <span className="chatbot-msg-text"><span className="chatbot-typing">BekiBot is typing<span className="chatbot-typing-dots">...</span></span></span></div>}
            <div ref={chatEndRef} />
          </div>
          <form className="chatbot-input-area" onSubmit={handleSend}>
            <input
              type="text"
              className="chatbot-input"
              placeholder="Type your message..."
              value={input}
              onChange={e => setInput(e.target.value)}
              disabled={loading}
              ref={inputRef}
              aria-label="Type your message"
            />
            <button className="chatbot-send" type="submit" disabled={loading || !input.trim()} aria-label="Send message">
              <i className="bi bi-send-fill"></i>
            </button>
          </form>
        </div>
      )}
      <style>{`
        .chatbot-fab {
          position: fixed;
          bottom: 32px;
          right: 32px;
          z-index: 3000;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: #0d6efd;
          color: #fff;
          border: none;
          box-shadow: 0 4px 24px rgba(13,110,253,0.18);
          font-size: 2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s, box-shadow 0.2s;
        }
        .chatbot-fab:hover {
          background: #61dafb;
          color: #0d6efd;
          box-shadow: 0 8px 32px rgba(13,110,253,0.22);
        }
        .chatbot-window {
          position: fixed;
          bottom: 110px;
          right: 32px;
          width: 420px;
          max-width: 98vw;
          background: #fff;
          border-radius: 18px;
          box-shadow: 0 8px 32px rgba(13,110,253,0.18);
          display: flex;
          flex-direction: column;
          z-index: 3100;
          overflow: hidden;
          animation: chatbot-fadein 0.25s cubic-bezier(.77,0,.18,1);
        }
        .chatbot-animate { animation: chatbot-fadein 0.25s cubic-bezier(.77,0,.18,1); }
        @keyframes chatbot-fadein {
          from { opacity: 0; transform: translateY(30px) scale(0.98); }
          to { opacity: 1; transform: none; }
        }
        .chatbot-header {
          background: linear-gradient(90deg, #0d6efd 60%, #61dafb 100%);
          color: #fff;
          font-weight: 600;
          padding: 1rem 1.2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .chatbot-close {
          background: none;
          border: none;
          color: #fff;
          font-size: 1.5rem;
          cursor: pointer;
        }
        .chatbot-messages {
          flex: 1;
          padding: 1rem;
          background: #f8fafc;
          overflow-y: auto;
          max-height: 320px;
        }
        .chatbot-msg {
          margin-bottom: 0.7rem;
          padding: 0.7rem 1rem;
          border-radius: 12px;
          max-width: 85%;
          word-break: break-word;
          font-size: 1.05rem;
          display: flex;
          align-items: flex-end;
          gap: 0.7em;
          opacity: 0;
          animation: chatbot-msg-fadein 0.3s forwards;
        }
        .chatbot-msg-animate { opacity: 0; animation: chatbot-msg-fadein 0.3s forwards; }
        @keyframes chatbot-msg-fadein {
          from { opacity: 0; transform: translateY(20px) scale(0.98); }
          to { opacity: 1; transform: none; }
        }
        .chatbot-msg-user {
          background: #e9f0ff;
          color: #0d6efd;
          align-self: flex-end;
          margin-left: auto;
        }
        .chatbot-msg-bot {
          background: #fff;
          color: #222;
          border: 1px solid #e9f0ff;
          align-self: flex-start;
          margin-right: auto;
        }
        .chatbot-avatar {
          font-size: 1.4em;
          margin-right: 0.2em;
        }
        .chatbot-msg-text {
          display: inline-block;
        }
        .chatbot-icon {
          display: inline-block;
          vertical-align: middle;
          margin-right: 0.2em;
          color: #0d6efd;
        }
        .chatbot-typing {
          font-style: italic;
          color: #0d6efd;
          font-weight: 500;
        }
        .chatbot-typing-dots {
          display: inline-block;
          animation: chatbot-typing-dots 1s steps(3, end) infinite;
        }
        @keyframes chatbot-typing-dots {
          0%, 20% { content: ''; }
          40% { content: '.'; }
          60% { content: '..'; }
          80%, 100% { content: '...'; }
        }
        .chatbot-input-area {
          display: flex;
          border-top: 1px solid #e9f0ff;
          background: #f8fafc;
        }
        .chatbot-input {
          flex: 1;
          border: none;
          padding: 0.9rem 1rem;
          font-size: 1rem;
          border-radius: 0;
          outline: none;
          background: transparent;
        }
        .chatbot-send {
          background: none;
          border: none;
          color: #0d6efd;
          font-size: 1.5rem;
          padding: 0 1rem;
          cursor: pointer;
          transition: color 0.2s;
        }
        .chatbot-send:disabled {
          color: #aaa;
          cursor: not-allowed;
        }
        @media (max-width: 600px) {
          .chatbot-window {
            right: 2vw;
            width: 99vw;
            bottom: 80px;
          }
          .chatbot-fab {
            right: 2vw;
            bottom: 16px;
          }
        }
      `}</style>
    </>
  );
}

export default Chatbot; 