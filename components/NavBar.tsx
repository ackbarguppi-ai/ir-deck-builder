"use client";

import Link from "next/link";
import { BarChart3, Plus } from "lucide-react";

export default function NavBar() {
  return (
    <nav className="h-14 bg-white border-b border-gray-200 flex items-center px-6 print:hidden">
      <Link href="/" className="flex items-center gap-2 text-[#1e3a5f] font-bold text-lg mr-8">
        <BarChart3 size={22} />
        IR Deck
      </Link>
      <div className="flex items-center gap-6 text-sm">
        <Link href="/templates" className="text-gray-600 hover:text-gray-900 transition-colors">
          Templates
        </Link>
        <Link href="/builder" className="text-gray-600 hover:text-gray-900 transition-colors">
          Builder
        </Link>
        <Link href="/settings" className="text-gray-600 hover:text-gray-900 transition-colors">
          Settings
        </Link>
      </div>
      <div className="ml-auto">
        <Link
          href="/builder"
          className="flex items-center gap-1.5 bg-[#1e3a5f] text-white text-sm px-4 py-2 rounded-lg hover:bg-[#2a4f7f] transition-colors"
        >
          <Plus size={16} />
          New Deck
        </Link>
      </div>
    </nav>
  );
}
