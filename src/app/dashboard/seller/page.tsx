"use client";

import { useState } from "react";
import { Store, ShoppingBag, Package, Wallet, BarChart3, PlusSquare, Search, MoreHorizontal, Edit, RefreshCcw, CheckCircle, XCircle, Upload, TrendingUp, ArrowUpRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

import { useStore, Product } from "@/store/useStore";

export default function SellerDashboard() {
  const [activeMenu, setActiveMenu] = useState("Produk Saya");
  const [productTab, setProductTab] = useState("Semua");
  const [orderTab, setOrderTab] = useState("Semua");
  
  const [searchQuery, setSearchQuery] = useState("");
  const [newProductName, setNewProductName] = useState("");
  const [newProductDesc, setNewProductDesc] = useState("");
  const [newProductPrice, setNewProductPrice] = useState("");
  const [newProductStock, setNewProductStock] = useState("");
  
  const { products, orders, returns, balance, pendingBalance, withdrawHistory, processOrder, resolveReturn, withdraw, addProduct } = useStore();

  const filteredProducts = products.filter(p => {
    const matchesTab = productTab === "Semua" || p.status === productTab;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });
  
  const filteredOrders = orderTab === "Semua" ? orders : orders.filter(o => o.status === orderTab);

  const handleWithdraw = () => {
    if (balance > 0) {
      withdraw(balance);
      alert("Penarikan dana berhasil diproses!");
    } else {
      alert("Saldo tidak mencukupi.");
    }
  };

  const handleAddProduct = () => {
    if (!newProductName || !newProductPrice || !newProductStock) {
      alert("Harap lengkapi nama, harga, dan stok produk!");
      return;
    }
    const newProduct: Product = {
      id: `PRD-0${products.length + 1}`,
      name: newProductName,
      price: `Rp ${Number(newProductPrice).toLocaleString('id-ID')}`,
      stock: Number(newProductStock),
      sold: 0,
      image: "https://placehold.co/400x400/DC2626/FFF?text=Produk+Baru",
      status: "Aktif",
      seller: "HMTCA ITS",
      location: "Surabaya",
      discount: "",
      category: "Lainnya"
    };
    addProduct(newProduct);
    alert("Produk berhasil ditambahkan!");
    setActiveMenu("Produk Saya");
    setNewProductName("");
    setNewProductPrice("");
    setNewProductStock("");
    setNewProductDesc("");
  };

  // Helper for menu text
  const getMenuTitle = (menu: string) => {
    if (menu === "Produk Saya") return "Produk Saya (私の製品)";
    if (menu === "Pesanan Saya") return "Pesanan Saya (注文)";
    if (menu === "Penghasilan") return "Penghasilan (収入)";
    if (menu === "Statistik") return "Statistik (統計)";
    return menu;
  };

  return (
    <div className="min-h-screen flex flex-col w-full bg-background text-foreground font-sans text-sm selection:bg-primary selection:text-primary-foreground relative overflow-hidden">
      
      {/* ══════════ HEADER ══════════ */}
      

      {/* ══════════ MAIN LAYOUT ══════════ */}
      <div className="flex-grow container mx-auto px-6 py-8 flex gap-8 relative z-10">
        
        {/* ──── SIDEBAR ──── */}
        <aside className="w-64 shrink-0 flex flex-col gap-6 bg-secondary-background border-[3px] border-border neobrutalism-shadow p-0 rounded-none h-fit sticky top-28 overflow-hidden relative">
          
          <div className="writing-vertical text-5xl font-black text-stroke opacity-10 absolute left-2 top-10 pointer-events-none text-primary">販売者ダッシュボード</div>
          
          {/* Store Profile */}
          <div className="relative z-10 p-6 pb-4 border-b-[3px] border-border bg-background">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-none bg-primary border-[3px] border-border neobrutalism-shadow-sm flex items-center justify-center text-primary-foreground font-black text-sm tracking-tight shrink-0">
                HM
              </div>
              <div className="flex flex-col">
                <span className="font-black text-sm tracking-tight text-foreground">HMTCA ITS</span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-none bg-primary animate-pulse-glow"></span>
                  <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Online</span>
                </div>
              </div>
            </div>
          </div>

          {/* Nav Groups */}
          <div className="relative z-10 flex flex-col gap-6 px-4 pb-6">
            {/* Manajemen Pesanan */}
            <div className="flex flex-col gap-1">
              <h3 className="font-black text-gray-300 uppercase tracking-[0.15em] text-[9px] px-3 pb-2 mb-1 flex items-center gap-2">
                <span className="w-4 h-[3px] bg-primary"></span>
                Manajemen Pesanan
              </h3>
              <button onClick={() => setActiveMenu("Pesanan Saya")} className={`cursor-pointer text-left px-3 py-2.5 font-bold uppercase tracking-wider transition-all duration-300 border-l-[4px] flex items-center gap-2.5 text-xs rounded-none ${activeMenu === "Pesanan Saya" ? "border-border bg-primary text-primary-foreground neobrutalism-shadow-sm" : "border-transparent text-gray-300 hover:bg-background hover:text-foreground hover:border-border"}`}>
                <ShoppingBag size={16} className={`transition-all duration-300 ${activeMenu === "Pesanan Saya" ? "text-primary-foreground" : ""}`} /> Pesanan Saya
              </button>
              <button onClick={() => setActiveMenu("Pengembalian")} className={`cursor-pointer text-left px-3 py-2.5 font-bold uppercase tracking-wider transition-all duration-300 border-l-[4px] flex items-center gap-2.5 text-xs rounded-none ${activeMenu === "Pengembalian" ? "border-border bg-primary text-primary-foreground neobrutalism-shadow-sm" : "border-transparent text-gray-300 hover:bg-background hover:text-foreground hover:border-border"}`}>
                <RefreshCcw size={16} className={`transition-all duration-300 ${activeMenu === "Pengembalian" ? "text-primary-foreground" : ""}`} /> Pengembalian
              </button>
            </div>

            {/* Manajemen Produk */}
            <div className="flex flex-col gap-1">
              <h3 className="font-black text-gray-300 uppercase tracking-[0.15em] text-[9px] px-3 pb-2 mb-1 flex items-center gap-2">
                <span className="w-4 h-[3px] bg-primary"></span>
                Manajemen Produk
              </h3>
              <button onClick={() => setActiveMenu("Produk Saya")} className={`cursor-pointer text-left px-3 py-2.5 font-bold uppercase tracking-wider transition-all duration-300 border-l-[4px] flex items-center gap-2.5 text-xs rounded-none ${activeMenu === "Produk Saya" ? "border-border bg-primary text-primary-foreground neobrutalism-shadow-sm" : "border-transparent text-gray-300 hover:bg-background hover:text-foreground hover:border-border"}`}>
                <Package size={16} className={`transition-all duration-300 ${activeMenu === "Produk Saya" ? "text-primary-foreground" : ""}`} /> Produk Saya
              </button>
              <button onClick={() => setActiveMenu("Tambah Produk")} className={`cursor-pointer text-left px-3 py-2.5 font-bold uppercase tracking-wider transition-all duration-300 border-l-[4px] flex items-center gap-2.5 text-xs rounded-none ${activeMenu === "Tambah Produk" ? "border-border bg-primary text-primary-foreground neobrutalism-shadow-sm" : "border-transparent text-gray-300 hover:bg-background hover:text-foreground hover:border-border"}`}>
                <PlusSquare size={16} className={`transition-all duration-300 ${activeMenu === "Tambah Produk" ? "text-primary-foreground" : ""}`} /> Tambah Baru
              </button>
            </div>
            
            {/* Keuangan & Data */}
            <div className="flex flex-col gap-1">
              <h3 className="font-black text-gray-300 uppercase tracking-[0.15em] text-[9px] px-3 pb-2 mb-1 flex items-center gap-2">
                <span className="w-4 h-[3px] bg-primary"></span>
                Keuangan & Data
              </h3>
              <button onClick={() => setActiveMenu("Penghasilan")} className={`cursor-pointer text-left px-3 py-2.5 font-bold uppercase tracking-wider transition-all duration-300 border-l-[4px] flex items-center gap-2.5 text-xs rounded-none ${activeMenu === "Penghasilan" ? "border-border bg-primary text-primary-foreground neobrutalism-shadow-sm" : "border-transparent text-gray-300 hover:bg-background hover:text-foreground hover:border-border"}`}>
                <Wallet size={16} className={`transition-all duration-300 ${activeMenu === "Penghasilan" ? "text-primary-foreground" : ""}`} /> Penghasilan
              </button>
              <button onClick={() => setActiveMenu("Statistik")} className={`cursor-pointer text-left px-3 py-2.5 font-bold uppercase tracking-wider transition-all duration-300 border-l-[4px] flex items-center gap-2.5 text-xs rounded-none ${activeMenu === "Statistik" ? "border-border bg-primary text-primary-foreground neobrutalism-shadow-sm" : "border-transparent text-gray-300 hover:bg-background hover:text-foreground hover:border-border"}`}>
                <BarChart3 size={16} className={`transition-all duration-300 ${activeMenu === "Statistik" ? "text-primary-foreground" : ""}`} /> Statistik Toko
              </button>
            </div>
          </div>
        </aside>

        {/* ──── CONTENT AREA ──── */}
        <main className="flex-grow bg-secondary-background border-[3px] border-border neobrutalism-shadow rounded-none min-h-[600px] flex flex-col relative overflow-hidden">
          
          {/* Content Header */}
          <div className="p-6 lg:p-8 border-b-[3px] border-border flex justify-between items-center bg-background relative overflow-hidden">
            <h2 className="animate-slide-up text-2xl font-black uppercase tracking-tighter bg-secondary-background text-foreground px-5 py-2.5 border-[3px] border-border neobrutalism-shadow-sm relative z-10">
              {getMenuTitle(activeMenu)}
            </h2>
            {activeMenu === "Produk Saya" && (
              <Button onClick={() => setActiveMenu("Tambah Produk")} className="cursor-pointer border-[3px] border-border h-10 px-6 bg-primary text-primary-foreground uppercase font-black tracking-widest text-xs hover:-translate-y-1 neobrutalism-shadow-sm hover:neobrutalism-shadow transition-all duration-300 rounded-none relative z-10">
                <PlusSquare size={16} className="mr-2" strokeWidth={2.5} /> Tambah Produk
              </Button>
            )}
          </div>

          <div className="p-6 lg:p-8 flex-grow">
            
            {/* ═══════════ PRODUK SAYA ═══════════ */}
            {activeMenu === "Produk Saya" && (
              <div className="flex flex-col gap-6 animate-fade-in">
                {/* Search Bar */}
                <div className="flex gap-4 mb-4">
                  <div className="border-[3px] border-border rounded-none flex items-center px-4 h-12 w-full max-w-lg bg-background focus-within:bg-secondary-background focus-within:neobrutalism-shadow focus-within:border-border transition-all duration-300 group">
                    <Search size={20} strokeWidth={2.5} className="text-gray-400 mr-3 group-focus-within:text-primary group-focus-within:animate-wiggle transition-colors duration-300" />
                    <input type="text" placeholder="Cari Nama Produk, SKU..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="outline-none w-full text-sm font-bold bg-transparent text-foreground placeholder:text-gray-500" />
                  </div>
                  <Button variant="outline" className="cursor-pointer h-12 px-8 border-[3px] border-border rounded-none uppercase font-black tracking-widest text-xs bg-secondary-background text-foreground hover:bg-primary hover:text-primary-foreground hover:-translate-y-0.5 transition-all duration-300 neobrutalism-shadow-sm">Cari</Button>
                </div>

                {/* Product Tabs */}
                <div className="flex gap-2 mb-6">
                  {["Semua", "Aktif", "Habis", "Diperiksa"].map((t) => (
                    <button key={t} onClick={() => setProductTab(t)} className={`cursor-pointer px-5 py-2.5 font-black uppercase tracking-wider text-[10px] transition-all duration-300 border-[3px] rounded-none ${productTab === t ? "bg-primary text-primary-foreground border-border neobrutalism-shadow-sm -translate-y-0.5" : "bg-secondary-background text-gray-400 border-border hover:bg-background hover:text-foreground"}`}>
                      {t}
                    </button>
                  ))}
                </div>

                {/* Table Header */}
                <div className="bg-primary flex py-4 px-6 text-primary-foreground font-black uppercase tracking-widest text-[10px] border-[3px] border-border rounded-none neobrutalism-shadow-sm">
                  <div className="w-[40%]">Nama Produk</div>
                  <div className="w-[15%] text-center">Harga</div>
                  <div className="w-[15%] text-center">Stok</div>
                  <div className="w-[15%] text-center">Terjual</div>
                  <div className="w-[15%] text-center">Aksi</div>
                </div>

                {/* Product Rows */}
                <div className="flex flex-col border-[3px] border-border rounded-none bg-secondary-background stagger-children">
                  {filteredProducts.length === 0 ? (
                    <div className="p-12 text-center text-gray-500 font-bold uppercase tracking-widest text-xs bg-background">
                      <Package size={32} className="mx-auto mb-3 opacity-30 text-primary" />
                      Tidak ada produk dalam status ini
                    </div>
                  ) : filteredProducts.map((p, i) => (
                    <div key={p.id} className={`animate-slide-up flex items-center py-6 px-6 hover:bg-background transition-all duration-300 cursor-pointer group border-l-[4px] border-l-transparent hover:border-l-primary ${i !== filteredProducts.length - 1 ? "border-b-[3px] border-b-border" : ""}`}>
                      <div className="w-[40%] flex gap-4">
                        <div className="w-16 h-16 border-[3px] border-border rounded-none overflow-hidden flex-shrink-0 bg-background neobrutalism-shadow-sm group-hover:neobrutalism-shadow transition-all duration-300 group-hover:-translate-y-0.5">
                           <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col justify-center gap-1.5">
                          <span className="font-bold text-foreground line-clamp-2 leading-tight group-hover:text-primary transition-colors duration-300">{p.name}</span>
                          <div className="flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-none shrink-0 border-[1px] border-border ${p.status === 'Aktif' ? 'bg-primary' : p.status === 'Habis' ? 'bg-red-700' : 'bg-yellow-500'}`}></span>
                            <span className="text-[10px] font-bold text-gray-300 bg-background px-2 py-0.5 w-fit border-[2px] border-border rounded-none">SKU: {p.id}</span>
                          </div>
                        </div>
                      </div>
                      <div className="w-[15%] text-center font-black text-base text-primary tracking-tight">{p.price}</div>
                      <div className="w-[15%] text-center font-bold text-sm text-foreground">{p.stock}</div>
                      <div className="w-[15%] text-center font-bold text-sm text-foreground">{p.sold}</div>
                      <div className="w-[15%] flex flex-col items-center gap-2">
                        <Button onClick={() => alert("Fitur Ubah Produk akan segera hadir!")} variant="outline" size="sm" className="cursor-pointer w-full border-[3px] border-border font-bold uppercase tracking-widest text-[10px] bg-secondary-background text-foreground hover:bg-primary hover:text-primary-foreground hover:-translate-y-0.5 transition-all duration-300 group/btn rounded-none">
                          <Edit size={12} className="mr-2 group-hover/btn:rotate-12 transition-transform duration-300" strokeWidth={2.5}/> Ubah
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ═══════════ PESANAN SAYA ═══════════ */}
            {activeMenu === "Pesanan Saya" && (
              <div className="flex flex-col gap-6 animate-fade-in">
                {/* Order Tabs */}
                <div className="flex gap-2 mb-6 flex-wrap">
                  {["Semua", "Belum Dibayar", "Perlu Dikirim", "Telah Dikirim", "Selesai", "Dibatalkan"].map((t) => (
                    <button key={t} onClick={() => setOrderTab(t)} className={`cursor-pointer px-4 py-2.5 font-black uppercase tracking-wider text-[10px] transition-all duration-300 border-[3px] rounded-none ${orderTab === t ? "bg-primary text-primary-foreground border-border neobrutalism-shadow-sm -translate-y-0.5" : "bg-secondary-background text-gray-400 border-border hover:bg-background hover:text-foreground"}`}>
                      {t}
                    </button>
                  ))}
                </div>

                {/* Order Cards */}
                <div className="flex flex-col gap-5 stagger-children">
                  {filteredOrders.length === 0 ? (
                    <div className="p-12 text-center text-gray-500 font-bold uppercase tracking-widest text-xs border-[3px] border-border rounded-none bg-background">
                      <ShoppingBag size={32} className="mx-auto mb-3 opacity-30 text-primary" />
                      Tidak ada formulir draf pesanan
                    </div>
                  ) : filteredOrders.map((order) => (
                    <div key={order.id} className={`animate-slide-up border-[3px] border-border rounded-none bg-secondary-background flex flex-col neobrutalism-shadow-sm hover:neobrutalism-shadow transition-all duration-300 border-l-[6px] ${order.status === 'Perlu Dikirim' ? 'border-l-primary' : order.status === 'Selesai' ? 'border-l-primary' : order.status === 'Dibatalkan' ? 'border-l-red-900' : 'border-l-gray-600'}`}>
                      <div className="p-4 border-b-[3px] border-border flex justify-between items-center bg-background">
                        <div className="flex gap-4 items-center">
                          <span className="font-black text-sm text-foreground">{order.buyer}</span>
                          <span className="text-[10px] font-bold text-gray-300 bg-background px-2 py-0.5 rounded-none border-[2px] border-border">{order.id}</span>
                          <span className="text-[10px] font-bold text-gray-500">{order.date}</span>
                        </div>
                        <div className={`px-3 py-1.5 border-[3px] border-border font-black text-[10px] uppercase tracking-widest rounded-none flex items-center gap-1.5 ${order.status === 'Perlu Dikirim' ? 'bg-primary text-primary-foreground' : order.status === 'Selesai' ? 'bg-background text-primary' : order.status === 'Dibatalkan' ? 'bg-red-900 text-white' : 'bg-background text-gray-400'}`}>
                          <span className={`w-2 h-2 rounded-none border border-border ${order.status === 'Perlu Dikirim' ? 'bg-white' : order.status === 'Selesai' ? 'bg-primary' : order.status === 'Dibatalkan' ? 'bg-black' : 'bg-gray-500'}`}></span>
                          {order.status}
                        </div>
                      </div>
                      <div className="p-6 flex justify-between items-center">
                        <div className="flex flex-col gap-1">
                          <span className="font-bold text-gray-500 uppercase tracking-widest text-[10px]">Draf Produk</span>
                          <span className="font-bold text-sm max-w-md line-clamp-1 text-foreground">{order.item}</span>
                        </div>
                        <div className="flex flex-col gap-1 items-end">
                          <span className="font-bold text-gray-500 uppercase tracking-widest text-[10px]">Total Perkiraan</span>
                          <span className="font-black text-xl text-primary tracking-tight">{order.total}</span>
                        </div>
                      </div>
                      <div className="p-4 border-t-[3px] border-border bg-background flex justify-end gap-4">
                        {order.status === 'Perlu Dikirim' && (
                          <>
                            <Button onClick={() => alert("Membuka obrolan dengan pembeli...")} variant="outline" className="cursor-pointer border-[3px] border-border h-10 text-[10px] bg-secondary-background text-foreground font-black uppercase tracking-widest hover:bg-primary hover:text-primary-foreground hover:-translate-y-0.5 transition-all duration-300 rounded-none">Hubungi Pembeli</Button>
                            <Button onClick={() => processOrder(order.id, 'Telah Dikirim')} className="cursor-pointer border-[3px] border-border h-10 text-[10px] bg-primary text-primary-foreground font-black uppercase tracking-widest hover:-translate-y-0.5 neobrutalism-shadow-sm hover:neobrutalism-shadow transition-all duration-300 group rounded-none">
                              <Package size={14} className="mr-2 group-hover:animate-wiggle" strokeWidth={2.5} />
                              Proses Formulir
                            </Button>
                          </>
                        )}
                        {order.status === 'Selesai' && (
                          <Button onClick={() => alert("Menampilkan penilaian dari pembeli...")} variant="outline" className="cursor-pointer border-[3px] border-border h-10 text-[10px] bg-secondary-background text-foreground font-black uppercase tracking-widest hover:bg-primary hover:text-primary-foreground hover:-translate-y-0.5 transition-all duration-300 rounded-none">
                            <CheckCircle size={14} className="mr-2 text-primary" strokeWidth={2.5} />
                            Lihat Penilaian
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ═══════════ PENGEMBALIAN ═══════════ */}
            {activeMenu === "Pengembalian" && (
              <div className="flex flex-col gap-6 animate-fade-in">
                <div className="flex flex-col gap-5 stagger-children">
                  {returns.length === 0 ? (
                    <div className="p-12 text-center text-gray-500 font-bold uppercase tracking-widest text-xs border-[3px] border-border rounded-none bg-background">
                      <RefreshCcw size={32} className="mx-auto mb-3 opacity-30 text-primary" />
                      Tidak ada pengembalian dana/barang
                    </div>
                  ) : returns.map((ret) => (
                    <div key={ret.id} className="animate-slide-up border-[3px] border-border rounded-none bg-secondary-background flex flex-col neobrutalism-shadow-sm hover:neobrutalism-shadow transition-all duration-300 overflow-hidden">
                      <div className="p-4 border-b-[3px] border-border flex justify-between items-center bg-background">
                        <div className="flex gap-4 items-center">
                          <span className="font-black text-sm text-primary">{ret.buyer}</span>
                          <span className="text-[10px] font-bold text-primary bg-background px-2 py-0.5 border-[2px] border-border rounded-none">{ret.id}</span>
                        </div>
                        <div className="px-3 py-1.5 border-[3px] border-border font-black text-[10px] uppercase tracking-widest bg-primary text-primary-foreground rounded-none flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-none bg-white animate-pulse border border-black"></span>
                          {ret.status}
                        </div>
                      </div>
                      <div className="p-6 flex justify-between items-start">
                        <div className="flex flex-col gap-5">
                          <div>
                            <span className="font-bold text-gray-500 uppercase tracking-widest text-[10px]">Produk Bermasalah</span>
                            <div className="font-bold text-sm mt-1 text-foreground">{ret.item}</div>
                          </div>
                          <div>
                            <span className="font-bold text-gray-500 uppercase tracking-widest text-[10px]">Alasan Pembeli</span>
                            <div className="font-medium text-sm p-5 border-[3px] border-border bg-background mt-2 rounded-none relative neobrutalism-shadow-sm">
                              <span className="absolute -top-3 left-3 text-3xl text-primary font-black leading-none bg-background px-1 border-2 border-border">!</span>
                              <span className="relative z-10 italic text-gray-300">{ret.reason}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 border-t-[3px] border-border flex justify-end gap-4 bg-background">
                        <Button onClick={() => resolveReturn(ret.id, 'Tolak')} variant="outline" className="cursor-pointer border-[3px] border-border h-10 text-[10px] text-foreground bg-secondary-background font-black uppercase tracking-widest transition-all duration-300 hover:bg-red-900 hover:text-white hover:-translate-y-0.5 group rounded-none">
                          <XCircle size={14} className="mr-2 group-hover:rotate-90 transition-transform duration-300" strokeWidth={2.5}/> Tolak
                        </Button>
                        <Button onClick={() => resolveReturn(ret.id, 'Terima')} className="cursor-pointer border-[3px] border-border h-10 text-[10px] bg-primary text-primary-foreground font-black uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 neobrutalism-shadow-sm group rounded-none hover:bg-white hover:text-primary">
                          <CheckCircle size={14} className="mr-2 group-hover:scale-125 transition-transform duration-300" strokeWidth={2.5}/> Terima Pengembalian
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ═══════════ TAMBAH PRODUK ═══════════ */}
            {activeMenu === "Tambah Produk" && (
              <div className="flex flex-col gap-8 max-w-3xl animate-fade-in">
                {/* Nama Produk */}
                <div className="flex flex-col gap-2 group/field">
                  <label className="font-bold uppercase tracking-widest text-[10px] text-gray-500 group-focus-within/field:text-primary transition-colors duration-300">Nama Produk <span className="text-primary">*</span></label>
                  <input type="text" value={newProductName} onChange={(e) => setNewProductName(e.target.value)} placeholder="Contoh: Kemeja Flannel Pria" className="h-12 px-4 border-[3px] border-border rounded-none font-bold text-sm bg-background text-foreground focus:bg-secondary-background focus:neobrutalism-shadow-sm focus:border-l-primary focus:border-l-[6px] outline-none transition-all duration-300 placeholder:text-gray-600" />
                </div>
                
                {/* Deskripsi */}
                <div className="flex flex-col gap-2 group/field">
                  <label className="font-bold uppercase tracking-widest text-[10px] text-gray-500 group-focus-within/field:text-primary transition-colors duration-300">Deskripsi Produk <span className="text-primary">*</span></label>
                  <textarea rows={5} value={newProductDesc} onChange={(e) => setNewProductDesc(e.target.value)} placeholder="Jelaskan detail produk Anda..." className="p-4 border-[3px] border-border rounded-none font-medium text-sm bg-background text-foreground focus:bg-secondary-background focus:neobrutalism-shadow-sm focus:border-l-primary focus:border-l-[6px] outline-none transition-all duration-300 resize-none placeholder:text-gray-600"></textarea>
                </div>

                {/* Harga & Stok */}
                <div className="grid grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2 group/field">
                    <label className="font-bold uppercase tracking-widest text-[10px] text-gray-500 group-focus-within/field:text-primary transition-colors duration-300">Harga (Rp) <span className="text-primary">*</span></label>
                    <input type="number" value={newProductPrice} onChange={(e) => setNewProductPrice(e.target.value)} placeholder="0" className="h-12 px-4 border-[3px] border-border rounded-none font-black text-lg text-primary bg-background focus:bg-secondary-background focus:neobrutalism-shadow-sm focus:border-l-primary focus:border-l-[6px] outline-none transition-all duration-300 placeholder:text-gray-600" />
                  </div>
                  <div className="flex flex-col gap-2 group/field">
                    <label className="font-bold uppercase tracking-widest text-[10px] text-gray-500 group-focus-within/field:text-primary transition-colors duration-300">Stok <span className="text-primary">*</span></label>
                    <input type="number" value={newProductStock} onChange={(e) => setNewProductStock(e.target.value)} placeholder="0" className="h-12 px-4 border-[3px] border-border rounded-none font-black text-lg text-foreground bg-background focus:bg-secondary-background focus:neobrutalism-shadow-sm focus:border-l-primary focus:border-l-[6px] outline-none transition-all duration-300 placeholder:text-gray-600" />
                  </div>
                </div>

                {/* Upload Area */}
                <div className="flex flex-col gap-2">
                  <label className="font-bold uppercase tracking-widest text-[10px] text-gray-500">Foto Produk <span className="text-primary">*</span></label>
                  <div className="border-[3px] border-dashed border-border bg-background h-52 rounded-none flex flex-col items-center justify-center cursor-pointer hover:bg-secondary-background hover:border-border transition-all duration-300 group relative overflow-hidden japanese-grid">
                    <div className="relative z-10 flex flex-col items-center p-6 bg-background border-[3px] border-border neobrutalism-shadow-sm group-hover:bg-secondary-background">
                      <div className="w-14 h-14 rounded-none bg-secondary-background border-[3px] border-border flex items-center justify-center mb-4 group-hover:bg-primary group-hover:border-border transition-all duration-300 group-hover:neobrutalism-shadow-sm">
                        <Upload size={22} strokeWidth={2.5} className="text-gray-400 group-hover:text-primary-foreground transition-all duration-300" />
                      </div>
                      <span className="font-black text-sm uppercase tracking-wide text-foreground group-hover:text-primary transition-colors duration-300">Klik atau Seret Gambar</span>
                      <span className="font-medium text-[10px] text-gray-500 mt-2">Maks 5 Foto (JPG/PNG, max 2MB)</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="border-t-[3px] border-border pt-8 flex justify-end gap-4">
                  <Button variant="outline" onClick={() => alert("Disimpan ke draf!")} className="cursor-pointer h-12 px-8 border-[3px] border-border rounded-none text-xs font-black uppercase tracking-widest bg-secondary-background text-foreground hover:bg-background hover:text-primary hover:-translate-y-0.5 transition-all duration-300 neobrutalism-shadow-sm">Simpan ke Arsip</Button>
                  <Button onClick={handleAddProduct} className="cursor-pointer h-12 px-8 border-[3px] border-border rounded-none bg-primary text-primary-foreground text-xs font-black uppercase tracking-widest hover:-translate-y-1 neobrutalism-shadow-sm hover:neobrutalism-shadow transition-all duration-300">Simpan & Publikasikan</Button>
                </div>
              </div>
            )}

            {/* ═══════════ PENGHASILAN ═══════════ */}
            {activeMenu === "Penghasilan" && (
              <div className="flex flex-col gap-8 animate-fade-in">
                {/* Balance Cards */}
                <div className="grid grid-cols-2 gap-6">
                  {/* Available Balance */}
                  <div className="animate-bounce-in border-[3px] border-border bg-primary p-8 rounded-none neobrutalism-shadow relative overflow-hidden flex flex-col justify-between japanese-grid">
                    <div className="absolute right-0 bottom-0 text-background opacity-20 transform translate-x-4 translate-y-4">
                      <Wallet size={140} strokeWidth={2.5} />
                    </div>
                    <span className="font-black uppercase tracking-widest text-[10px] text-foreground border-[3px] border-border px-3 py-1.5 bg-background w-fit rounded-none relative z-10">Saldo Tersedia (残高)</span>
                    <div className="text-5xl font-black mt-6 tracking-tighter relative z-10 text-primary-foreground drop-shadow-sm">Rp {balance.toLocaleString('id-ID')}</div>
                    <Button onClick={handleWithdraw} className="cursor-pointer mt-8 border-[3px] border-border bg-background text-foreground hover:bg-secondary-background hover:text-primary font-black uppercase tracking-widest h-12 text-xs relative z-10 rounded-none neobrutalism-shadow-sm hover:-translate-y-0.5 transition-all duration-300 w-fit px-8">
                      <ArrowUpRight size={16} className="mr-2" strokeWidth={3} />
                      Tarik Dana
                    </Button>
                  </div>

                  {/* Pending Balance */}
                  <div className="animate-bounce-in border-[3px] border-border bg-secondary-background p-8 rounded-none neobrutalism-shadow relative overflow-hidden flex flex-col justify-between japanese-grid">
                    <div className="absolute right-0 bottom-0 text-primary opacity-10 transform translate-x-4 translate-y-4">
                      <TrendingUp size={140} strokeWidth={2.5} />
                    </div>
                    <span className="font-black uppercase tracking-widest text-[10px] text-foreground border-[3px] border-border px-3 py-1.5 bg-background w-fit rounded-none relative z-10">Dana Tertunda (保留中)</span>
                    <div className="text-4xl font-black mt-6 tracking-tighter relative z-10 text-foreground drop-shadow-sm">Rp {pendingBalance.toLocaleString('id-ID')}</div>
                    <p className="font-bold text-[10px] mt-4 max-w-xs text-gray-400 relative z-10 leading-relaxed uppercase tracking-wider">Dana cair otomatis ke saldo Anda setelah pesanan selesai.</p>
                  </div>
                </div>

                {/* Withdrawal History */}
                <div className="mt-4 animate-slide-up">
                  <h3 className="font-black text-xl uppercase tracking-tighter mb-4 flex items-center gap-2 border-b-[3px] border-border pb-3 text-foreground">
                    <div className="w-8 h-8 rounded-none bg-primary flex items-center justify-center border-[3px] border-border neobrutalism-shadow-sm">
                      <ArrowUpRight size={16} strokeWidth={3} className="text-primary-foreground" />
                    </div>
                    Riwayat Penarikan
                  </h3>
                  <div className="border-[3px] border-border rounded-none bg-secondary-background overflow-hidden neobrutalism-shadow-sm">
                    <div className="bg-background flex p-4 font-black uppercase tracking-widest text-[10px] border-b-[3px] border-border text-gray-400">
                      <div className="w-1/3">Tanggal</div>
                      <div className="w-1/3 text-center">Nominal</div>
                      <div className="w-1/3 text-right">Status</div>
                    </div>
                    {withdrawHistory.length === 0 ? (
                      <div className="p-10 text-center text-gray-500 font-bold uppercase tracking-widest text-xs bg-secondary-background">
                        <Wallet size={28} className="mx-auto mb-3 opacity-30 text-primary" />
                        Belum ada penarikan
                      </div>
                    ) : withdrawHistory.map((item, i) => (
                      <div key={item.id} className={`flex p-4 items-center border-b-[3px] border-border last:border-0 transition-colors duration-200 hover:bg-background ${i % 2 === 0 ? 'bg-secondary-background' : 'bg-background'}`}>
                        <div className="w-1/3 text-gray-400 text-xs font-bold">{item.date}</div>
                        <div className="w-1/3 text-center text-sm font-black text-primary">{item.amount}</div>
                        <div className="w-1/3 flex justify-end">
                          <span className="flex items-center gap-1.5 text-primary-foreground font-black uppercase text-[10px] tracking-widest bg-primary border-[2px] border-border px-2.5 py-1 rounded-none neobrutalism-shadow-sm">
                            <span className="w-2 h-2 rounded-none bg-white border border-border"></span>
                            {item.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ═══════════ STATISTIK ═══════════ */}
            {activeMenu === "Statistik" && (
              <div className="flex flex-col gap-8 animate-fade-in">
                <div className="flex justify-between items-center border-b-[3px] border-border pb-4">
                  <h3 className="font-black text-2xl uppercase tracking-tighter flex items-center gap-3 text-foreground">
                    <div className="w-8 h-8 rounded-none bg-primary flex items-center justify-center border-[3px] border-border neobrutalism-shadow-sm">
                      <BarChart3 size={16} strokeWidth={3} className="text-primary-foreground" />
                    </div>
                    Performa Toko (統計)
                  </h3>
                  <Button variant="outline" className="cursor-pointer border-[3px] border-border rounded-none font-black uppercase tracking-widest text-[10px] bg-secondary-background text-foreground h-10 hover:bg-primary hover:text-primary-foreground hover:-translate-y-0.5 transition-all duration-300 neobrutalism-shadow-sm">Bulan Ini <ChevronDown size={14} className="ml-2"/></Button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-6 stagger-children">
                  <div className="animate-slide-up border-[3px] border-border bg-secondary-background p-6 rounded-none neobrutalism-shadow-sm flex flex-col justify-center items-center text-center hover:neobrutalism-shadow transition-all duration-300 border-t-[6px] border-t-primary relative overflow-hidden">
                    <span className="font-bold text-gray-400 uppercase tracking-widest text-[10px] mb-3">Total Pesanan Baru</span>
                    <span className="font-black text-5xl text-primary tracking-tighter">124</span>
                    <span className="font-bold text-primary-foreground text-[10px] mt-3 uppercase tracking-wide flex items-center gap-1 bg-primary px-2 py-1 rounded-none border-[2px] border-border neobrutalism-shadow-sm">
                      <TrendingUp size={12} strokeWidth={3} /> 12%↑
                    </span>
                  </div>
                  <div className="animate-slide-up border-[3px] border-border bg-secondary-background p-6 rounded-none neobrutalism-shadow-sm flex flex-col justify-center items-center text-center hover:neobrutalism-shadow transition-all duration-300 border-t-[6px] border-t-foreground relative overflow-hidden">
                    <span className="font-bold text-gray-400 uppercase tracking-widest text-[10px] mb-3">Pengunjung Toko</span>
                    <span className="font-black text-5xl tracking-tighter text-foreground">4.5K</span>
                    <span className="font-bold text-background text-[10px] mt-3 uppercase tracking-wide flex items-center gap-1 bg-foreground px-2 py-1 rounded-none border-[2px] border-border neobrutalism-shadow-sm">
                      <TrendingUp size={12} strokeWidth={3} /> 5%↑
                    </span>
                  </div>
                  <div className="animate-slide-up border-[3px] border-border bg-secondary-background p-6 rounded-none neobrutalism-shadow-sm flex flex-col justify-center items-center text-center hover:neobrutalism-shadow transition-all duration-300 border-t-[6px] border-t-gray-500 relative overflow-hidden">
                    <span className="font-bold text-gray-400 uppercase tracking-widest text-[10px] mb-3">Tingkat Konversi</span>
                    <span className="font-black text-5xl text-gray-300 tracking-tighter">2.7<span className="text-2xl">%</span></span>
                    <span className="font-bold text-foreground text-[10px] mt-3 uppercase tracking-wide flex items-center gap-1 bg-gray-600 px-2 py-1 rounded-none border-[2px] border-border neobrutalism-shadow-sm">
                      ↓ 0.5%
                    </span>
                  </div>
                </div>

                {/* Chart Placeholder */}
                <div className="border-[3px] border-border bg-secondary-background rounded-none h-80 flex flex-col items-center justify-center p-8 mt-4 neobrutalism-shadow-sm relative overflow-hidden japanese-grid">
                   <div className="relative z-10 flex flex-col items-center bg-background p-8 border-[3px] border-border neobrutalism-shadow">
                     <div className="w-20 h-20 rounded-none bg-primary border-[3px] border-border flex items-center justify-center mb-4 animate-float neobrutalism-shadow-sm">
                       <BarChart3 size={36} className="text-primary-foreground" strokeWidth={2.5}/>
                     </div>
                     <h4 className="font-black text-lg uppercase tracking-widest text-foreground bg-secondary-background px-4 py-1 border-[3px] border-border neobrutalism-shadow-sm">Grafik Penjualan</h4>
                     <p className="font-bold text-xs text-gray-500 mt-3 text-center max-w-sm uppercase tracking-widest">Integrasi grafik segera disiapkan.</p>
                   </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
}
