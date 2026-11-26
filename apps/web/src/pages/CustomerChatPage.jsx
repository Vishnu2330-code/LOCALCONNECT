import React, { useEffect, useState } from 'react';
import { Send, MessageSquare, ShieldCheck } from 'lucide-react';
import api from '@localconnect/api-client';
import { useAuthStore } from '../store/useAuthStore';

export const CustomerChatPage = () => {
  const { user } = useAuthStore();
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch all user conversations
  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const res = await api.getConversations();
        if (res.data && res.data.length > 0) {
          setConversations(res.data);
          setActiveConversation(res.data[0]);
        }
      } catch (err) {
        console.error('Failed to load conversations:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchConversations();
  }, []);

  // Fetch messages for active conversation
  const fetchMessages = async (convId) => {
    try {
      const res = await api.getConversationMessages(convId);
      if (res.data?.messages) {
        setMessages(res.data.messages);
      }
    } catch (err) {
      console.error('Failed to load messages:', err);
    }
  };

  useEffect(() => {
    if (activeConversation) {
      fetchMessages(activeConversation._id);
      const interval = setInterval(() => fetchMessages(activeConversation._id), 4000);
      return () => clearInterval(interval);
    }
  }, [activeConversation]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConversation) return;

    const content = newMessage.trim();
    setNewMessage('');

    try {
      const res = await api.sendMessage(activeConversation._id, content);
      if (res.data) {
        setMessages((prev) => [...prev, res.data]);
      }
    } catch (err) {
      console.error('Failed to send message:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold text-slate-900 mb-6">Service Conversations</h1>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-3 h-[600px]">
          {/* Conversation List */}
          <div className="border-r border-slate-100 overflow-y-auto">
            <div className="p-4 border-b border-slate-100">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Technician Chats</h2>
            </div>
            {conversations.length === 0 ? (
              <p className="p-4 text-xs text-slate-400">No active conversations.</p>
            ) : (
              conversations.map((conv) => (
                <button
                  key={conv._id}
                  onClick={() => setActiveConversation(conv)}
                  className={`w-full p-4 text-left border-b border-slate-50 flex items-center gap-3 transition-colors ${
                    activeConversation?._id === conv._id ? 'bg-purple-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                    {conv.providerId?.fullName?.charAt(0) || 'P'}
                  </div>
                  <div className="overflow-hidden">
                    <h3 className="text-xs font-bold text-slate-900 truncate">{conv.providerId?.fullName}</h3>
                    <p className="text-[11px] text-slate-500 truncate">{conv.lastMessageText || 'Appointment conversation'}</p>
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Active Chat Window */}
          <div className="md:col-span-2 flex flex-col h-full">
            {activeConversation ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-xs">
                      {activeConversation.providerId?.fullName?.charAt(0) || 'P'}
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-slate-900">
                        {activeConversation.providerId?.fullName}
                      </h3>
                      <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        Verified Technician
                      </span>
                    </div>
                  </div>
                </div>

                {/* Message Log */}
                <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50">
                  {messages.map((m) => {
                    const isMe = m.senderId === user?.id || m.senderId?._id === user?.id;
                    return (
                      <div
                        key={m._id}
                        className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs px-4 py-2.5 rounded-2xl text-xs ${
                            isMe
                              ? 'bg-purple-600 text-white rounded-br-none shadow-sm'
                              : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-xs'
                          }`}
                        >
                          <p>{m.content}</p>
                          <span
                            className={`text-[9px] block mt-1 ${
                              isMe ? 'text-purple-200' : 'text-slate-400'
                            }`}
                          >
                            {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Input Form */}
                <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-100 flex gap-2 bg-white">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message to the technician..."
                    className="flex-1 px-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-purple-600"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1"
                  >
                    <span>Send</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-xs text-slate-400">Select an appointment conversation to start chatting.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerChatPage;
