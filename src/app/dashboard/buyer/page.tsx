"use client";

import { useState } from "react";
import { Search, ShoppingBag, Store, Package, Star, MessagesSquare, XCircle, CreditCard, RefreshCcw, Clock, CheckCircle2, Loader2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import { useStore } from "@/store/useStore";

const statusBorderColor: Record<string, string> = {
  "Belum Dibayar": "border-l-yellow-500",
  "Selesai": "border-l-green-500",
  "Perlu Dikirim": "border-l-blue-500",
  "Telah Dikirim": "border-l-purple-500",
  "Dibatalkan": "border-l-red-500",
};

const statusDotColor: Record<string, string> = {
  "Belum Dibayar": "bg-yellow-500",
  "Selesai": "bg-green-500",
  "Perlu Dikirim": "bg-blue-500",
  "Telah Dikirim": "bg-purple-500",
  "Dibatalkan": "bg-red-500",
};

const statusBadgeBg: Record<string, string> = {
  "Belum Dibayar": "bg-yellow-900/50 text-yellow-400 border-yellow-500",
  "Selesai": "bg-green-900/50 text-green-400 border-green-500",
  "Perlu Dikirim": "bg-blue-900/50 text-blue-400 border-blue-500",
  "Telah Dikirim": "bg-purple-900/50 text-purple-400 border-purple-500",
  "Dibatalkan": "bg-red-900/50 text-red-400 border-red-500",
};

const tabDisplayMap: Record<string, string> = {
  "Semua": "Semua (すべて)",
  "Belum Dibayar": "Belum Dibayar (未払い)",
  "Perlu Dikirim": "Perlu Dikirim (発送予定)",
  "Telah Dikirim": "Telah Dikirim (発送済み)",
  "Selesai": "Selesai (完了)",
  "Dibatalkan": "Dibatalkan (キャンセル)",
};

export default function BuyerDashboard() {
  const [activeTab, setActiveTab] = useState("Semua");
  const tabs = ["Semua", "Belum Dibayar", "Perlu Dikirim", "Telah Dikirim", "Selesai", "Dibatalkan"];
  const { buyerOrders } = useStore();

  const filteredOrders = activeTab === "Semua"
    ? buyerOrders
    : buyerOrders.filter(o => o.status === activeTab);

  return (
    <div className="min-h-screen flex flex-col w-full bg-background font-sans text-sm selection:bg-accent selection:text-foreground relative">
      {/* Decorative Watermark for whole page */}
      <div className="fixed top-20 right-8 opacity-5 text-[8rem] font-black writing-vertical text-foreground select-none pointer-events-none z-0 tracking-[2rem]">
        ネオブルータリズム
      </div>

      {/* Header */}
      

      {/* Main Layout */}
      <main className="flex-grow container mx-auto max-w-5xl px-4 py-8 relative z-10">

        {/* Stats Summary Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 stagger-children">
          <div className="animate-slide-up bg-secondary-background border-[3px] border-border border-t-[6px] border-t-blue-500 rounded-sm neobrutalism-shadow-sm p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-900/50 border-[3px] border-blue-500 rounded-sm flex items-center justify-center flex-shrink-0">
              <Package size={20} className="text-blue-400" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-2xl font-black text-foreground leading-none">2</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-0.5">Total Pesanan</p>
            </div>
          </div>
          <div className="animate-slide-up bg-secondary-background border-[3px] border-border border-t-[6px] border-t-yellow-500 rounded-sm neobrutalism-shadow-sm p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-900/50 border-[3px] border-yellow-500 rounded-sm flex items-center justify-center flex-shrink-0">
              <Clock size={20} className="text-yellow-400" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-2xl font-black text-foreground leading-none">1</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-0.5">Menunggu Bayar</p>
            </div>
          </div>
          <div className="animate-slide-up bg-secondary-background border-[3px] border-border border-t-[6px] border-t-orange-500 rounded-sm neobrutalism-shadow-sm p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-900/50 border-[3px] border-orange-500 rounded-sm flex items-center justify-center flex-shrink-0">
              <Loader2 size={20} className="text-orange-400" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-2xl font-black text-foreground leading-none">0</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-0.5">Dalam Proses</p>
            </div>
          </div>
          <div className="animate-slide-up bg-secondary-background border-[3px] border-border border-t-[6px] border-t-green-500 rounded-sm neobrutalism-shadow-sm p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-green-900/50 border-[3px] border-green-500 rounded-sm flex items-center justify-center flex-shrink-0">
              <CheckCircle2 size={20} className="text-green-400" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-2xl font-black text-foreground leading-none">1</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-0.5">Selesai</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-6 stagger-children">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`animate-slide-up cursor-pointer px-5 py-2.5 font-bold uppercase tracking-wider text-xs rounded-sm border-[3px] transition-all duration-300 ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground border-border neobrutalism-shadow-sm"
                  : "bg-secondary-background text-gray-400 border-border hover:bg-black/50 hover:-translate-y-0.5"
              }`}
            >
              {tabDisplayMap[tab] || tab}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="animate-fade-in bg-secondary-background border-[3px] border-border rounded-sm p-2 flex items-center mb-6 focus-within:neobrutalism-shadow focus-within:border-l-primary focus-within:border-l-4 transition-all duration-300">
          <div className="w-9 h-9 bg-primary/20 rounded-full flex items-center justify-center mx-2 flex-shrink-0">
            <Search size={18} className="text-primary" strokeWidth={3} />
          </div>
          <input
            type="text"
            placeholder="Cari nama produk atau No. Pesanan... (検索)"
            className="bg-transparent border-none outline-none w-full text-foreground font-bold h-10 placeholder:font-medium placeholder:text-gray-500"
          />
        </div>

        {/* Orders List */}
        <div className="flex flex-col gap-6 stagger-children">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className={`animate-slide-up card-hover bg-secondary-background border-[3px] border-border rounded-sm flex flex-col border-l-[6px] ${statusBorderColor[order.status] || "border-l-border"}`}
            >
              {/* Order Header */}
              <div className="p-4 border-b-[3px] border-border flex justify-between items-center bg-black/50">
                <div className="font-black text-foreground flex items-center gap-2 uppercase">
                  <Store size={18} /> {order.seller}{" "}
                  <span className="bg-primary text-white text-[10px] px-1.5 py-0.5 border-[3px] border-border font-bold rounded-sm">
                    MALL
                  </span>
                  <span className="text-xs font-medium text-gray-400 normal-case ml-2">{order.date}</span>
                </div>
                <div
                  className={`font-black uppercase px-3 py-1 border-[3px] tracking-wider text-xs rounded-sm flex items-center gap-1.5 ${statusBadgeBg[order.status] || "bg-secondary-background text-gray-400 border-border"}`}
                >
                  <span className={`w-2 h-2 rounded-full border border-border ${statusDotColor[order.status] || "bg-gray-400"}`} />
                  {order.status}
                </div>
              </div>

              {/* Product Details */}
              <div className="p-6 flex flex-col md:flex-row gap-6 border-b-[3px] border-border">
                <div className="w-24 h-24 border-[3px] border-border rounded-sm flex-shrink-0 overflow-hidden neobrutalism-shadow-sm">
                  <img src={order.image} alt="Produk" className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" />
                </div>
                <div className="flex-grow flex flex-col justify-center">
                  <h3 className="font-black text-lg text-foreground line-clamp-2 uppercase leading-tight mb-2">
                    {order.item}
                  </h3>
                  <div className="flex items-center gap-4 text-gray-400 font-bold">
                    <span className="bg-black/50 border-[3px] border-border px-2 py-0.5 text-xs rounded-sm">
                      Variasi: Standar
                    </span>
                    <span>x1</span>
                  </div>
                </div>
                <div className="flex items-center justify-end md:items-start text-primary font-black text-xl">
                  {order.total}
                </div>
              </div>

              {/* Total & Actions */}
              <div className="p-6 bg-secondary-background flex flex-col items-end gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-gray-400 font-bold uppercase text-sm">Total Pesanan:</span>
                  <span className="text-2xl font-black text-primary">{order.total}</span>
                </div>

                <div className="flex gap-3 mt-1">
                  {order.status === "Belum Dibayar" ? (
                    <>
                      <Button
                        variant="outline"
                        className="w-40 border-[3px] border-border bg-secondary-background text-foreground hover:bg-black/50 h-12 uppercase tracking-widest cursor-pointer transition-all duration-300 hover:scale-105"
                      >
                        <XCircle size={16} className="mr-2" strokeWidth={3} /> Batalkan
                      </Button>
                      <Button className="w-40 border-[3px] border-border bg-primary text-primary-foreground h-12 uppercase tracking-widest cursor-pointer transition-all duration-300 hover:scale-105 hover:brightness-110 neobrutalism-shadow-sm">
                        <CreditCard size={16} className="mr-2" strokeWidth={3} /> Bayar
                      </Button>
                    </>
                  ) : order.status === "Selesai" ? (
                    <>
                      <Button
                        variant="outline"
                        className="w-40 border-[3px] border-border bg-secondary-background text-foreground hover:bg-black/50 h-12 uppercase tracking-widest cursor-pointer transition-all duration-300 hover:scale-105"
                      >
                        <Star size={16} className="mr-2" strokeWidth={3} /> Nilai
                      </Button>
                      <Button className="w-40 border-[3px] border-border bg-primary text-primary-foreground h-12 uppercase tracking-widest cursor-pointer transition-all duration-300 hover:scale-105 hover:brightness-110 neobrutalism-shadow-sm">
                        <RefreshCcw size={16} className="mr-2" strokeWidth={3} /> Beli Lagi
                      </Button>
                    </>
                  ) : (
                    <Button className="w-48 border-[3px] border-border bg-primary text-primary-foreground h-12 uppercase tracking-widest cursor-pointer transition-all duration-300 hover:scale-105 hover:brightness-110 neobrutalism-shadow-sm">
                      <MessagesSquare size={16} className="mr-2" strokeWidth={3} /> Hubungi Penjual
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filteredOrders.length === 0 && (
            <div className="animate-fade-in relative bg-secondary-background border-[3px] border-border neobrutalism-shadow rounded-sm flex flex-col items-center justify-center py-24 grid-pattern overflow-hidden">
              <div className="absolute top-4 right-4 opacity-10 text-6xl font-black writing-vertical text-foreground select-none pointer-events-none">
                何も見つかりません
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 bg-primary/20 border-[3px] border-border rounded-full flex items-center justify-center text-primary mb-6 animate-float">
                  <ShoppingBag size={40} strokeWidth={2.5} />
                </div>
                <p className="text-foreground font-black uppercase tracking-widest text-lg mb-2">
                  Belum ada pesanan
                </p>
                <p className="text-gray-400 font-medium text-sm mb-6">
                  Pesanan kamu dengan status &ldquo;{activeTab}&rdquo; kosong.
                </p>
                <a
                  href="/"
                  className="cursor-pointer bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs px-6 py-3 border-[3px] border-border rounded-sm neobrutalism-shadow-sm transition-all duration-300 hover:-translate-y-1 hover:neobrutalism-shadow"
                >
                  Jelajahi Produk
                </a>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      
    </div>
  );
}
