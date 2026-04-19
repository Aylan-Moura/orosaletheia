import Link from "next/link";

export default function Footer() {
  return (
    <footer className="px-6 md:px-12 py-12 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-playfair text-xl tracking-tighter">Orosaletheia</span>
          <span className="font-inter text-[10px] uppercase tracking-[0.2em] text-[#333]">© 2026</span>
        </div>
        
        <div className="flex gap-8 items-center font-inter text-[11px] uppercase tracking-widest text-[#444]">
          <span>Cada vista, uma conquista</span>
          <div className="w-1 h-1 rounded-full bg-accent/20" />
          <a href="#" className="hover:text-accent transition-colors">Voltar ao topo ↑</a>
        </div>
      </div>
    </footer>
  );
}
