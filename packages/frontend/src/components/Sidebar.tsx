'use client';

import Link from 'next/link';
import Image from 'next/image';

const navItems = [{ label: 'Onboarding', href: '/onboarding', icon: '📋' }];

export function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-joya-dark text-white flex flex-col">
      <div className="p-4 border-b border-joya-teal/30 flex justify-center">
        <Image src="/logo.png" alt="Joya Energy" width={120} height={120} className="object-contain" />
      </div>
      <nav className="flex-1 p-3">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2 rounded-lg mb-1 bg-joya-orange text-white"
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
