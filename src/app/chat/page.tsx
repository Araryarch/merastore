"use client";

import { useState } from "react";
import { ArrowLeft, Send, Search, Image as ImageIcon, Store, MoreVertical } from "lucide-react";
import Link from "next/link";

// Dummy data
const contacts = [
  { id: "hmtca", name: "HMTCA ITS", lastMsg: "Siap kak, barang ready!", time: "10:24", unread: 0, online: true },
  { id: "bem", name: "BEM ITS", lastMsg: "Pre-order ditutup besok ya.", time: "Kemarin", unread: 2, online: false },
  { id: "kopma", name: "KOPMA ITS", lastMsg: "Terima kasih sudah berbelanja.", time: "12 Mei", unread: 0, online: false },
  { id: "hmsi", name: "HMSI ITS", lastMsg: "Ukuran XL sisa 2 pcs kak.", time: "10 Mei", unread: 0, online: true },
];

const messages = [
  { id: 1, sender: "user", text: "Halo min, jaket himpunan yang warna navy ukuran XL masih ada?", time: "10:20" },
  { id: 2, sender: "seller", text: "Halo kak! Sebentar saya cek di gudang ya.", time: "10:21" },
  { id: 3, sender: "seller", text: "Siap kak, barang ready! Sisa 5 pcs untuk ukuran XL warna Navy. Silakan langsung di-checkout ya sebelum kehabisan.", time: "10:24" },
];

export default function ChatPage() {
  const [activeContact, setActiveContact] = useState(contacts[0]);
  const [msgInput, setMsgInput] = useState("");
  const [chatLog, setChatLog] = useState(messages);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgInput.trim()) return;
    
    setChatLog([...chatLog, { 
      id: Date.now(), 
      sender: "user", 
      text: msgInput, 
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) 
    }]);
    setMsgInput("");
  };

  return (
    <div className="min-h-screen w-full bg-background font-sans text-sm selection:bg-foreground selection:text-background flex flex-col">
      {/* Editorial Chat Container */}
      <main className="flex-grow flex w-full relative z-10 h-[calc(100vh-140px)] animate-fade-in border-b-[3px] border-border">
        
        {/* Left Sidebar: Contacts */}
        <div className="w-full md:w-[350px] lg:w-[450px] shrink-0 border-r-[3px] border-border flex flex-col bg-background">
          {/* Sidebar Header */}
          <div className="p-6 border-b-[3px] border-border">
            <h1 className="text-4xl font-black uppercase tracking-tighter mb-6 text-foreground">Messages</h1>
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground" size={18} strokeWidth={3} />
              <input 
                type="text" 
                placeholder="Search conversations..." 
                className="w-full bg-secondary-background border-[3px] border-border rounded-none py-4 pl-12 pr-6 text-sm font-black text-foreground focus:outline-none focus:border-foreground transition-all neobrutalism-shadow-sm"
              />
            </div>
          </div>

          {/* Contact List */}
          <div className="flex-grow overflow-y-auto no-scrollbar">
            {contacts.map((contact) => (
              <button 
                key={contact.id}
                onClick={() => setActiveContact(contact)}
                className={`w-full text-left p-6 border-b-[3px] border-border transition-all duration-300 flex items-start gap-4 group cursor-pointer ${
                  activeContact.id === contact.id 
                    ? "bg-foreground text-background" 
                    : "hover:bg-secondary-background text-foreground"
                }`}
              >
                {/* Avatar */}
                <div className={`w-14 h-14 shrink-0 rounded-none border-[3px] flex items-center justify-center font-black text-xl uppercase ${
                  activeContact.id === contact.id 
                    ? "border-background bg-background text-foreground" 
                    : "border-border bg-primary text-black"
                }`}>
                  {contact.name.substring(0, 2)}
                </div>
                
                {/* Info */}
                <div className="flex-grow overflow-hidden">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-black text-lg uppercase tracking-tight truncate">{contact.name}</h3>
                    <span className={`text-[10px] font-black uppercase tracking-widest shrink-0 ${activeContact.id === contact.id ? "text-background/70" : "text-gray-500"}`}>
                      {contact.time}
                    </span>
                  </div>
                  <p className={`text-sm font-bold truncate ${activeContact.id === contact.id ? "text-background/90" : "text-gray-400"}`}>
                    {contact.lastMsg}
                  </p>
                </div>

                {/* Unread Badge */}
                {contact.unread > 0 && (
                  <div className="bg-primary border-2 border-border text-black w-6 h-6 flex items-center justify-center text-[10px] font-black neobrutalism-shadow-sm mt-2">
                    {contact.unread}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Right Panel: Chat Area */}
        <div className="flex-grow flex flex-col bg-secondary-background relative overflow-hidden hidden md:flex">
          {/* Massive Background Typography */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-black text-border opacity-[0.03] pointer-events-none select-none tracking-tighter whitespace-nowrap">
            {activeContact.name}
          </div>

          {/* Chat Header */}
          <div className="px-8 py-6 border-b-[3px] border-border bg-background flex items-center justify-between z-10 relative">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-16 h-16 bg-primary border-[3px] border-border rounded-none flex items-center justify-center font-black text-2xl text-black neobrutalism-shadow-sm">
                  {activeContact.name.substring(0, 2)}
                </div>
                {activeContact.online && (
                  <div className="absolute -bottom-2 -right-2 w-5 h-5 bg-[#05E17A] border-[3px] border-border rounded-none z-10 animate-pulse"></div>
                )}
              </div>
              <div>
                <h2 className="text-3xl font-black uppercase tracking-tighter text-foreground leading-none mb-1">
                  {activeContact.name}
                </h2>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Official Store</span>
                  <Link href="/product/PRD-01" className="text-[10px] font-black bg-secondary-background border-2 border-border px-2 py-0.5 text-foreground hover:bg-foreground hover:text-background transition-colors flex items-center gap-1">
                    <Store size={10} /> View Profile
                  </Link>
                </div>
              </div>
            </div>
            <button className="w-12 h-12 border-[3px] border-border flex items-center justify-center bg-background text-foreground hover:bg-foreground hover:text-background transition-colors neobrutalism-shadow-sm cursor-pointer">
              <MoreVertical size={20} strokeWidth={3} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-grow overflow-y-auto p-8 flex flex-col gap-8 z-10 relative">
            {chatLog.map((msg, index) => {
              const isUser = msg.sender === "user";
              return (
                <div key={msg.id} className={`flex flex-col max-w-[70%] animate-slide-up ${isUser ? "self-end items-end" : "self-start items-start"}`} style={{ animationDelay: `${index * 50}ms` }}>
                  <div className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2 px-1">
                    {msg.time}
                  </div>
                  <div className={`px-6 py-4 text-base font-bold leading-relaxed border-[3px] border-border rounded-none ${
                    isUser 
                      ? "bg-primary text-black neobrutalism-shadow" 
                      : "bg-background text-foreground neobrutalism-shadow-sm"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input Area */}
          <div className="p-6 border-t-[3px] border-border bg-background z-10 relative">
            <form onSubmit={handleSend} className="flex gap-4">
              <button type="button" className="w-16 h-16 shrink-0 border-[3px] border-border flex items-center justify-center bg-secondary-background text-foreground hover:bg-foreground hover:text-background transition-colors neobrutalism-shadow-sm cursor-pointer">
                <ImageIcon size={24} strokeWidth={2.5} />
              </button>
              <input 
                type="text" 
                value={msgInput}
                onChange={(e) => setMsgInput(e.target.value)}
                placeholder="TYPE A MESSAGE..." 
                className="flex-grow bg-secondary-background border-[3px] border-border px-6 text-lg font-black text-foreground focus:outline-none focus:border-primary transition-all neobrutalism-shadow-sm placeholder:text-gray-600 uppercase"
              />
              <button 
                type="submit" 
                disabled={!msgInput.trim()}
                className="w-32 h-16 shrink-0 border-[3px] border-border flex flex-col items-center justify-center bg-foreground text-background hover:bg-primary hover:text-black transition-all neobrutalism-shadow cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                <span className="text-xs font-black uppercase tracking-[0.2em] group-hover:-translate-y-0.5 transition-transform">Send</span>
                <Send size={16} strokeWidth={3} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>

      </main>
    </div>
  );
}
