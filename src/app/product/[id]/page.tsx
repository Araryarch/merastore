"use client";

import { useState, use } from "react";
import { Button } from "@/components/ui/button";
import { Store, MessageCircle, Star, MapPin, ChevronRight, Package, Tag, Shield, Truck, Clock, Heart, Share2, Minus, Plus } from "lucide-react";
import { useStore } from "@/store/useStore";
import Link from "next/link";

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { products } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("L");
  const [activeThumb, setActiveThumb] = useState(0);

  // Find product from store or use fallback
  const foundProduct = products.find(p => p.id === id);
  const p = foundProduct ? {
    ...foundProduct,
    description: "Jaket eksklusif untuk mahasiswa dengan bahan taslan waterproof yang nyaman dan awet. Dilengkapi dengan furing dalam yang lembut serta bordir logo himpunan kualitas premium yang detail. Sangat cocok dipakai untuk acara himpunan maupun kegiatan sehari-hari.\n\nMaterial: Taslan Waterproof\nUkuran: M, L, XL, XXL",
    rating: "4.9",
    ratingCount: 450,
  } : { 
    id, 
    name: "Jaket Himpunan Premium Waterproof - Bahan Taslan High Quality", 
    price: "Rp 185.000", 
    description: "Jaket eksklusif untuk mahasiswa dengan bahan taslan waterproof yang nyaman dan awet. Dilengkapi dengan furing dalam yang lembut serta bordir logo himpunan kualitas premium yang detail. Sangat cocok dipakai untuk acara himpunan maupun kegiatan sehari-hari.\n\nMaterial: Taslan Waterproof\nUkuran: M, L, XL, XXL",
    image: "https://placehold.co/800x800/4F46E5/FFF?text=Jaket+Himpunan",
    seller: "HMTCA ITS",
    stock: 24,
    rating: "4.9",
    ratingCount: 450,
    sold: "1.2rb",
    location: "Surabaya",
    category: "Pakaian",
    discount: "50%",
    status: "Aktif" as const,
  };

  const sizes = ["M", "L", "XL", "XXL"];
  const thumbs = [p.image, p.image, p.image];

  return (
    <div className="min-h-screen flex flex-col w-full bg-background font-sans text-sm selection:bg-primary selection:text-black">
      {/* Header */}
      

      {/* Main Content */}
      <main className="container mx-auto max-w-6xl px-4 py-8 flex-grow relative overflow-hidden">
        <span className="writing-vertical text-6xl font-black text-stroke opacity-20 absolute top-10 right-4 pointer-events-none tracking-widest text-transparent z-0">
          商品詳細
        </span>

        {/* Breadcrumb */}
        <nav className="text-xs font-bold uppercase mb-8 flex items-center gap-2 flex-wrap animate-fade-in relative z-10 text-gray-300">
          <a href="/" className="text-primary hover:underline px-2 py-1 rounded-sm hover:bg-primary/20 transition-all">MeraStore</a>
          <ChevronRight size={12} className="text-primary" />
          <a href="#" className="text-primary hover:underline px-2 py-1 rounded-sm hover:bg-primary/20 transition-all">{foundProduct?.category || "Pakaian"}</a>
          <ChevronRight size={12} className="text-primary" />
          <span className="bg-secondary-background border-2 border-border px-3 py-1 truncate max-w-[240px] text-foreground">{p.name}</span>
        </nav>

        {/* Product Container */}
        <div className="flex flex-col md:flex-row gap-10 lg:gap-20 relative animate-slide-up z-10">

          {/* Left: Images */}
          <div className="w-full md:w-[450px] shrink-0 flex flex-col gap-6 relative z-10">
            {/* Bestseller Badge */}
            <div className="absolute -top-4 -left-4 bg-primary text-black border-[3px] border-border font-black uppercase px-6 py-2 text-xs tracking-widest -rotate-3 neobrutalism-shadow-sm animate-bounce-in flex items-center gap-2 z-20">
              <Tag size={16} strokeWidth={3} /> Produk Laris <span className="text-[10px] opacity-80">(ベストセラー)</span>
            </div>
            <div className="aspect-[4/5] border-[3px] border-border rounded-none overflow-hidden neobrutalism-shadow bg-secondary-background relative group">
              <img src={thumbs[activeThumb]} alt={p.name} className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" />
              {/* Overlay actions */}
              <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="w-10 h-10 bg-black text-foreground border-2 border-border rounded-sm flex items-center justify-center hover:bg-primary hover:text-black transition-colors neobrutalism-shadow-sm cursor-pointer">
                  <Heart size={18} />
                </button>
                <button className="w-10 h-10 bg-black text-foreground border-2 border-border rounded-sm flex items-center justify-center hover:bg-primary hover:text-black transition-colors neobrutalism-shadow-sm cursor-pointer">
                  <Share2 size={18} />
                </button>
              </div>
              {p.discount && (
                <div className="absolute top-3 left-3 bg-primary text-black border-2 border-black font-black text-xs px-3 py-1.5 uppercase tracking-wider">
                  -{p.discount}
                </div>
              )}
            </div>
            <div className="flex gap-3">
              {thumbs.map((thumb, i) => (
                <button
                  key={i}
                  onClick={() => setActiveThumb(i)}
                  className={`w-20 h-20 border-2 rounded-sm overflow-hidden cursor-pointer transition-all duration-300 ${
                    activeThumb === i
                      ? "border-border neobrutalism-shadow-sm -translate-y-1 ring-2 ring-primary/50"
                      : "border-gray-700 opacity-60 hover:opacity-100 hover:border-border/50 hover:-translate-y-0.5"
                  }`}
                >
                  <img src={thumb} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover opacity-80 hover:opacity-100" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex-grow flex flex-col relative z-10 py-4">
            <div className="text-gray-500 font-bold tracking-widest text-[10px] mb-4 uppercase">PRODUCT_ID // {p.id.substring(0,8)}</div>
            <h1 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-8 text-foreground">
              {p.name}
            </h1>
            
            {/* Rating & Sold */}
            <div className="flex items-center gap-4 text-sm mb-6 font-bold flex-wrap">
              <div className="flex items-center gap-1.5 bg-secondary-background text-primary px-3 py-1.5 border-2 border-border rounded-sm">
                <Star size={14} fill="currentColor" strokeWidth={0} />
                <span className="font-black">{p.rating}</span>
              </div>
              <div className="w-[2px] h-5 bg-gray-700"></div>
              <div className="flex items-center gap-2 uppercase text-xs tracking-wider">
                <span className="text-lg font-black text-primary">{p.ratingCount || 450}</span>
                <span className="text-gray-400">Penilaian <span className="text-[10px]">(評価)</span></span>
              </div>
              <div className="w-[2px] h-5 bg-gray-700"></div>
              <div className="flex items-center gap-2 uppercase text-xs tracking-wider">
                <span className="text-lg font-black text-primary">{typeof p.sold === 'string' ? p.sold : p.sold}</span>
                <span className="text-gray-400">Terjual <span className="text-[10px]">(販売済)</span></span>
              </div>
            </div>

            {/* Price Box */}
            <div className="bg-white border-[3px] border-border px-8 py-6 mb-10 rounded-none relative overflow-hidden neobrutalism-shadow-sm">
              <div className="absolute right-4 bottom-[-10px] text-border opacity-[0.05] font-black text-8xl leading-none select-none">
                価格
              </div>
              <div className="relative z-10 flex items-baseline gap-4">
                <span className="text-5xl font-black tracking-tighter text-black">{p.price}</span>
                {p.discount && (
                  <span className="text-lg text-gray-500 line-through font-bold">Rp 370.000</span>
                )}
              </div>
              {p.discount && (
                <span className="relative z-10 inline-block mt-3 text-[10px] font-black uppercase tracking-widest bg-primary text-black px-3 py-1 border-[3px] border-border neobrutalism-shadow-sm">
                  Hemat {p.discount} (割引)
                </span>
              )}
            </div>

            {/* Trust Badges */}
            <div className="flex gap-3 mb-8 flex-wrap">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-foreground bg-black border-2 border-border px-3 py-1.5 rounded-sm neobrutalism-shadow-sm">
                <Shield size={12} className="text-primary" /> Garansi Asli
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-foreground bg-black border-2 border-border px-3 py-1.5 rounded-sm neobrutalism-shadow-sm">
                <Truck size={12} className="text-primary" /> Gratis Ongkir
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-foreground bg-black border-2 border-border px-3 py-1.5 rounded-sm neobrutalism-shadow-sm">
                <Clock size={12} className="text-primary" /> COD Tersedia
              </div>
            </div>

            {/* Options */}
            <div className="flex flex-col gap-6 mb-10 font-bold">
              {/* Shipping */}
              <div className="flex items-start">
                <span className="w-28 text-primary uppercase text-xs tracking-wider mt-1.5">Pengiriman <span className="block text-[10px] opacity-70">(配送)</span></span>
                <div className="text-sm flex flex-col gap-2">
                  <span className="flex items-center gap-2 bg-secondary-background border-2 border-border px-3 py-1.5 w-fit rounded-sm text-foreground">
                    <MapPin size={14} className="text-primary" /> Kirim ke Alamat
                  </span>
                  <span className="text-gray-400 text-xs">Dikirim dari <strong className="text-primary">{p.location}</strong></span>
                </div>
              </div>

              {/* Size */}
              <div className="flex items-center">
                <span className="w-28 text-primary uppercase text-xs tracking-wider">Ukuran <span className="block text-[10px] opacity-70">(サイズ)</span></span>
                <div className="flex gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`border-2 px-5 py-2.5 font-black text-sm transition-all duration-200 cursor-pointer rounded-sm ${
                        selectedSize === size
                          ? "border-border text-black bg-primary neobrutalism-shadow-sm -translate-y-0.5"
                          : "border-gray-700 bg-secondary-background text-foreground hover:border-border hover:bg-secondary-background/80"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center">
                <span className="w-28 text-primary uppercase text-xs tracking-wider">Kuantitas <span className="block text-[10px] opacity-70">(数量)</span></span>
                <div className="flex items-center gap-4">
                  <div className="flex border-2 border-border bg-secondary-background rounded-sm overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-primary/20 active:bg-primary/40 transition-colors cursor-pointer"
                    >
                      <Minus size={14} strokeWidth={3} className="text-primary" />
                    </button>
                    <input
                      type="text"
                      value={quantity}
                      readOnly
                      className="w-14 h-10 border-l-2 border-r-2 border-border text-center font-black outline-none bg-black text-foreground"
                    />
                    <button
                      onClick={() => setQuantity(Math.min(p.stock, quantity + 1))}
                      className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-primary/20 active:bg-primary/40 transition-colors cursor-pointer"
                    >
                      <Plus size={14} strokeWidth={3} className="text-primary" />
                    </button>
                  </div>
                  <span className="text-xs text-gray-400">Tersisa <strong className="text-primary">{p.stock}</strong> buah</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-auto">
              <Button
                variant="outline"
                className="h-14 px-6 text-sm border-[3px] border-border bg-background text-foreground hover:bg-foreground hover:text-background transition-all duration-300 cursor-pointer uppercase tracking-wider neobrutalism-shadow-sm hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]"
                asChild
              >
                <Link href="/chat">
                  <MessageCircle size={18} className="mr-2" strokeWidth={2.5} />
                  Chat <span className="ml-1 text-[10px] font-normal opacity-50">(チャット)</span>
                </Link>
              </Button>
              <Button className="h-14 px-12 text-sm border-2 border-border bg-primary text-black uppercase tracking-widest font-black hover:bg-primary/90 transition-all duration-300 cursor-pointer flex-grow max-w-sm neobrutalism-shadow-sm hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]" asChild>
                <a href={`/checkout/${id}`}>Beli Sekarang <span className="ml-2 text-xs">(今すぐ購入)</span></a>
              </Button>
            </div>
          </div>
        </div>

        {/* Store Info */}
        <div className="mt-20 border-t-[3px] border-b-[3px] border-border py-12 flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden animate-slide-up z-10" style={{ animationDelay: '100ms' }}>
           {/* Background decoration */}
           <div className="absolute right-0 top-0 text-foreground opacity-[0.03] font-black text-9xl -mt-4 -mr-4 pointer-events-none">店</div>
           
           <div className="flex items-center gap-6 border-b-2 md:border-b-0 md:border-r-4 border-border pb-6 md:pb-0 md:pr-10 w-full md:w-auto relative z-10">
             <div className="w-20 h-20 bg-primary border-2 border-border flex items-center justify-center text-xl overflow-hidden font-black uppercase text-black rounded-sm neobrutalism-shadow-sm">
               {p.seller.substring(0,2)}
             </div>
             <div className="flex flex-col gap-2">
               <h3 className="font-black text-xl uppercase tracking-tight text-foreground">{p.seller}</h3>
               <div className="text-xs font-bold text-gray-500 flex items-center gap-1.5">
                 <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_5px_var(--color-primary)]"></span>
                 Aktif 5 menit yang lalu
               </div>
               <div className="flex gap-2 mt-1">
                 <Button variant="outline" size="sm" className="h-8 text-xs border-2 border-border bg-black text-primary cursor-pointer hover:bg-primary hover:text-black transition-all">
                   <MessageCircle size={13} className="mr-1" /> Chat
                 </Button>
                 <Button variant="outline" size="sm" className="h-10 px-4 text-xs font-black uppercase tracking-widest border-[3px] border-border bg-background text-foreground cursor-pointer hover:bg-foreground hover:text-background transition-all neobrutalism-shadow-sm hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 rounded-none">
                   <Store size={14} className="mr-2" /> Kunjungi
                 </Button>
               </div>
             </div>
           </div>
           
           <div className="flex-grow grid grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8 text-sm font-bold w-full relative z-10">
             {[
               { label: "Penilaian", value: "15rb", kanji: "評価" },
               { label: "Chat Dibalas", value: "98%", kanji: "返信率" },
               { label: "Bergabung", value: "2 Thn", kanji: "参加" },
               { label: "Produk", value: "125", kanji: "製品" },
               { label: "Waktu Balasan", value: "± 1 jam", kanji: "応答時間" },
               { label: "Pengikut", value: "5,4rb", kanji: "フォロワー" },
             ].map((stat) => (
               <div key={stat.label} className="flex justify-between items-center border-b-2 border-dashed border-gray-700 pb-2">
                 <span className="text-gray-400 text-xs uppercase tracking-wider flex flex-col">
                   {stat.label} <span className="text-[8px] text-primary">{stat.kanji}</span>
                 </span>
                 <span className="text-foreground font-black">{stat.value}</span>
               </div>
             ))}
           </div>
        </div>

        {/* Product Description */}
        <div className="mt-12 py-8 animate-slide-up relative z-10" style={{ animationDelay: '200ms' }}>
          
          <div className="font-black text-2xl uppercase tracking-tighter mb-8 flex items-center gap-4">
            Spesifikasi <span className="text-xs opacity-50 tracking-widest bg-secondary-background px-3 py-1 border-[3px] border-border">(仕様)</span>
          </div>
          <div className="flex flex-col gap-4 text-sm font-bold text-gray-300 px-2 lg:px-6 mb-12 max-w-2xl relative z-10">
            {[
              { label: "Kategori", value: `MeraStore > ${foundProduct?.category || "Pakaian"}`, isLink: true, kanji: "カテゴリ" },
              { label: "Stok", value: String(p.stock), kanji: "在庫" },
              { label: "Dikirim Dari", value: "Kota Surabaya, Jawa Timur", kanji: "発送元" },
            ].map((spec) => (
              <div key={spec.label} className="flex border-b-2 border-gray-800 pb-3 items-center">
                <span className="w-48 text-primary uppercase text-xs tracking-wider flex flex-col">
                  {spec.label} <span className="text-[10px] text-gray-500">{spec.kanji}</span>
                </span>
                {spec.isLink ? (
                  <a href="#" className="text-foreground hover:text-primary hover:underline flex items-center gap-1 transition-colors">{spec.value}</a>
                ) : (
                  <span className="text-foreground">{spec.value}</span>
                )}
              </div>
            ))}
          </div>

          <div className="font-black text-2xl uppercase tracking-tighter mb-8 mt-16 flex items-center gap-4">
            Deskripsi Produk <span className="text-xs opacity-50 tracking-widest bg-secondary-background px-3 py-1 border-[3px] border-border">(商品説明)</span>
          </div>
          <div className="px-2 lg:px-6 text-base font-medium text-gray-300 whitespace-pre-wrap leading-relaxed max-w-4xl relative z-10">
            {p.description}
          </div>
        </div>
      </main>

      {/* Footer */}
      
    </div>
  );
}
