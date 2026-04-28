'use client';

import { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { selectUser } from '@/store/userSlice';
import { fetchChats, fetchMessages, sendMessage } from '@/lib/api/messages';
import { MenteeLayout } from '@/components/layout/mentee-layout';
import { MentorLayout } from '@/components/layout/mentor-layout';
import { 
  Send, 
  Search, 
  MoreVertical, 
  Phone, 
  Video, 
  MessageSquare,
  User as UserIcon,
  Loader,
  ArrowLeft,
  Bot
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function MessagesPage() {
  const user = useSelector(selectUser);
  const router = useRouter();
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [mobileChatView, setMobileChatView] = useState(false);
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (user) {
      loadChats();
    }
  }, [user]);

  useEffect(() => {
    if (selectedChat) {
      loadMessages(selectedChat._id);
      const interval = setInterval(() => {
        loadMessages(selectedChat._id, true);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [selectedChat]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadChats = async () => {
    try {
      setLoading(true);
      const data = await fetchChats();
      setChats(data);
    } catch (error) {
      console.error('Error loading chats:', error);
      toast.error('Failed to load conversations');
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async (chatId, isPolling = false) => {
    try {
      if (!isPolling) setMessagesLoading(true);
      const data = await fetchMessages(chatId);
      if (data.length !== messages.length) {
        setMessages(data);
      }
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      if (!isPolling) setMessagesLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedChat) return;

    const content = newMessage.trim();
    setNewMessage('');

    try {
      const data = await sendMessage(content, selectedChat._id);
      setMessages([...messages, data]);
      setChats(prevChats => prevChats.map(c => 
        c._id === selectedChat._id ? { ...c, latestMessageText: content } : c
      ));
    } catch (error) {
      toast.error('Failed to send message');
      setNewMessage(content);
    }
  };

  const getOtherParticipant = (chat) => {
    return chat.participants.find(p => p._id !== user?._id) || chat.participants[0];
  };

  const [showAIChat, setShowAIChat] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    { _id: 'ai1', sender: { _id: 'ai', profile: { fullName: 'MentorBot' } }, content: 'Greetings! I am your MentorBot concierge. How can I guide you through our fees or programs today?', createdAt: new Date() }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const getAIResponse = (text) => {
    const lowerText = text.toLowerCase();
    
    // Greeting variations
    if (lowerText.includes('hello') || lowerText.includes('hi') || lowerText.includes('hey')) {
      const greetings = [
        "Greetings! I'm MentorBot, your Digital Sanctuary concierge. How can I assist your growth today?",
        "Hello there! I'm your dedicated AI guide here at MentorConnect. Looking for a specific mentor or program?",
        "Hi! Welcome to our intellectual sanctuary. I'm MentorBot—how can I help you navigate your journey today?"
      ];
      return greetings[Math.floor(Math.random() * greetings.length)];
    }
    
    // Fee-specific logic with variations
    if (lowerText.includes('fee') || lowerText.includes('price') || lowerText.includes('cost') || lowerText.includes('pay')) {
      if (lowerText.includes('secure') || lowerText.includes('safe')) {
        return "Absolutely. All payments on MentorConnect are processed through Stripe, a world-class encrypted payment gateway. Your financial sanctuary is fully protected with end-to-end encryption.";
      }
      if (lowerText.includes('how much') || lowerText.includes('what is')) {
        return "Mentors set their own rates based on expertise, typically ranging from $30 to $150 per session. You'll see the exact rate on each mentor's profile before you commit.";
      }
      return "Transparency is our priority. Mentees pay the mentor's listed rate directly with zero platform service fees. It's a direct investment in your future.";
    }
    
    // Program/Major variations
    if (lowerText.includes('program') || lowerText.includes('major') || lowerText.includes('field') || lowerText.includes('subject')) {
      if (lowerText.includes('computer') || lowerText.includes('tech') || lowerText.includes('ai')) {
        return "We have an elite group of Computer Science and AI mentors from Stanford, MIT, and top tech companies like Google. They cover everything from LeetCode to System Design.";
      }
      if (lowerText.includes('business') || lowerText.includes('mba') || lowerText.includes('finance')) {
        return "Our finance and business mentors come from Wharton, Harvard Business School, and leading firms like Goldman Sachs. They're ready to guide your professional trajectory.";
      }
      return "Our sanctuary covers over 50+ academic fields. From Ivy-league Liberal Arts to specialized STEM programs at MIT, we have verified mentors across all major global institutions.";
    }

    // Booking process
    if (lowerText.includes('book') || lowerText.includes('schedule') || lowerText.includes('session')) {
      return "The path to wisdom is simple: 1. Explore mentors via Search. 2. Select a slot on their calendar. 3. Describe your goals. 4. Secure the session. You'll receive an immediate Zoom link in your 'Sessions' tab.";
    }

    // Privacy & Security
    if (lowerText.includes('secure') || lowerText.includes('safe') || lowerText.includes('privacy')) {
      return "Your privacy is our sacred oath. All sessions and messages are encrypted, and we never share your personal contact details. This is a safe space for honest intellectual exchange.";
    }

    // Refund/Cancellation
    if (lowerText.includes('refund') || lowerText.includes('cancel')) {
      return "Flexibility is part of growth. You can cancel or reschedule any session up to 24 hours in advance for a full refund. Manage this directly from your 'Sessions' sanctuary.";
    }

    // Career advice
    if (lowerText.includes('career') || lowerText.includes('job') || lowerText.includes('internship')) {
      return "Many of our mentors are industry veterans who can provide resume audits, mock interviews, and strategic networking advice. Look for the 'Industry Expert' badge on their profiles.";
    }

    // Default responses
    const defaults = [
      "That's an intriguing query. While I handle the platform's fundamentals, a human mentor would provide deeper lived experience. Would you like to explore our mentor registry?",
      "I'm still learning the nuances of that specific topic. I recommend booking a quick intro session with one of our specialized mentors for the most accurate guidance.",
      "Interesting perspective! Our sanctuary is designed for exactly these kinds of deep dives. You might find the perfect expert for this in our 'Research' or 'Specialized' categories."
    ];
    return defaults[Math.floor(Math.random() * defaults.length)];
  };

  const SUGGESTED_QUESTIONS = [
    "What are the session fees?",
    "What programs are covered?",
    "How to book a session?",
    "Is my data secure?"
  ];

  const handleAISend = (e, text = null) => {
    if (e) e.preventDefault();
    const userMessageContent = text || newMessage.trim();
    if (!userMessageContent) return;
    
    const userMsg = { _id: Date.now(), sender: { _id: user._id }, content: userMessageContent, createdAt: new Date() };
    setAiMessages(prev => [...prev, userMsg]);
    setNewMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getAIResponse(userMessageContent);
      setAiMessages(prev => [...prev, { 
        _id: Date.now() + 1, 
        sender: { _id: 'ai', profile: { fullName: 'MentorBot' } }, 
        content: response, 
        createdAt: new Date() 
      }]);
      setIsTyping(false);
    }, 1500);
  };


  if (!user) return null;

  const MessagesContent = (
    <div className="font-plus-jakarta h-[calc(100vh-12rem)] -mt-8 -mx-6 md:-mx-12 overflow-hidden flex flex-col">
      <div className="flex flex-1 overflow-hidden border-l border-emerald-100/10">
        {/* Chat List Sidebar */}
        <div className={`w-full lg:w-96 glass border-r border-emerald-100/30 flex flex-col ${mobileChatView ? 'hidden lg:flex' : 'flex'}`}>
          <div className="p-8 pb-4">
            <h1 className="text-3xl font-extrabold font-manrope text-emerald-950 mb-6 tracking-tight">Messages</h1>
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400 w-4 h-4 transition-colors group-focus-within:text-emerald-600" />
              <input 
                type="text" 
                placeholder="Search conversations..." 
                className="w-full pl-12 pr-4 py-3 bg-white/50 border border-emerald-100/50 rounded-2xl text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 pb-8 space-y-2 no-scrollbar">
            {/* AI Assistant Card */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setShowAIChat(true);
                setSelectedChat(null);
                setMobileChatView(true);
              }}
              className={`p-5 flex items-center gap-4 cursor-pointer rounded-[2rem] transition-all ${showAIChat ? 'bg-emerald-900 border-none text-white shadow-lg' : 'bg-white hover:bg-emerald-50/50 border border-emerald-100/10 shadow-ambient'}`}
            >
              <div className="relative">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-md ${showAIChat ? 'bg-emerald-800' : 'signature-gradient text-white'}`}>
                  <Bot size={28} />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-white rounded-full"></div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <h3 className={`font-bold font-manrope truncate ${showAIChat ? 'text-white' : 'text-emerald-950'}`}>MentorBot</h3>
                  <span className={`text-[10px] uppercase font-bold tracking-tighter px-1.5 py-0.5 rounded ${showAIChat ? 'bg-emerald-800 text-emerald-100' : 'bg-emerald-100 text-emerald-700'}`}>AI</span>
                </div>
                <p className={`text-xs truncate ${showAIChat ? 'text-emerald-100/70' : 'text-emerald-700/60'}`}>Ask about fees or programs</p>
              </div>
            </motion.div>

            <div className="h-4"></div>
            <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-emerald-900/30 mb-2 font-manrope">Recent Chats</p>

            {loading ? (
              <div className="flex flex-col items-center justify-center p-12 text-emerald-200">
                <Loader className="w-8 h-8 animate-spin mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Loading chats</span>
              </div>
            ) : (
              chats.map((chat) => {
                const otherUser = getOtherParticipant(chat);
                const isActive = selectedChat?._id === chat._id;
                return (
                  <motion.div 
                    key={chat._id}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => {
                      setSelectedChat(chat);
                      setShowAIChat(false);
                      setMobileChatView(true);
                    }}
                    className={`p-5 flex items-center gap-4 cursor-pointer rounded-[2rem] transition-all ${isActive ? 'bg-white shadow-ambient border-emerald-100' : 'hover:bg-white/50'}`}
                  >
                    <div className="relative">
                      {otherUser.profile?.photo ? (
                        <img src={otherUser.profile.photo} alt="" className="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow-sm" />
                      ) : (
                        <div className="w-14 h-14 signature-gradient rounded-2xl flex items-center justify-center text-white font-bold text-xl font-manrope shadow-md">
                          {otherUser.profile?.fullName?.[0]}
                        </div>
                      )}
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-white rounded-full"></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-0.5">
                        <h3 className="font-extrabold font-manrope text-emerald-950 truncate">{otherUser.profile?.fullName}</h3>
                        <span className="text-[10px] font-bold text-emerald-900/40">
                          {chat.updatedAt ? new Date(chat.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                        </span>
                      </div>
                      <p className="text-xs text-emerald-700/60 truncate font-medium">
                        {chat.latestMessageText || 'Start a conversation...'}
                      </p>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>

        {/* Chat View Area */}
        <div className={`flex-1 flex flex-col bg-white relative ${!mobileChatView ? 'hidden lg:flex' : 'flex'}`}>
          {(selectedChat || showAIChat) ? (
            <>
              {/* Enhanced Header */}
              <div className="h-24 bg-white/50 backdrop-blur-md border-b border-emerald-100/30 px-8 flex items-center justify-between z-10 shadow-sm">
                <div className="flex items-center gap-4">
                  <button onClick={() => setMobileChatView(false)} className="lg:hidden p-2 -ml-2 text-emerald-900">
                    <ArrowLeft className="w-6 h-6" />
                  </button>
                  <div className="relative">
                    {showAIChat ? (
                      <div className="w-12 h-12 signature-gradient rounded-2xl flex items-center justify-center text-white shadow-md">
                         <Bot size={24} />
                      </div>
                    ) : getOtherParticipant(selectedChat).profile?.photo ? (
                      <img src={getOtherParticipant(selectedChat).profile.photo} alt="" className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-white" />
                    ) : (
                      <div className="w-12 h-12 signature-gradient rounded-2xl flex items-center justify-center text-white font-extrabold font-manrope shadow-md">
                        {getOtherParticipant(selectedChat).profile?.fullName?.[0]}
                      </div>
                    )}
                  </div>
                  <div>
                    <h2 className="font-extrabold text-emerald-950 font-manrope text-lg tracking-tight">
                      {showAIChat ? 'MentorBot' : getOtherParticipant(selectedChat).profile?.fullName}
                    </h2>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Active Now</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                   {!showAIChat && (
                     <>
                      <button className="w-12 h-12 flex items-center justify-center text-emerald-600 hover:bg-emerald-50 rounded-2xl transition-all">
                        <Phone size={20} />
                      </button>
                      <button className="w-12 h-12 flex items-center justify-center text-emerald-600 hover:bg-emerald-50 rounded-2xl transition-all">
                        <Video size={20} />
                      </button>
                     </>
                   )}
                  <button className="w-12 h-12 flex items-center justify-center text-emerald-300 hover:text-emerald-900 transition-all">
                    <MoreVertical size={20} />
                  </button>
                </div>
              </div>

              {/* Messages Flow */}
              <div className="flex-1 overflow-y-auto px-10 py-10 space-y-8 bg-emerald-50/10 no-scrollbar">
                {messagesLoading && !showAIChat ? (
                  <div className="flex flex-col items-center justify-center h-full text-emerald-200">
                    <Loader className="w-10 h-10 animate-spin mb-4" />
                    <p className="text-[10px] font-bold uppercase tracking-widest">Aligning conversation</p>
                  </div>
                ) : (
                  <>
                    <div className="text-center mb-12">
                      <span className="text-[10px] uppercase font-black tracking-[0.2em] text-emerald-900/20 bg-emerald-50/50 px-8 py-2.5 rounded-full border border-emerald-100/30">
                        {showAIChat ? 'Encrypted AI Session' : 'Encrypted Sanctuary Connection'}
                      </span>
                    </div>
                    
                    {(showAIChat ? aiMessages : messages).map((msg, index) => {
                      const isMe = msg.sender._id === user._id;
                      return (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          key={msg._id || index}
                          className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-[70%] ${isMe ? 'order-2' : ''}`}>
                            <div className={`px-7 py-5 rounded-[2.5rem] text-[15px] message-shadow font-medium leading-relaxed ${
                              isMe 
                                ? 'signature-gradient text-white rounded-br-none' 
                                : 'bg-white text-emerald-950 rounded-bl-none border border-emerald-100/50 shadow-sm'
                            }`}>
                              {msg.content}
                            </div>
                            <span className={`text-[10px] font-black text-emerald-900/20 mt-3 block px-4 uppercase tracking-widest ${isMe ? 'text-right' : 'text-left'}`}>
                              {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </motion.div>
                      );
                    })}

                    {isTyping && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-start"
                      >
                        <div className="bg-white px-6 py-4 rounded-[1.5rem] rounded-bl-none border border-emerald-100/50 shadow-sm flex gap-1.5">
                          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                        </div>
                      </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                  </>
                )}
              </div>

              {/* Dynamic Action Bar */}
              {showAIChat && (
                <div className="px-10 py-4 flex gap-3 overflow-x-auto no-scrollbar bg-white/80 backdrop-blur-sm border-t border-emerald-100/20">
                  {SUGGESTED_QUESTIONS.map((q, i) => (
                    <button 
                      key={i}
                      onClick={() => handleAISend(null, q)}
                      className="px-6 py-3 bg-emerald-50/50 hover:bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-2xl border border-emerald-100/50 transition-all whitespace-nowrap active:scale-95 shadow-sm"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* Enhanced Input Area */}
              <div className="p-10 bg-white border-t border-emerald-100/30">
                <form onSubmit={showAIChat ? handleAISend : handleSendMessage} className="flex items-center gap-4 bg-emerald-50/30 rounded-[2.5rem] p-2 pl-8 group transition-all focus-within:bg-white focus-within:shadow-ambient border border-transparent focus-within:border-emerald-100/50">
                <input 
                  type="text" 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Share your thoughts..." 
                  className="flex-1 bg-transparent border-none focus:ring-0 px-2 py-5 text-sm font-bold text-emerald-950 placeholder:text-emerald-900/20"
                />
                <button 
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="w-16 h-16 signature-gradient hover:opacity-90 disabled:opacity-30 text-white rounded-full flex items-center justify-center transition-all shadow-xl shadow-emerald-900/10 active:scale-95 flex-shrink-0"
                >
                  <Send size={24} />
                </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-12 bg-white">
              <div className="w-32 h-32 signature-gradient rounded-[3rem] flex items-center justify-center mb-10 shadow-2xl animate-pulse">
                <MessageSquare size={48} className="text-white" />
              </div>
              <h2 className="text-4xl font-extrabold text-emerald-950 font-manrope mb-4 tracking-tight">Your Digital Sanctuary</h2>
              <p className="text-emerald-700/60 max-w-sm font-medium leading-relaxed">Select a conversation to start sharing wisdom and guiding future leaders.</p>
              <button onClick={() => router.push("/search")} className="mt-8 px-8 py-3 bg-emerald-50 text-emerald-700 font-bold rounded-2xl hover:bg-emerald-100 transition-all">Explore Mentors</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const Layout = user?.role === 'mentor' ? MentorLayout : MenteeLayout;

  return (
    <Layout>
      {MessagesContent}
    </Layout>
  );
}
