"use client";

import { useState } from "react";
import { ArrowLeft, Search, Paperclip, Send, Clock, User, Star, Box, ShieldCheck, ChevronRight } from "lucide-react";
import Link from "next/link";

const contacts = [
  { id: "hmtca", name: "HMTCA ITS", lastMsg: "Siap kak, barang ready!", time: "10:24:55", unread: 0, online: true, category: "Official" },
  { id: "bem", name: "BEM ITS", lastMsg: "Pre-order ditutup besok ya.", time: "09:12:30", unread: 2, online: false, category: "Official" },
  { id: "kopma", name: "KOPMA ITS", lastMsg: "Terima kasih sudah berbelanja.", time: "12/05", unread: 0, online: false, category: "Official" },
  { id: "hmsi", name: "HMSI ITS", lastMsg: "Ukuran XL sisa 2 pcs kak.", time: "10/05", unread: 0, online: true, category: "Official" },
];

const messages = [
  { id: 1, sender: "user", text: "Halo min, jaket himpunan yang warna navy ukuran XL masih ada?", time: "10:20:12" },
  { id: 2, sender: "seller", text: "Halo kak! Sebentar saya cek di gudang ya.", time: "10:21:05" },
  { id: 3, sender: "seller", text: "Siap kak, barang ready! Sisa 5 pcs untuk ukuran XL warna Navy. Silakan langsung di-checkout ya sebelum kehabisan.", time: "10:24:55" },
];

export default function DenseChatPage() {
  const [activeContact, setActiveContact] = useState(contacts[0]);
  const [msgInput, setMsgInput] = useState("");
  const [chatLog, setChatLog] = useState(messages);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgInput.trim()) return;
    setChatLog([...chatLog, { 
      id: Date.now(), sender: "user", text: msgInput, 
      time: new Date().toLocaleTimeString('id-ID', { hour12: false }) 
    }]);
    setMsgInput("");
  };

  return (
    <div className="min-h-screen bg-secondary-background font-sans text-xs selection:bg-foreground selection:text-background flex justify-center p-0 md:p-4">
      {/* Container Utuh ala Sistem Dashboard Jepang */}
      <main className="w-full max-w-[1400px] bg-background border-[3px] border-border flex flex-col h-[100vh] md:h-[95vh] neobrutalism-shadow">
        
        {/* Sistem Header Rapat */}
        <header className="border-b-[3px] border-border bg-black text-foreground flex items-center justify-between px-4 py-2 shrink-0">
          <div className="flex items-center gap-2 font-bold uppercase tracking-widest text-[10px]">
            <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1"><ArrowLeft size={12}/> INDEX (索引)</Link>
            <ChevronRight size={12} className="text-gray-600"/>
            <span className="text-gray-400">COMMUNICATION_HUB (通信)</span>
            <ChevronRight size={12} className="text-gray-600"/>
            <span className="text-primary">{activeContact.id.toUpperCase()}_LINK</span>
          </div>
          <div className="flex items-center gap-4 font-black text-[10px] uppercase tracking-widest text-gray-500">
            <span className="hidden md:inline-flex items-center gap-1"><Clock size={10}/> SYS_TIME: 10:25:30 JST</span>
            <span className="hidden lg:inline-block">IP: 192.168.1.104</span>
            <div className="w-2 h-2 bg-[#05E17A] border border-black"></div>
          </div>
        </header>

        {/* Panel Konten Utama (Split Grid Kaku) */}
        <div className="flex flex-grow overflow-hidden">
          
          {/* KOLOM KIRI: Daftar Kontak Rapat */}
          <div className="w-[80px] md:w-[320px] shrink-0 border-r-[3px] border-border flex flex-col bg-secondary-background">
            
            {/* Search Box */}
            <div className="p-2 border-b-[3px] border-border bg-background">
              <div className="relative flex">
                <div className="bg-border text-background p-2 flex items-center justify-center shrink-0">
                  <Search size={14} strokeWidth={3} />
                </div>
                <input 
                  type="text" 
                  placeholder="SEARCH / 検索" 
                  className="w-full bg-background border-[3px] border-border ml-[-3px] px-2 text-[10px] font-black uppercase tracking-widest text-foreground focus:outline-none focus:border-primary focus:z-10 relative"
                />
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="grid grid-cols-3 border-b-[3px] border-border text-[9px] font-black uppercase tracking-widest text-center bg-black">
              <button className="py-2 border-r-[3px] border-border bg-foreground text-background">ALL</button>
              <button className="py-2 border-r-[3px] border-border text-gray-400 hover:bg-secondary-background">UNREAD</button>
              <button className="py-2 text-gray-400 hover:bg-secondary-background">ARCHIVE</button>
            </div>

            {/* List Kontak Rapat */}
            <div className="flex-grow overflow-y-auto no-scrollbar">
              {contacts.map((c) => (
                <button 
                  key={c.id} 
                  onClick={() => setActiveContact(c)}
                  className={`w-full text-left border-b-[3px] border-border p-3 transition-colors flex gap-3 ${
                    activeContact.id === c.id ? "bg-foreground text-background" : "hover:bg-background text-foreground"
                  }`}
                >
                  <div className={`w-10 h-10 shrink-0 border-[3px] flex items-center justify-center font-black text-sm uppercase ${
                    activeContact.id === c.id ? "border-background bg-background text-foreground" : "border-border bg-primary text-black"
                  }`}>
                    {c.name.substring(0, 2)}
                  </div>
                  <div className="flex-grow min-w-0 hidden md:block">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-black text-xs uppercase truncate leading-none">{c.name}</span>
                      <span className={`text-[9px] font-black tracking-widest shrink-0 ${activeContact.id === c.id ? "text-background/70" : "text-gray-500"}`}>{c.time}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className={`text-[10px] font-bold truncate pr-2 ${activeContact.id === c.id ? "text-background/90" : "text-gray-400"}`}>
                        {c.lastMsg}
                      </p>
                      {c.unread > 0 && (
                        <span className="bg-primary border-2 border-border text-black px-1.5 py-0.5 text-[9px] font-black leading-none">
                          {c.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* KOLOM KANAN: Ruang Obrolan & Data Dashboard */}
          <div className="flex-grow flex flex-col bg-background min-w-0 relative">
            
            {/* Header Data Penjual (Tabel Padat) */}
            <div className="border-b-[3px] border-border grid grid-cols-2 lg:grid-cols-5 text-[10px] font-bold uppercase tracking-widest bg-secondary-background shrink-0">
              <div className="col-span-2 lg:col-span-2 p-3 border-r-[3px] border-b-[3px] lg:border-b-0 border-border flex items-center gap-3">
                <div className="relative">
                  <div className="w-8 h-8 bg-black border-2 border-border flex items-center justify-center font-black text-white">{activeContact.name.substring(0,2)}</div>
                  {activeContact.online && <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#05E17A] border-2 border-black"></div>}
                </div>
                <div>
                  <h2 className="font-black text-sm text-foreground leading-tight">{activeContact.name}</h2>
                  <span className="text-primary text-[9px]">ID: {activeContact.id.toUpperCase()} <span className="opacity-50">(識別子)</span></span>
                </div>
              </div>
              <div className="p-3 border-r-[3px] border-b-[3px] lg:border-b-0 border-border flex flex-col justify-center">
                <span className="text-gray-500 mb-1">RATING <span className="text-[8px]">(評価)</span></span>
                <span className="font-black text-foreground flex items-center gap-1"><Star size={10} className="text-primary fill-primary"/> 4.9 / 5.0</span>
              </div>
              <div className="p-3 border-r-[3px] border-b-[3px] lg:border-b-0 border-border flex flex-col justify-center">
                <span className="text-gray-500 mb-1">SOLD <span className="text-[8px]">(販売済)</span></span>
                <span className="font-black text-foreground">1,250 ITEMS</span>
              </div>
              <div className="p-3 flex flex-col justify-center border-b-[3px] lg:border-b-0 border-border">
                <span className="text-gray-500 mb-1">STATUS <span className="text-[8px]">(状態)</span></span>
                <span className="font-black text-foreground flex items-center gap-1"><ShieldCheck size={10} className="text-primary"/> VERIFIED</span>
              </div>
            </div>

            {/* Area Log Chat (Padat seperti Log Sistem) */}
            <div className="flex-grow overflow-y-auto p-4 flex flex-col gap-3 bg-background" style={{ backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)', backgroundSize: '15px 15px', backgroundPosition: 'center center' }}>
              
              <div className="w-full text-center my-4">
                <span className="bg-black text-primary border-[3px] border-primary px-3 py-1 font-black text-[9px] uppercase tracking-widest neobrutalism-shadow-sm">
                  --- SESSION COMMENCED: {new Date().toLocaleDateString('id-ID')} ---
                </span>
              </div>

              {chatLog.map((msg) => {
                const isUser = msg.sender === "user";
                return (
                  <div key={msg.id} className={`w-full max-w-[85%] lg:max-w-[70%] border-[3px] border-border bg-secondary-background flex flex-col relative ${isUser ? "self-end" : "self-start"}`}>
                    {/* Header Kotak Pesan */}
                    <div className="flex justify-between items-center border-b-[3px] border-border bg-black px-3 py-1.5 shrink-0">
                      <span className="font-black text-[9px] uppercase tracking-widest text-primary">
                        {isUser ? "USER_TRANSMISSION" : "SELLER_REPLY"}
                      </span>
                      <span className="font-black text-[9px] uppercase tracking-widest text-gray-500">
                        {msg.time}
                      </span>
                    </div>
                    {/* Isi Pesan */}
                    <div className="p-4 text-sm font-bold text-foreground leading-relaxed whitespace-pre-wrap">
                      {msg.text}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Input Data Bawah (Tabel Input Mekanikal) */}
            <div className="border-t-[3px] border-border bg-secondary-background shrink-0 flex flex-col">
              {/* Quick Replies / Tools Row */}
              <div className="flex gap-0 border-b-[3px] border-border overflow-x-auto no-scrollbar">
                <button className="px-4 py-2 text-[10px] font-black uppercase tracking-widest border-r-[3px] border-border hover:bg-background text-foreground flex items-center gap-2 shrink-0"><Box size={12}/> Tanya Stok (在庫)</button>
                <button className="px-4 py-2 text-[10px] font-black uppercase tracking-widest border-r-[3px] border-border hover:bg-background text-foreground shrink-0">Tanya Pengiriman (配送)</button>
                <button className="px-4 py-2 text-[10px] font-black uppercase tracking-widest border-r-[3px] border-border hover:bg-background text-foreground shrink-0">Minta Foto Asli (写真)</button>
              </div>

              {/* Main Input Row */}
              <form onSubmit={handleSend} className="flex h-20">
                <button type="button" className="w-16 shrink-0 border-r-[3px] border-border bg-black text-primary flex flex-col items-center justify-center hover:bg-primary hover:text-black transition-colors cursor-pointer">
                  <Paperclip size={18} strokeWidth={2.5} />
                  <span className="text-[8px] font-black mt-1 uppercase">ATTACH</span>
                </button>
                
                <textarea 
                  value={msgInput}
                  onChange={(e) => setMsgInput(e.target.value)}
                  placeholder="INPUT MESSAGE / メッセージを入力..." 
                  className="flex-grow bg-background text-sm font-bold text-foreground p-4 focus:outline-none focus:bg-white focus:text-black transition-colors resize-none placeholder:text-gray-600"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend(e);
                    }
                  }}
                />
                
                <button 
                  type="submit" 
                  disabled={!msgInput.trim()}
                  className="w-24 md:w-32 shrink-0 border-l-[3px] border-border bg-primary text-black flex flex-col items-center justify-center hover:bg-white transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  <Send size={20} strokeWidth={3} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform mb-1" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">SEND (送信)</span>
                </button>
              </form>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
