export function Footer() {
  return (
    <footer className="mt-auto border-t-[3px] border-border bg-black py-8 relative z-10 w-full overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none"></div>
      <div className="container mx-auto max-w-6xl px-4 text-center font-black text-xs uppercase tracking-widest text-gray-500 flex flex-col items-center gap-3 relative z-10">
        <div className="flex items-center justify-center flex-wrap gap-2">
          <span>© 2026 MeraStore</span> 
          <span className="text-primary mx-2 hidden sm:inline">|</span> 
          <span className="text-foreground">ELEGANT NEOBRUTALISM EDITION</span>
        </div>
        <span className="text-[10px] text-gray-600">サイバーパンク // ネオブルータリズム</span>
      </div>
    </footer>
  );
}
