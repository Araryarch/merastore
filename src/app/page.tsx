"use client";

import { useState } from "react";
import { Search, Store, MapPin, Star, Tag, Gift, Smartphone, Laptop, Shirt, Watch, BookOpen, Backpack, Package, ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/store/useStore";

const categories = [
  { name: "Pakaian", icon: Shirt },
  { name: "Aksesoris", icon: Watch },
  { name: "Alat Tulis", icon: BookOpen },
  { name: "Tas", icon: Backpack },
  { name: "Merchandise", icon: Gift },
  { name: "Elektronik", icon: Laptop },
  { name: "Gadget", icon: Smartphone },
  { name: "Lainnya", icon: Package },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [displayLimit, setDisplayLimit] = useState(8);
  
  const { products } = useStore();
  
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || (p.seller && p.seller.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const displayedProducts = filteredProducts.slice(0, displayLimit);

  return (
    <div className="min-h-screen flex flex-col w-full bg-background font-sans text-sm selection:bg-foreground selection:text-background">
      
      {/* Decorative vertical Kanji */}
      <div className="writing-vertical text-[10rem] font-black text-foreground opacity-[0.02] fixed right-0 top-0 pointer-events-none z-0 tracking-widest">
        ストリート
      </div>

      <main className="flex flex-col relative z-10 w-full">
        
        {/* Editorial Hero Section */}
        <section className="w-full px-4 md:px-8 py-8 lg:py-12 animate-fade-in">
          <div className="container mx-auto max-w-7xl">
            <div className="relative w-full h-[60vh] md:h-[75vh] rounded-none border-[3px] border-border neobrutalism-shadow overflow-hidden group bg-secondary-background">
              <img 
                src="https://placehold.co/1600x900/111/444?text=Editorial+Streetwear" 
                alt="Hero Fashion" 
                className="w-full h-full object-cover transition-transform duration-[2s] ease-out grayscale-[20%]"
              />
              {/* Elegant Gradient Overlay with Brutalist Touch */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
                <div className="overflow-hidden mb-4">
                  <div className="animate-slide-up flex items-center gap-3">
                    <span className="px-3 py-1 bg-primary text-black border-2 border-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-none neobrutalism-shadow-sm">New Arrival</span>
                    <span className="bg-black text-white px-3 py-1 border-2 border-border text-[10px] font-black uppercase tracking-[0.2em] rounded-none neobrutalism-shadow-sm">Koleksi Mahasiswa</span>
                  </div>
                </div>
                <div className="overflow-hidden mb-8">
                  <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter leading-[0.9] animate-slide-up" style={{ animationDelay: '100ms' }}>
                    Elevate<br/>
                    <span className="text-transparent text-stroke opacity-100" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.9)' }}>Your Style</span>
                  </h1>
                </div>
                <div className="overflow-hidden">
                  <a href="#shop" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black border-[3px] border-border font-black text-xs uppercase tracking-[0.2em] rounded-none hover:bg-primary hover:text-black neobrutalism-shadow transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none animate-slide-up" style={{ animationDelay: '200ms' }}>
                    Shop Collection <ArrowRight size={14} strokeWidth={3} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Minimalist Search & Categories */}
        <section id="shop" className="w-full px-4 md:px-8 py-8 sticky top-[72px] z-40 bg-background border-b-[3px] border-border">
          <div className="container mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Elegant Search Input */}
            <div className="relative w-full md:w-96 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground group-focus-within:text-primary transition-colors" size={18} strokeWidth={3} />
              <input 
                type="text" 
                placeholder="Search pieces, creators..." 
                className="w-full bg-secondary-background border-[3px] border-border rounded-none py-3 pl-12 pr-6 text-sm font-bold text-foreground focus:outline-none focus:border-primary focus:bg-background transition-all neobrutalism-shadow-sm focus:shadow-none focus:translate-x-0.5 focus:translate-y-0.5"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Scrolling Categories */}
            <div className="w-full md:w-auto overflow-x-auto no-scrollbar pb-2 md:pb-0">
              <div className="flex gap-3 min-w-max">
                <button 
                  onClick={() => setSelectedCategory(null)}
                  className={`px-6 py-2.5 rounded-none text-xs font-black uppercase tracking-widest transition-all border-[3px] ${
                    selectedCategory === null 
                      ? "bg-foreground text-background border-foreground neobrutalism-shadow-sm translate-x-[-2px] translate-y-[-2px]" 
                      : "bg-background text-foreground border-border hover:border-foreground hover:bg-secondary-background"
                  }`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button 
                    key={cat.name}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`px-6 py-2.5 rounded-none text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all border-[3px] ${
                      selectedCategory === cat.name 
                        ? "bg-foreground text-background border-foreground neobrutalism-shadow-sm translate-x-[-2px] translate-y-[-2px]" 
                        : "bg-background text-foreground border-border hover:border-foreground hover:bg-secondary-background"
                    }`}
                  >
                    <cat.icon size={14} strokeWidth={2.5} />
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Product Grid */}
        <section className="w-full px-4 md:px-8 py-16">
          <div className="container mx-auto max-w-7xl">
            
            <div className="flex justify-between items-end mb-12">
              <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tighter">
                {selectedCategory ? selectedCategory : 'Curated Selection'}
              </h2>
              <span className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em]">{filteredProducts.length} Items</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
              {displayedProducts.length === 0 ? (
                <div className="col-span-full py-32 flex flex-col items-center justify-center text-center opacity-50">
                  <Package size={48} strokeWidth={1} className="mb-6 text-gray-400" />
                  <p className="text-xl font-medium tracking-tight">No pieces found.</p>
                  <p className="text-sm mt-2 text-gray-500">Try adjusting your filters.</p>
                </div>
              ) : displayedProducts.map((p, index) => (
                <a 
                  href={`/product/${p.id}`} 
                  key={p.id} 
                  className="group flex flex-col animate-slide-up hover:-translate-y-2 hover:-translate-x-2 transition-transform duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Aspect 3:4 for Fashion/Editorial Look */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-secondary-background mb-4 rounded-none border-[3px] border-border neobrutalism-shadow group-hover:shadow-none transition-shadow">
                    <img 
                      src={p.image} 
                      alt={p.name} 
                      className="w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                    />
                    
                    {/* Floating Badges */}
                    {p.discount && (
                      <div className="absolute top-4 right-4 bg-primary text-black border-[3px] border-border text-[10px] font-black px-3 py-1.5 uppercase tracking-widest rounded-none neobrutalism-shadow-sm z-10">
                        {p.discount} OFF
                      </div>
                    )}
                    
                    {/* Quick View Button (Visible on Hover) */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
                      <span className="bg-white text-black border-[3px] border-border text-[10px] font-black uppercase tracking-widest px-6 py-2.5 rounded-none neobrutalism-shadow-sm">
                        View Details
                      </span>
                    </div>
                  </div>
                  
                  {/* Clean Typography */}
                  <div className="flex flex-col gap-1 px-1">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="text-base font-black uppercase leading-snug line-clamp-2 text-foreground group-hover:text-primary transition-colors">
                        {p.name}
                      </h3>
                      <span className="text-base font-black text-foreground whitespace-nowrap">
                        {p.price}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[11px] font-black text-gray-500 uppercase tracking-widest bg-secondary-background px-2 py-0.5 border-2 border-border">
                        {p.seller}
                      </span>
                      <div className="flex items-center gap-1 text-[11px] font-black text-gray-400">
                        <Star size={12} className="fill-gray-400" />
                        <span>4.9</span>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Load More */}
            {displayLimit < filteredProducts.length && (
              <div className="flex justify-center mt-20">
                <button 
                  onClick={() => setDisplayLimit(prev => prev + 4)} 
                  className="px-10 py-5 border-[3px] border-border bg-white text-black neobrutalism-shadow rounded-none text-xs font-black uppercase tracking-[0.2em] hover:bg-primary hover:text-black hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-300"
                >
                  Load More Pieces
                </button>
              </div>
            )}
            
          </div>
        </section>

      </main>
    </div>
  );
}
