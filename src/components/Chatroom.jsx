import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';

const localMockMessages = [
  { id: '1', sender: 'Shlok', text: 'hey gorgeous <3', time: '02:14 AM' },
];

export default function Chatroom() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);
  const currentUser = 'Shravani';

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (!db) return;
    console.log("Setting up Firestore listener...");
    const q = query(collection(db, 'messages'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      console.log("Snapshot received! Count:", snapshot.docs.length);
      const msgs = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          time: data.createdAt
            ? new Date(data.createdAt.toDate()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : 'Just now'
        };
      });
      // Sort manually in JS for now to avoid index issues
      msgs.sort((a, b) => (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0));
      setMessages(msgs);
    }, (error) => {
      console.error("Firestore listener error:", error);
    });
    return () => unsubscribe();
  }, []);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const newText = inputValue;
    setInputValue('');

    if (db) {
      try {
        await addDoc(collection(db, 'messages'), {
          text: newText,
          sender: currentUser,
          createdAt: serverTimestamp()
        });
      } catch (err) {
        console.error("Error sending message", err);
        alert("Firebase Error: " + err.message);
      }
    } else {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: currentUser,
        text: newText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setTimeout(() => setIsTyping(true), 1200);
      setTimeout(() => {
        setIsTyping(false);
        const cuteReplies = [
          "i miss u more baby",
          "ur literally perfect",
          "im thinking about you <3",
          "cant wait to see you",
          "you're my favorite person",
          "im so lucky to have u",
          "omg stop being so cute",
          "ily sm seriously",
        ];
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          sender: 'Shlok',
          text: cuteReplies[Math.floor(Math.random() * cuteReplies.length)],
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
      }, 3500);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white text-black font-sans win98-inset">

      {/* Minimal Header - just shows online status */}
      <div className="bg-gradient-to-r from-pink-400 to-pink-300 p-2 border-b border-pink-400 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-green-400 border border-white animate-pulse"></div>
          <span className="text-white font-bold text-xs tracking-wide">● online</span>
        </div>
        <button 
          onClick={async () => {
            if (window.confirm("Clear all messages?")) {
              const { getDocs, deleteDoc, doc } = await import('firebase/firestore');
              const q = query(collection(db, 'messages'));
              const snapshot = await getDocs(q);
              snapshot.forEach((d) => deleteDoc(doc(db, 'messages', d.id)));
            }
          }}
          className="text-[10px] text-pink-100 hover:text-white transition-colors"
        >
          [clear]
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-white" ref={scrollRef}>
        {messages.length === 0 && (
          <div className="text-center text-gray-400 text-xs mt-10">
            No messages yet. Send one to start!
            <br/>
            <span className="text-[10px] opacity-50">(Status: {db ? 'Connected' : 'Offline'})</span>
          </div>
        )}
        {messages.map((msg) => {
          const isMe = msg.sender === currentUser;
          return (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              key={msg.id}
              className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`px-3 py-2 text-sm shadow-sm max-w-[80%] rounded-2xl ${
                  isMe
                    ? 'bg-pink-400 text-white rounded-tr-none'
                    : 'bg-gray-100 text-gray-800 border border-gray-200 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
              <div className="text-[9px] text-gray-300 mt-0.5 px-1">{msg.time}</div>
            </motion.div>
          );
        })}

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start">
            <div className="bg-gray-100 border border-gray-200 rounded-2xl rounded-tl-none px-3 py-2 text-sm text-gray-500 italic">
              ...
            </div>
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div className="p-2 border-t border-gray-200 bg-gray-50">
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 border border-gray-300 rounded-full px-3 py-1.5 text-sm focus:outline-none focus:border-pink-400 bg-white"
            placeholder="say something cute..."
          />
          <button
            type="submit"
            className="px-4 py-1.5 bg-pink-400 text-white rounded-full text-sm font-bold hover:bg-pink-500 active:scale-95 transition-all"
          >
            ♥
          </button>
        </form>
      </div>
    </div>
  );
}
