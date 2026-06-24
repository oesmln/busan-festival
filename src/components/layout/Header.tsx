import Link from 'next/link';
import { Tent } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-black/5 bg-white/70 backdrop-blur-xl transition-all duration-300">
      <div className="container mx-auto flex h-20 items-center px-6 max-w-7xl">
        <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-lg shadow-blue-500/25">
            <Tent className="h-7 w-7" />
          </div>
          <span className="text-2xl font-black tracking-tight text-gray-900">
            BUSAN <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">FESTIVALS</span>
          </span>
        </Link>
      </div>
    </header>
  );
}
