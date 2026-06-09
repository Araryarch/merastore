"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import { Store, ChevronRight, User, Phone, Mail, MapPin, Hash, Package, Truck, HandCoins, CreditCard, MessageSquare, ShoppingBag, CheckCircle, Minus, Plus, AlertCircle, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/store/useStore";

export default function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { products, buyerProfile, updateBuyerProfile, createBuyerOrder } = useStore();

  const product = products.find(p => p.id === id);

  // Form state
  const [name, setName] = useState(buyerProfile.name);
  const [phone, setPhone] = useState(buyerProfile.phone);
  const [email, setEmail] = useState(buyerProfile.email);
  const [address, setAddress] = useState(buyerProfile.address);
  const [nrp, setNrp] = useState(buyerProfile.nrp);
  
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("L");
  const [deliveryMethod, setDeliveryMethod] = useState<"Ambil Sendiri" | "Dikirim Penjual">("Ambil Sendiri");
  const [paymentMethod, setPaymentMethod] = useState<"QRIS" | "COD">("QRIS");
  const [notes, setNotes] = useState("");
  
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="text-center animate-fade-in">
          <div className="w-20 h-20 mx-auto mb-4 bg-zinc-900 border-4 border-border flex items-center justify-center animate-float neobrutalism-shadow">
            <Package size={32} className="text-zinc-500" />
          </div>
          <p className="font-bold text-zinc-500 uppercase tracking-widest text-sm mb-4">Produk tidak ditemukan</p>
          <a href="/" className="text-primary font-bold hover:underline">← Kembali ke Beranda</a>
        </div>
      </div>
    );
  }

  // Parse price
  const priceNum = parseInt(product.price.replace(/[^\d]/g, ""));
  const totalPrice = priceNum * quantity;
  const formattedTotal = `Rp ${totalPrice.toLocaleString("id-ID")}`;

  const sizes = ["M", "L", "XL", "XXL"];

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Nama lengkap wajib diisi";
    if (!phone.trim()) newErrors.phone = "Nomor HP wajib diisi";
    if (!email.trim()) newErrors.email = "Email wajib diisi";
    if (deliveryMethod === "Dikirim Penjual" && !address.trim()) newErrors.address = "Alamat wajib diisi untuk pengiriman";
    if (!nrp.trim()) newErrors.nrp = "NRP wajib diisi";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    // Save profile
    updateBuyerProfile({ name, phone, email, address, nrp });

    // Create order
    const newOrderId = createBuyerOrder({
      buyer: name,
      status: paymentMethod === "COD" ? "Perlu Dikirim" : "Belum Dibayar",
      total: formattedTotal,
      item: `${product.name}${quantity > 1 ? ` (${quantity}x)` : ""}`,
      image: product.image,
      seller: product.seller,
      quantity,
      size,
      deliveryMethod,
      paymentMethod,
      address,
      phone,
      notes,
    });

    setOrderId(newOrderId);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Success state
  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col w-full bg-background font-sans text-sm text-foreground relative overflow-hidden">
        <span className="writing-vertical text-6xl font-black text-stroke opacity-10 absolute right-4 top-10 pointer-events-none">
          チェックアウト
        </span>
        
        {/* Header */}
        

        <main className="flex-grow flex items-center justify-center px-4 py-16 relative z-10">
          <div className="max-w-lg w-full text-center animate-bounce-in">
            <div className="w-24 h-24 mx-auto mb-6 bg-primary text-black border-4 border-border rounded-none flex items-center justify-center neobrutalism-shadow">
              <CheckCircle size={48} strokeWidth={2.5} />
            </div>
            <h1 className="text-3xl font-black uppercase tracking-tight mb-3 text-foreground">Pesanan Berhasil!</h1>
            <p className="text-zinc-400 font-medium mb-2">Formulir pesanan kamu telah dikirim ke penjual.</p>
            <div className="bg-background border-4 border-border neobrutalism-shadow px-6 py-4 rounded-none inline-block mb-8 mt-4">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest block mb-1">No. Pesanan</span>
              <span className="text-2xl font-black text-primary tracking-tight">{orderId}</span>
            </div>

            <div className="bg-zinc-950 border-4 border-border rounded-none p-6 mb-8 text-left neobrutalism-shadow">
              <div className="flex gap-4 items-center mb-4 border-b-4 border-border pb-4">
                <img src={product.image} alt={product.name} className="w-16 h-16 border-4 border-border rounded-none object-cover grayscale" />
                <div>
                  <h3 className="font-bold text-sm line-clamp-1 text-foreground">{product.name}</h3>
                  <p className="text-xs text-zinc-500 font-bold mt-1">{product.seller} · Ukuran {size} · x{quantity}</p>
                </div>
              </div>
              <div className="flex justify-between items-center text-sm font-bold">
                <span className="text-zinc-400">Total Pembayaran</span>
                <span className="text-xl font-black text-primary">{formattedTotal}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-bold text-zinc-500 mt-2">
                <span>Metode Bayar</span>
                <span className="text-foreground">{paymentMethod}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-bold text-zinc-500 mt-1">
                <span>Pengiriman</span>
                <span className="text-foreground">{deliveryMethod}</span>
              </div>
            </div>

            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => router.push("/dashboard/buyer")} className="h-14 px-6 border-4 border-border bg-transparent hover:bg-zinc-900 text-foreground uppercase tracking-widest text-xs font-black cursor-pointer rounded-none neobrutalism-shadow">
                <ClipboardList size={16} className="mr-2" /> Lihat Pesanan
              </Button>
              <Button onClick={() => router.push("/")} className="h-14 px-6 border-4 border-border bg-primary hover:bg-red-600 text-black uppercase tracking-widest text-xs font-black cursor-pointer rounded-none neobrutalism-shadow">
                <ShoppingBag size={16} className="mr-2" /> Lanjut Belanja
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col w-full bg-background font-sans text-sm text-foreground relative overflow-hidden">
      
      <span className="writing-vertical text-6xl font-black text-stroke opacity-10 absolute right-4 top-10 pointer-events-none">
        チェックアウト
      </span>

      {/* Header */}
      

      <main className="container mx-auto max-w-3xl px-4 py-8 flex-grow relative z-10">
        {/* Breadcrumb */}
        <nav className="text-xs font-bold uppercase mb-6 flex items-center gap-2 flex-wrap animate-fade-in bg-zinc-950 p-3 border-4 border-border inline-flex neobrutalism-shadow">
          <a href="/" className="text-primary hover:text-red-400">Beranda</a>
          <ChevronRight size={14} className="text-zinc-600" />
          <a href={`/product/${id}`} className="text-primary hover:text-red-400">Produk</a>
          <ChevronRight size={14} className="text-zinc-600" />
          <span className="text-foreground">Formulir</span>
        </nav>

        {/* Form Title */}
        <div className="bg-zinc-950 border-4 border-border neobrutalism-shadow rounded-none p-6 lg:p-8 mb-8 animate-slide-up relative overflow-hidden group">
          <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none"></div>
          <div className="relative z-10 flex gap-6 items-center">
            <img src={product.image} alt={product.name} className="w-24 h-24 border-4 border-border rounded-none object-cover shrink-0 grayscale group-hover:grayscale-0 transition-all" />
            <div className="flex-grow min-w-0">
              <h1 className="text-2xl lg:text-3xl font-black uppercase tracking-tight leading-none line-clamp-2 text-foreground mb-3">{product.name}</h1>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="bg-zinc-900 text-zinc-300 px-2 py-1 border-2 border-border text-xs font-bold uppercase tracking-wider">{product.seller}</span>
                <span className="text-primary font-black text-xl bg-zinc-950 px-3 py-1 border-4 border-border">{product.price}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress indicator */}
        <div className="flex items-center gap-3 mb-10 animate-fade-in bg-zinc-950 border-4 border-border p-4 neobrutalism-shadow">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary text-black border-4 border-border rounded-none flex items-center justify-center text-sm font-black">1</div>
            <span className="text-xs font-black uppercase tracking-widest text-foreground hidden sm:inline">Data Diri</span>
          </div>
          <div className="flex-grow h-1 bg-border relative"><div className="absolute inset-y-0 left-0 w-1/2 bg-primary"></div></div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-800 text-foreground border-4 border-border rounded-none flex items-center justify-center text-sm font-black">2</div>
            <span className="text-xs font-black uppercase tracking-widest text-zinc-500 hidden sm:inline">Pesanan</span>
          </div>
          <div className="flex-grow h-1 bg-border"></div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-900 text-zinc-600 border-4 border-border rounded-none flex items-center justify-center text-sm font-black">3</div>
            <span className="text-xs font-black uppercase tracking-widest text-zinc-600 hidden sm:inline">Konfirmasi</span>
          </div>
        </div>

        {/* Section 1: Data Diri */}
        <section className="bg-background border-4 border-border neobrutalism-shadow rounded-none mb-8 animate-slide-up relative">
          <div className="p-5 lg:p-6 border-b-4 border-border bg-zinc-950">
            <h2 className="font-black text-xl uppercase tracking-tighter flex items-center gap-3 text-foreground">
              <div className="w-10 h-10 bg-primary text-black flex items-center justify-center border-4 border-border">
                <User size={20} strokeWidth={2.5} />
              </div>
              Data Diri (個人データ)
            </h2>
            <p className="text-xs text-zinc-500 font-bold mt-2 sm:ml-14 uppercase tracking-widest">Data ini akan tersimpan untuk pesanan berikutnya</p>
          </div>

          <div className="p-5 lg:p-8 flex flex-col gap-6">
            {/* Nama */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                <User size={14} /> Nama Lengkap <span className="text-primary">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama lengkap..."
                className={`h-14 px-4 bg-transparent border-2 border-border text-foreground focus:border-border focus:bg-primary/10 rounded-none font-bold outline-none transition-colors ${errors.name ? "border-red-500 bg-red-500/10" : ""}`}
              />
              {errors.name && <span className="text-xs text-primary font-black flex items-center gap-1.5 uppercase mt-1"><AlertCircle size={14} /> {errors.name}</span>}
            </div>

            {/* NRP */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                <Hash size={14} /> NRP (Nomor Induk Mahasiswa) <span className="text-primary">*</span>
              </label>
              <input
                type="text"
                value={nrp}
                onChange={(e) => setNrp(e.target.value)}
                placeholder="Contoh: 5053241050"
                className={`h-14 px-4 bg-transparent border-2 border-border text-foreground focus:border-border focus:bg-primary/10 rounded-none font-bold outline-none transition-colors ${errors.nrp ? "border-red-500 bg-red-500/10" : ""}`}
              />
              {errors.nrp && <span className="text-xs text-primary font-black flex items-center gap-1.5 uppercase mt-1"><AlertCircle size={14} /> {errors.nrp}</span>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                  <Phone size={14} /> Nomor HP / WA <span className="text-primary">*</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className={`h-14 px-4 bg-transparent border-2 border-border text-foreground focus:border-border focus:bg-primary/10 rounded-none font-bold outline-none transition-colors ${errors.phone ? "border-red-500 bg-red-500/10" : ""}`}
                />
                {errors.phone && <span className="text-xs text-primary font-black flex items-center gap-1.5 uppercase mt-1"><AlertCircle size={14} /> {errors.phone}</span>}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                  <Mail size={14} /> Email <span className="text-primary">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@student.its.ac.id"
                  className={`h-14 px-4 bg-transparent border-2 border-border text-foreground focus:border-border focus:bg-primary/10 rounded-none font-bold outline-none transition-colors ${errors.email ? "border-red-500 bg-red-500/10" : ""}`}
                />
                {errors.email && <span className="text-xs text-primary font-black flex items-center gap-1.5 uppercase mt-1"><AlertCircle size={14} /> {errors.email}</span>}
              </div>
            </div>

            {/* Address */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                <MapPin size={14} /> Alamat {deliveryMethod === "Dikirim Penjual" && <span className="text-primary">*</span>}
              </label>
              <textarea
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Masukkan alamat lengkap..."
                className={`p-4 bg-transparent border-2 border-border text-foreground focus:border-border focus:bg-primary/10 rounded-none font-bold outline-none transition-colors resize-none ${errors.address ? "border-red-500 bg-red-500/10" : ""}`}
              />
              {errors.address && <span className="text-xs text-primary font-black flex items-center gap-1.5 uppercase mt-1"><AlertCircle size={14} /> {errors.address}</span>}
            </div>
          </div>
        </section>

        {/* Section 2: Detail Pesanan */}
        <section className="bg-background border-4 border-border neobrutalism-shadow rounded-none mb-8 animate-slide-up" style={{ animationDelay: "100ms" }}>
          <div className="p-5 lg:p-6 border-b-4 border-border bg-zinc-950">
            <h2 className="font-black text-xl uppercase tracking-tighter flex items-center gap-3 text-foreground">
              <div className="w-10 h-10 bg-primary text-black flex items-center justify-center border-4 border-border">
                <Package size={20} strokeWidth={2.5} />
              </div>
              Detail Pesanan (注文の詳細)
            </h2>
            <p className="text-xs text-zinc-500 font-bold mt-2 sm:ml-14 uppercase tracking-widest">Pilih varian dan metode pengiriman</p>
          </div>

          <div className="p-5 lg:p-8 flex flex-col gap-8">
            {/* Size Selection */}
            <div className="flex flex-col gap-3">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Pilih Ukuran</label>
              <div className="flex gap-4 flex-wrap">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`border-4 px-6 py-3 font-black text-lg transition-all duration-200 cursor-pointer rounded-none uppercase ${
                      size === s
                        ? "border-border text-black bg-primary neobrutalism-shadow translate-x-[-2px] translate-y-[-2px]"
                        : "border-border bg-transparent text-foreground hover:border-border hover:bg-primary/10"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex flex-col gap-3">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Jumlah</label>
              <div className="flex items-center gap-5">
                <div className="flex border-4 border-border bg-background rounded-none">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-14 h-14 flex items-center justify-center hover:bg-zinc-900 active:bg-zinc-800 transition-colors cursor-pointer text-foreground border-r-4 border-border"
                  >
                    <Minus size={20} strokeWidth={3} />
                  </button>
                  <input
                    type="text"
                    value={quantity}
                    readOnly
                    className="w-20 h-14 bg-zinc-950 text-foreground text-center font-black text-xl outline-none"
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="w-14 h-14 flex items-center justify-center hover:bg-zinc-900 active:bg-zinc-800 transition-colors cursor-pointer text-foreground border-l-4 border-border"
                  >
                    <Plus size={20} strokeWidth={3} />
                  </button>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Tersisa</span>
                  <span className="text-xl font-black text-primary">{product.stock}</span>
                </div>
              </div>
            </div>

            {/* Delivery Method */}
            <div className="flex flex-col gap-3">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                <Truck size={14} /> Metode Penerimaan Barang
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => setDeliveryMethod("Ambil Sendiri")}
                  className={`p-5 border-4 rounded-none text-left transition-all duration-200 cursor-pointer relative group ${
                    deliveryMethod === "Ambil Sendiri"
                      ? "border-border bg-primary/10 neobrutalism-shadow"
                      : "border-border bg-transparent hover:border-zinc-500"
                  }`}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className={`w-6 h-6 border-4 rounded-none flex items-center justify-center ${deliveryMethod === "Ambil Sendiri" ? "border-border bg-primary/20" : "border-border"}`}>
                      {deliveryMethod === "Ambil Sendiri" && <div className="w-3 h-3 bg-primary"></div>}
                    </div>
                    <span className="font-black text-base uppercase text-foreground">Ambil Sendiri</span>
                  </div>
                  <p className="text-xs text-zinc-500 font-bold ml-10">Ambil langsung di lokasi penjual. Tunjukkan QR Code saat pengambilan.</p>
                </button>

                <button
                  onClick={() => setDeliveryMethod("Dikirim Penjual")}
                  className={`p-5 border-4 rounded-none text-left transition-all duration-200 cursor-pointer relative group ${
                    deliveryMethod === "Dikirim Penjual"
                      ? "border-border bg-primary/10 neobrutalism-shadow"
                      : "border-border bg-transparent hover:border-zinc-500"
                  }`}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className={`w-6 h-6 border-4 rounded-none flex items-center justify-center ${deliveryMethod === "Dikirim Penjual" ? "border-border bg-primary/20" : "border-border"}`}>
                      {deliveryMethod === "Dikirim Penjual" && <div className="w-3 h-3 bg-primary"></div>}
                    </div>
                    <span className="font-black text-base uppercase text-foreground">Dikirim Penjual</span>
                  </div>
                  <p className="text-xs text-zinc-500 font-bold ml-10">Penjual akan mengantar barang ke alamat kamu.</p>
                </button>
              </div>
            </div>

            {/* Payment Method */}
            <div className="flex flex-col gap-3">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                <CreditCard size={14} /> Metode Pembayaran
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => setPaymentMethod("QRIS")}
                  className={`p-5 border-4 rounded-none text-left transition-all duration-200 cursor-pointer relative group ${
                    paymentMethod === "QRIS"
                      ? "border-border bg-primary/10 neobrutalism-shadow"
                      : "border-border bg-transparent hover:border-zinc-500"
                  }`}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className={`w-6 h-6 border-4 rounded-none flex items-center justify-center ${paymentMethod === "QRIS" ? "border-border bg-primary/20" : "border-border"}`}>
                      {paymentMethod === "QRIS" && <div className="w-3 h-3 bg-primary"></div>}
                    </div>
                    <span className="font-black text-base uppercase text-foreground">QRIS</span>
                  </div>
                  <p className="text-xs text-zinc-500 font-bold ml-10">Scan QR untuk bayar via e-wallet atau m-banking.</p>
                </button>

                <button
                  onClick={() => setPaymentMethod("COD")}
                  className={`p-5 border-4 rounded-none text-left transition-all duration-200 cursor-pointer relative group ${
                    paymentMethod === "COD"
                      ? "border-border bg-primary/10 neobrutalism-shadow"
                      : "border-border bg-transparent hover:border-zinc-500"
                  }`}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className={`w-6 h-6 border-4 rounded-none flex items-center justify-center ${paymentMethod === "COD" ? "border-border bg-primary/20" : "border-border"}`}>
                      {paymentMethod === "COD" && <div className="w-3 h-3 bg-primary"></div>}
                    </div>
                    <span className="font-black text-base uppercase text-foreground">COD (Bayar di Tempat)</span>
                  </div>
                  <p className="text-xs text-zinc-500 font-bold ml-10">Bayar tunai saat barang diterima.</p>
                </button>
              </div>
            </div>

            {/* Notes */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                <MessageSquare size={14} /> Catatan untuk Penjual <span className="text-zinc-600">(opsional)</span>
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Contoh: Warna biru, sablon nama di belakang..."
                className="p-4 bg-transparent border-2 border-border text-foreground focus:border-border focus:bg-primary/10 rounded-none font-bold outline-none transition-colors resize-none"
              />
            </div>
          </div>
        </section>

        {/* Section 3: Ringkasan & Submit */}
        <section className="bg-background border-4 border-border neobrutalism-shadow rounded-none mb-12 animate-slide-up relative" style={{ animationDelay: "150ms" }}>
          <div className="p-5 lg:p-6 border-b-4 border-border bg-zinc-950">
            <h2 className="font-black text-xl uppercase tracking-tighter flex items-center gap-3 text-foreground">
              <div className="w-10 h-10 bg-primary text-black flex items-center justify-center border-4 border-border">
                <HandCoins size={20} strokeWidth={2.5} />
              </div>
              Ringkasan (まとめ)
            </h2>
          </div>

          <div className="p-5 lg:p-8">
            {/* Order Summary */}
            <div className="flex gap-5 items-center pb-6 border-b-4 border-dashed border-border mb-6">
              <img src={product.image} alt={product.name} className="w-20 h-20 border-4 border-border object-cover grayscale" />
              <div className="flex-grow min-w-0">
                <h3 className="font-black text-lg line-clamp-1 uppercase tracking-tight text-foreground">{product.name}</h3>
                <div className="flex gap-2 mt-2">
                  <span className="bg-zinc-900 px-2 py-1 text-xs font-black uppercase tracking-widest text-zinc-400 border-2 border-border">Ukuran: {size}</span>
                  <span className="bg-zinc-900 px-2 py-1 text-xs font-black uppercase tracking-widest text-zinc-400 border-2 border-border">Qty: {quantity}</span>
                </div>
              </div>
              <span className="font-black text-primary shrink-0 bg-primary/10 px-3 py-1 border-2 border-border hidden sm:inline-block">{product.price} x{quantity}</span>
            </div>

            <div className="flex flex-col gap-4 text-base font-black">
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 uppercase tracking-widest text-xs">Subtotal ({quantity} barang)</span>
                <span className="text-foreground">{formattedTotal}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 uppercase tracking-widest text-xs">Ongkos Kirim</span>
                <span className="text-primary bg-primary/10 px-2 py-1 border-2 border-border text-xs uppercase tracking-widest">Gratis</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 uppercase tracking-widest text-xs">Metode Bayar</span>
                <span className="bg-zinc-900 border-2 border-border px-3 py-1 text-xs uppercase tracking-widest text-foreground">{paymentMethod}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 uppercase tracking-widest text-xs">Pengiriman</span>
                <span className="bg-zinc-900 border-2 border-border px-3 py-1 text-xs uppercase tracking-widest text-foreground">{deliveryMethod}</span>
              </div>
              <div className="border-t-4 border-border pt-6 mt-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <span className="font-black text-xl uppercase text-zinc-400">Total Pembayaran</span>
                <span className="text-4xl font-black text-primary tracking-tighter">{formattedTotal}</span>
              </div>
            </div>

            {/* Submit */}
            <div className="mt-10 flex flex-col gap-4">
              <button
                onClick={handleSubmit}
                className="w-full h-16 border-4 border-border bg-primary text-black uppercase tracking-widest font-black text-lg cursor-pointer hover:bg-white transition-colors neobrutalism-shadow flex items-center justify-center gap-3 rounded-none"
              >
                <CheckCircle size={24} strokeWidth={3} /> Kirim Formulir Pesanan
              </button>
              <p className="text-xs text-zinc-600 text-center font-bold uppercase tracking-widest">
                Dengan menekan tombol ini, kamu menyetujui <span className="text-zinc-500 underline decoration-2 underline-offset-4">syarat & ketentuan</span> MeraStore.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      
    </div>
  );
}
