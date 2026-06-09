import { create } from 'zustand';

export type Product = {
  id: string;
  name: string;
  price: string;
  stock: number;
  sold: number | string; // Can be "Terjual 1,2rb" for home display
  image: string;
  status: "Aktif" | "Habis" | "Diperiksa";
  seller: string;
  location: string;
  discount: string;
  category: string;
};

export type Order = {
  id: string;
  buyer: string;
  date: string;
  status: "Belum Dibayar" | "Perlu Dikirim" | "Telah Dikirim" | "Selesai" | "Dibatalkan";
  total: string;
  item: string;
  image?: string;
  seller?: string;
  quantity?: number;
  size?: string;
  deliveryMethod?: "Ambil Sendiri" | "Dikirim Penjual";
  paymentMethod?: "QRIS" | "COD";
  address?: string;
  phone?: string;
  notes?: string;
};

export type BuyerProfile = {
  name: string;
  phone: string;
  email: string;
  address: string;
  nrp: string; // Nomor induk mahasiswa
};

export type ReturnItem = {
  id: string;
  buyer: string;
  reason: string;
  status: "Menunggu Respon" | "Selesai" | "Ditolak";
  item: string;
};

export type WithdrawHistory = {
  id: string;
  date: string;
  amount: string;
  status: "Berhasil" | "Proses";
};

interface StoreState {
  products: Product[];
  orders: Order[];
  buyerOrders: Order[];
  returns: ReturnItem[];
  balance: number;
  pendingBalance: number;
  withdrawHistory: WithdrawHistory[];
  buyerProfile: BuyerProfile;
  
  // Actions
  addProduct: (product: Product) => void;
  processOrder: (id: string, newStatus: Order["status"]) => void;
  resolveReturn: (id: string, decision: "Terima" | "Tolak") => void;
  withdraw: (amount: number) => boolean;
  createBuyerOrder: (order: Omit<Order, "id" | "date">) => string;
  updateBuyerProfile: (profile: Partial<BuyerProfile>) => void;
}

// Initial mock data
const initialProducts: Product[] = [
  { id: "PRD-01", name: "Jaket Himpunan Premium Waterproof", price: "Rp 185.000", stock: 24, sold: "Terjual 1,2rb", image: "https://placehold.co/400x400/4F46E5/FFF?text=Jaket+Himpunan", status: "Aktif", seller: "HMTCA ITS", location: "Surabaya", discount: "50%", category: "Pakaian" },
  { id: "PRD-02", name: "Lanyard Eksklusif ITS Original Merch", price: "Rp 35.000", stock: 150, sold: "Terjual 5rb+", image: "https://placehold.co/400x400/E11D48/FFF?text=Lanyard+ITS", status: "Aktif", seller: "Koperasi ITS", location: "Surabaya", discount: "", category: "Aksesoris" },
  { id: "PRD-03", name: "Notebook Bergaris Maba Kuliah", price: "Rp 30.000", stock: 50, sold: "Terjual 250", image: "https://placehold.co/400x400/D97706/FFF?text=Notebook", status: "Aktif", seller: "BEM ITS", location: "Surabaya", discount: "10%", category: "Alat Tulis" },
  { id: "PRD-04", name: "Totebag Minimalis Hitam Polos", price: "Rp 60.000", stock: 15, sold: "Terjual 890", image: "https://placehold.co/400x400/059669/FFF?text=Totebag", status: "Aktif", seller: "Koperasi ITS", location: "Surabaya", discount: "", category: "Tas" },
  { id: "PRD-05", name: "Stiker Set Jurusan Teknik 5pcs", price: "Rp 15.000", stock: 100, sold: "Terjual 3,4rb", image: "https://placehold.co/400x400/7C3AED/FFF?text=Stiker+Set", status: "Aktif", seller: "HMTCA ITS", location: "Surabaya", discount: "", category: "Merchandise" },
  { id: "PRD-06", name: "Kaos Teknik Informatika 24s", price: "Rp 85.000", stock: 0, sold: "Terjual 1rb+", image: "https://placehold.co/400x400/0891B2/FFF?text=Kaos+TC", status: "Habis", seller: "HMTCA ITS", location: "Surabaya", discount: "20%", category: "Pakaian" },
  { id: "PRD-07", name: "Mug Keramik Logo ITS Official", price: "Rp 45.000", stock: 30, sold: "Terjual 500", image: "https://placehold.co/400x400/DB2777/FFF?text=Mug+Keramik", status: "Aktif", seller: "Koperasi ITS", location: "Surabaya", discount: "", category: "Aksesoris" },
  { id: "PRD-08", name: "Topi Baseball Bordir Teknik", price: "Rp 55.000", stock: 5, sold: "Terjual 100", image: "https://placehold.co/400x400/EA580C/FFF?text=Topi+Baseball", status: "Aktif", seller: "HMTCA ITS", location: "Surabaya", discount: "5%", category: "Pakaian" },
];

const initialOrders: Order[] = [
  { id: "#ORD-991", buyer: "Budi Santoso", date: "Hari ini, 09:41", status: "Perlu Dikirim", total: "Rp 185.000", item: "Jaket Himpunan Premium Waterproof" },
  { id: "#ORD-990", buyer: "Siti Rahma", date: "Kemarin, 14:20", status: "Selesai", total: "Rp 30.000", item: "Stiker Set Jurusan Teknik 5pcs (2x)" },
];

const initialBuyerOrders: Order[] = [
  { id: "#ORD-001", buyer: "Ararya", date: "2 Hari yang lalu", status: "Belum Dibayar", total: "Rp 185.000", item: "Jaket Himpunan Premium Waterproof", image: "https://placehold.co/400x400/4F46E5/FFF?text=Jaket+Himpunan", seller: "HMTCA ITS" },
  { id: "#ORD-002", buyer: "Ararya", date: "1 Minggu yang lalu", status: "Selesai", total: "Rp 35.000", item: "Lanyard Eksklusif ITS Original Merch", image: "https://placehold.co/400x400/E11D48/FFF?text=Lanyard+ITS", seller: "Koperasi ITS" },
];

const initialReturns: ReturnItem[] = [
  { id: "#RET-012", buyer: "Agus Pratama", reason: "Barang rusak saat diterima", status: "Menunggu Respon", item: "Jaket Himpunan Premium Waterproof" },
];

const initialWithdrawHistory: WithdrawHistory[] = [
  { id: "WD-001", date: "01 Juni 2026, 10:00", amount: "Rp 2.000.000", status: "Berhasil" },
  { id: "WD-002", date: "15 Mei 2026, 14:30", amount: "Rp 1.500.000", status: "Berhasil" },
];

const initialBuyerProfile: BuyerProfile = {
  name: "Ararya Arka Anugraha",
  phone: "081234567890",
  email: "ararya@student.its.ac.id",
  address: "Keputih, Sukolilo, Surabaya",
  nrp: "5053241050",
};

export const useStore = create<StoreState>((set) => ({
  products: initialProducts,
  orders: initialOrders,
  buyerOrders: initialBuyerOrders,
  returns: initialReturns,
  balance: 4500000,
  pendingBalance: 1250000,
  withdrawHistory: initialWithdrawHistory,
  buyerProfile: initialBuyerProfile,

  addProduct: (product) => 
    set((state) => ({ products: [product, ...state.products] })),

  processOrder: (id, newStatus) => 
    set((state) => ({
      orders: state.orders.map((o) => o.id === id ? { ...o, status: newStatus } : o)
    })),

  resolveReturn: (id, decision) =>
    set((state) => ({
      returns: state.returns.filter(r => r.id !== id)
    })),

  withdraw: (amount) => {
    let success = false;
    set((state) => {
      if (state.balance >= amount && amount > 0) {
        success = true;
        const now = new Date();
        const formattedDate = `${now.getDate()} ${now.toLocaleString('id-ID', { month: 'short' })} ${now.getFullYear()}, ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        const newHistory: WithdrawHistory = {
          id: `WD-${Date.now()}`,
          date: formattedDate,
          amount: `Rp ${amount.toLocaleString('id-ID')}`,
          status: "Berhasil"
        };
        return { 
          balance: state.balance - amount,
          withdrawHistory: [newHistory, ...state.withdrawHistory]
        };
      }
      return state;
    });
    return success;
  },

  createBuyerOrder: (orderData) => {
    const orderId = `#ORD-${String(Date.now()).slice(-3)}`;
    const now = new Date();
    const formattedDate = `${now.getDate()} ${now.toLocaleString('id-ID', { month: 'short' })} ${now.getFullYear()}, ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    const newOrder: Order = {
      ...orderData,
      id: orderId,
      date: formattedDate,
    };

    set((state) => ({
      buyerOrders: [newOrder, ...state.buyerOrders],
      // Also add to seller orders
      orders: [{ ...newOrder, status: orderData.paymentMethod === "COD" ? "Perlu Dikirim" : "Belum Dibayar" as Order["status"] }, ...state.orders],
    }));
    
    return orderId;
  },

  updateBuyerProfile: (profile) =>
    set((state) => ({
      buyerProfile: { ...state.buyerProfile, ...profile }
    })),
}));
