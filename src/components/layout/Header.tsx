import { Store, Package } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="bg-black border-b-[3px] border-border sticky top-0 z-50 neobrutalism-shadow-sm">
      <div className="container mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-black tracking-tighter uppercase text-foreground flex items-center gap-2 hover:text-primary transition-colors">
          <div className="bg-primary text-primary-foreground p-1.5 border-[3px] border-border rounded-none">
            <Store size={20} strokeWidth={3} />
          </div>
          MeraStore <span className="text-xs text-gray-500 ml-1 hidden sm:inline">メラストア</span>
        </Link>
        <div className="flex gap-4 items-center font-bold text-xs uppercase tracking-wider text-gray-400">
          <Link href="/dashboard/buyer" className="hover:text-foreground transition-colors flex items-center gap-1.5 px-3 py-2 border-[3px] border-transparent hover:border-border hover:bg-secondary-background rounded-none">
            <Package size={16} /> <span className="hidden sm:inline">Pesanan Saya</span> <span className="text-[10px] text-gray-600 hidden md:inline">(注文)</span>
          </Link>
          <span className="w-[3px] h-5 bg-border"></span>
          <Link href="/dashboard/seller" className="hover:text-foreground transition-colors flex items-center gap-1.5 bg-secondary-background text-gray-300 px-3 py-2 border-[3px] border-border rounded-none hover:bg-black hover:text-primary">
            <Store size={16} /> <span className="hidden sm:inline">Toko Saya</span> <span className="text-[10px] text-gray-600 hidden md:inline">(私の店)</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
