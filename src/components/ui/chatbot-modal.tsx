import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, MessageCircle, Send, X } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
}

const quickReplies = [
  "Who is Jedidiuh?",
  "What services do you offer?",
  "What projects have you worked on?",
  "What tools do you use?",
  "How can I contact you?",
];

const knowledgeBase: { keywords: string[]; response: string }[] = [
  {
    keywords: ["who", "jedidiuh", "ibanez", "about", "background", "tell me about yourself", "va", "virtual assistant", "web developer", "developer", "freelance", "based", "location", "philippines", "filipino", "where is he", "from"],
    response:
      "Jedidiuh Ibanez is a **General Virtual Assistant & Web Developer** from the Philippines (PHT). He provides reliable administrative support, virtual assistance, and web development services to help businesses stay organized and grow their online presence. With years of customer service and technical support experience across industries like telecommunications, healthcare, and e-commerce, he brings strong communication, problem-solving, and multitasking skills to every project.",
  },
  {
    keywords: ["do", "service", "offer", "solution", "provide", "help with", "web development", "website", "build", "build me", "mobile app", "graphic", "graphics", "develop", "services"],
    response:
      "Jedidiuh offers the following services:\n\n📋 **Administrative Support** — Document preparation, data entry, file organization, email management, and calendar scheduling.\n💻 **Virtual Assistance** — General administrative tasks, online research, client communication, and daily operations support.\n🌐 **Web Development** — Building modern, responsive websites, portfolio sites, and web applications for businesses and professionals.\n📱 **Mobile App Development** — Custom mobile applications for customer journey automation and business tools.\n🎨 **Graphic Design** — Posters, menus, branding materials, and Twitch overlays.\n📄 **Document & Records Management** — Organizing, updating, and maintaining digital and physical records.\n📧 **Email & Calendar Management** — Inbox management, scheduling appointments, and coordinating meetings.",
  },
  {
    keywords: ["project", "portfolio", "built", "work", "case study", "client", "websites", "web", "sites", "mobile", "restaurant", "wedding", "invitation", "sample", "examples", "previous work"],
    response:
      "Here are all of Jedidiuh's featured projects (33 in total):\n\n🌐 **Websites (7):**\n• **181 Lounge Coffee Shop** (181lounge.com) — Restaurant & lounge website with menu, gallery, and online presence.\n• **Eyir Clinic Website** — Clinic website with service showcases and online presence.\n• **Duyanan Restaurant** — Restaurant website with branding.\n• **Kainan sa Garahe** — Restaurant website.\n• **Manong Gadget Store** — E-commerce/gadget store website.\n• **Jlad Samgyup** — Restaurant website.\n• **Dana Fashion** — Fashion retail website.\n\n💼 **Web Portfolios (18):**\nPersonal portfolio websites for Louise, Jenefer, Jas, Aries, Machrislyn, Kai, Cas, NJ, Roman, Justin, Jake, Javerick, Monica, Babybella, Christine, Chen, Patrick, and Vincent.\n\n📱 **Mobile App (1):**\n• **Customer Journey Automation** — Mobile app for automating customer workflows.\n\n🎨 **Graphic Design (6):**\n• EyirPOS System, Hanna's Coffee Shop Menu, YNA's DRINK Cloud Shake Poster, YNA's DRINK Ice Tea Poster, Drivelux CARS Car For Rent Poster, and Drivelux CARS Twitch Stream Package.\n\n💌 **Web Invitation (1):**\n• **Wedding Invitation** — Interactive web-based wedding invitation.",
  },
  {
    keywords: ["contact", "email", "phone", "reach", "message", "hire", "connect", "book", "schedule", "call", "calendly", "whatsapp", "viber", "linkedin", "facebook", "instagram", "tiktok", "social", "number", "get in touch"],
    response:
      "You can reach Jedidiuh through:\n\n📧 **Email:** jedidiuhibanez@outlook.com\n📞 **Phone/Viber/WhatsApp:** +639985962001\n📅 **Book a Call:** calendly.com/jhiyo/30min\n\nYou can also connect with him on:\n• LinkedIn: linkedin.com/in/jedidiuh-ibanez\n• Facebook: facebook.com/Jhiyoooo\n• Instagram: @jhiyoooooo\n• TikTok: @itsmelovi_06\n\nOr send a message through the contact form on this site!",
  },
  {
    keywords: ["experience", "background", "work history", "career", "past", "previous", "asurion", "iqor", "exl", "amazon", "alorica", "arvato", "majorel", "company", "companies", "worked", "jobs", "resume"],
    response:
      "Jedidiuh's professional experience:\n\n🔧 **Technical Support Expert (Tech Coach)** — Asurion, Nuvali, Santa Rosa, Laguna (Oct 2025 – Mar 2026)\n• Coordinated technical training sessions and developed troubleshooting frameworks to reduce resolution time.\n• Monitored quality standards and collaborated with cross-functional teams.\n\n🔧 **Technical Telecommunications Support (Associate Coach)** — iQor Philippines (RMS Collect), Dasmariñas (Mar 2023 – Oct 2025)\n• Resolved complex telecommunications issues and monitored network performance.\n• Developed training materials and facilitated knowledge sharing sessions.\n\n🏥 **Disability Nurse Clinician (Band Level A-1)** — EXL Philippines, Pasay City (Feb 2020 – Feb 2023)\n• Conducted disability claims assessments and collaborated with multidisciplinary teams.\n• Monitored patient progress and reviewed clinical documentation.\n\n🚚 **Seller Driver Support** — Amazon Manila (MNL12), Pasay City (Jul 2019 – Feb 2020)\n• Processed delivery issues and facilitated communication between drivers and support teams.\n\n💬 **Customer Service Representative** — Alorica by the Bay, Pasay City (Apr 2019 – Jun 2019)\n• Handled customer inquiries and resolved issues promptly.\n\n💬 **Customer Service Representative** — Arvato Bertelsmann / Majorel, Alabang (Feb 2019 – Apr 2019)\n• Resolved customer inquiries and processed product returns accurately.",
  },
  {
    keywords: ["process", "how work", "approach", "methodology", "how it works", "step"],
    response:
      "Here's how Jedidiuh works:\n\n**1. Discovery** — Understand your needs, current workflow, and what support you're looking for.\n**2. Planning** — Outline the tasks, tools, and schedule to get things done efficiently.\n**3. Execution** — Handle the administrative work, documentation, web development, or day-to-day tasks.\n**4. Coordination** — Keep you updated, adjust priorities, and ensure smooth operations.\n**5. Support** — Provide consistent, reliable assistance as your needs grow and change.",
  },
  {
    keywords: ["automation", "workflow", "crm", "integrate", "api", "system"],
    response:
      "Jedidiuh can help with automation and workflow including:\n\n📁 **Document Management** — Organizing, updating, and maintaining files and records.\n📧 **Email Management** — Sorting, responding, and keeping your inbox organized.\n📅 **Calendar Management** — Scheduling appointments, meetings, and coordinating schedules.\n📊 **Data Entry** — Accurate and efficient data processing and database management.\n🔍 **Online Research** — Gathering information, compiling reports, and summarizing findings.\n📱 **Customer Journey Automation** — Building automated workflows and mobile apps for business processes.\n🌐 **Web Applications** — Custom dashboards and tools for tracking business metrics.",
  },
  {
    keywords: ["help", "pain", "problem", "struggle", "challenge", "difficulty", "can you"],
    response:
      "Jedidiuh helps businesses and professionals who need:\n\n• Reliable support for day-to-day administrative tasks.\n• Help managing emails, schedules, and documents.\n• A professional website or web portfolio to showcase their work.\n• Organized systems for data entry and record keeping.\n• Extra bandwidth to focus on core business activities.\n\nIf any of these sound like you, he'd be happy to discuss how he can help!",
  },
  {
    keywords: ["price", "cost", "rate", "pricing", "budget", "fee", "expensive", "cheap", "quote", "quotation", "how much", "rates"],
    response:
      "Jedidiuh offers flexible virtual assistance and web development packages based on your needs. Pricing depends on the scope of work, hours required, and tasks involved. The best way to get a clear picture is to reach out and discuss what you need! You can book a discovery call at calendly.com/jhiyo/30min.",
  },
  {
    keywords: ["skill", "technology", "tech", "stack", "tool", "platform", "software", "softwares", "programs", "applications"],
    response:
      "Jedidiuh is proficient in:\n\n🛠️ **Productivity Tools:** Edworking, Podio, Pro Cloud Marketing, Xinterview Appsumo, Zapof\n🎨 **Design Tools:** Canva, CapCut, PicsArt, Adobe, Photopea\n💬 **Communication:** Google Workspace, Zoom, Viber, Microsoft Teams, Ooma, Vumber, Unitel Voice, Iplum\n📱 **Social Media:** Facebook, Instagram, LinkedIn, TikTok\n💻 **Web Development:** Modern responsive web technologies\n📋 **Core Skills:** Email Management, Calendar Management, Data Entry, Customer Service, Social Media Management, Communication, Time Management, Technical Support, Information Research",
  },
  {
    keywords: ["testimonial", "review", "feedback", "client say", "result", "outcome"],
    response:
      "Here's what clients have said:\n\n> \"Jedidiuh helped us organize our files and streamline our daily administrative tasks. Our team can now focus on what really matters.\"\n> — Operations Lead\n\n> \"Having a reliable virtual assistant has been a game changer. Emails are handled, schedules are managed, and everything runs smoothly.\"\n> — Business Owner\n\n> \"He took over our data entry and document management, and the difference in productivity was immediate.\"\n> — Managing Partner",
  },
  {
    keywords: ["welcome", "hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
    response:
      "👋 Welcome! I'm Jedidiuh's AI assistant. Feel free to ask me anything about his work, skills, projects, or how he can help your business. Here are some things you can ask:\n\n• Who is Jedidiuh?\n• What services do you offer?\n• What projects have you worked on?\n• How can I contact Jedidiuh?",
  },
];

function findResponse(input: string): string {
  const lower = input.toLowerCase().trim();

  // Prioritize direct keyword matches
  for (const entry of knowledgeBase) {
    const match = entry.keywords.some((keyword) => lower.includes(keyword));
    if (match) return entry.response;
  }

  // Fallback — check for common question words that don't match anything
  if (lower.includes("what") || lower.includes("how") || lower.includes("why") || lower.includes("when") || lower.includes("where")) {
    return "That's a great question! I don't have a specific answer for it yet, but I can tell you about Jedidiuh's services, projects, experience, or how to get in touch. What would you like to know?";
  }

  return "Thanks for your message! I'm not sure I understand fully, but here are some things I can help with:\n\n• Who is Jedidiuh?\n• What services does he offer?\n• What projects has he worked on?\n• How can you contact him?\n\nFeel free to ask any of these!";
}

function generateId() {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

// Typing dots animation component
function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 px-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#A78873]/40 bg-[#211c18]">
        <Bot className="h-4 w-4 text-[#A78873]" />
      </div>
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-none bg-[#211c18] px-4 py-3">
        <motion.span
          className="inline-block h-2 w-2 rounded-full bg-[#A78873]/60"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
        />
        <motion.span
          className="inline-block h-2 w-2 rounded-full bg-[#A78873]/60"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
        />
        <motion.span
          className="inline-block h-2 w-2 rounded-full bg-[#A78873]/60"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }}
        />
      </div>
    </div>
  );
}

function ChatMessage({ message }: { message: Message }) {
  const isBot = message.role === "bot";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`flex items-start gap-3 px-4 ${isBot ? "" : "flex-row-reverse"}`}
    >
      {isBot ? (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#A78873]/40 bg-[#211c18]">
          <Bot className="h-4 w-4 text-[#A78873]" />
        </div>
      ) : (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#A78873] text-[#171614]">
          <span className="text-xs font-bold">U</span>
        </div>
      )}
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isBot
            ? "rounded-tl-none bg-[#211c18] text-[rgba(245,242,238,0.88)]"
            : "rounded-tr-none bg-[#A78873] text-[#171614]"
        }`}
      >
        {isBot ? (
          <span
            dangerouslySetInnerHTML={{
              __html: message.text
                .replace(/\n/g, "<br />")
                .replace(/\*\*(.+?)\*\*/g, "<strong class='text-[#F5F2EE]'>$1</strong>"),
            }}
          />
        ) : (
          message.text
        )}
      </div>
    </motion.div>
  );
}

export function ChatbotModal() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "bot",
      text: "👋 Welcome! I'm Jedidiuh's AI assistant. Ask me anything about his work, skills, or experience — or tap a quick question below!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Focus input when modal opens
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 400);
    }
  }, [open]);

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: Message = { id: generateId(), role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate bot thinking delay
    const delay = Math.min(Math.max(trimmed.length * 15, 600), 1800);
    setTimeout(() => {
      const response = findResponse(trimmed);
      const botMsg: Message = { id: generateId(), role: "bot", text: response };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, delay);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  return (
    <>
      {/* Floating trigger button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen(true)}
        aria-label="Open AI assistant chat"
        className="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#A78873] text-[#171614] shadow-xl shadow-black/30 transition-colors hover:bg-[#F5F2EE] md:bottom-8 md:left-8"
      >
        <MessageCircle className="h-6 w-6" />
        {/* Notification badge */}
        <span className="absolute -right-1 -top-1 flex h-4 w-4">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex h-4 w-4 rounded-full bg-red-500"></span>
        </span>
        {/* Message tooltip */}
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="absolute left-full ml-3 hidden whitespace-nowrap rounded-lg bg-[#F5F2EE] px-3 py-2 text-xs font-medium text-[#171614] shadow-lg md:block"
        >
          Hi there! How can I help?
          <span className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-[#F5F2EE]"></span>
        </motion.span>
      </motion.button>

      {/* Chat modal */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
            />

            {/* Modal panel */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed bottom-0 left-0 right-0 z-50 mx-auto flex h-[85vh] w-full flex-col border-t border-[rgba(245,242,238,0.1)] bg-[#171614] shadow-2xl shadow-black/40 md:bottom-24 md:left-8 md:right-auto md:h-[600px] md:max-h-[80vh] md:w-[420px] md:rounded-2xl md:border"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[rgba(245,242,238,0.08)] px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#A78873]/40 bg-[#211c18]">
                    <Bot className="h-5 w-5 text-[#A78873]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#F5F2EE]">AI Assistant</p>
                    <p className="text-xs text-[rgba(245,242,238,0.45)]">Ask about Jedidiuh's work</p>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(245,242,238,0.1)] text-[rgba(245,242,238,0.5)] transition hover:border-[#A78873] hover:text-[#A78873]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto py-5 scrollbar-hide">
                <div className="flex flex-col gap-4">
                  {messages.map((msg) => (
                    <ChatMessage key={msg.id} message={msg} />
                  ))}
                  {isTyping && <TypingIndicator />}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Quick replies (shown only when there's no typing and few messages) */}
              {messages.length <= 2 && !isTyping && (
                <div className="flex shrink-0 gap-2 overflow-x-auto px-4 pb-3 scrollbar-hide">
                  {quickReplies.map((reply) => (
                    <button
                      key={reply}
                      onClick={() => handleSend(reply)}
                      className="shrink-0 whitespace-nowrap rounded-full border border-[rgba(245,242,238,0.12)] px-3 py-1.5 text-xs text-[rgba(245,242,238,0.6)] transition hover:border-[#A78873]/50 hover:bg-[#A78873]/10 hover:text-[#A78873]"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              )}

              {/* Input area */}
              <div className="shrink-0 border-t border-[rgba(245,242,238,0.08)] p-4">
                <div className="flex items-center gap-2 rounded-xl border border-[rgba(245,242,238,0.12)] bg-[#211c18] px-4 py-2 transition focus-within:border-[#A78873]/50">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask me anything..."
                    className="flex-1 bg-transparent text-sm text-[#F5F2EE] outline-none placeholder:text-[rgba(245,242,238,0.35)]"
                    disabled={isTyping}
                  />
                  <button
                    onClick={() => handleSend(input)}
                    disabled={!input.trim() || isTyping}
                    aria-label="Send message"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#A78873] text-[#171614] transition hover:bg-[#F5F2EE] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
