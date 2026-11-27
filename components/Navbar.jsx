'use client';

import { useState } from 'react';
import Link from 'next/link';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 shadow-lg sticky top-0 z-50">
      <div className="flex justify-between items-center px-8 py-4">
        <Link href="/" className="text-white font-bold text-2xl">Vondo</Link>
        <ul className="hidden md:flex gap-8 items-center text-white">
          <li><Link href="/" className="hover:text-blue-200 transition">Home</Link></li>
          <li><Link href="/myapp" className="hover:text-blue-200 transition">My App</Link></li>
          <li><Link href="/about" className="hover:text-blue-200 transition">About</Link></li>
          <li><Link href="/services" className="hover:text-blue-200 transition">Services</Link></li>
          <li><Link href="/products" className="hover:text-blue-200 transition">Products</Link></li>
          <li><Link href="/blog" className="hover:text-blue-200 transition">Blog</Link></li>
          <li><Link href="/dashboard" className="hover:text-blue-200 transition">Dashboard</Link></li>
          <li><Link href="/profile" className="hover:text-blue-200 transition">Profile</Link></li>
          <li><Link href="/settings" className="hover:text-blue-200 transition">Settings</Link></li>
          <li><Link href="/events" className="hover:text-blue-200 transition">Live Events</Link></li>
          <li><Link href="/login" className="hover:text-blue-200 transition">Login</Link></li>
        </ul>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white text-2xl">☰</button>
      </div>

      {isOpen && (
        <ul className="md:hidden absolute top-full right-0 bg-blue-700 flex flex-col gap-4 p-4 text-white">
          <li><Link href="/" className="hover:text-blue-200">Home</Link></li>
          <li><Link href="/myapp" className="hover:text-blue-200">My App</Link></li>
          <li><Link href="/about" className="hover:text-blue-200">About</Link></li>
          <li><Link href="/services" className="hover:text-blue-200">Services</Link></li>
          <li><Link href="/products" className="hover:text-blue-200">Products</Link></li>
          <li><Link href="/blog" className="hover:text-blue-200">Blog</Link></li>
          <li><Link href="/dashboard" className="hover:text-blue-200">Dashboard</Link></li>
          <li><Link href="/profile" className="hover:text-blue-200">Profile</Link></li>
          <li><Link href="/settings" className="hover:text-blue-200">Settings</Link></li>
          <li><Link href="/events" className="hover:text-blue-200">Live Events</Link></li>
          <li><Link href="/login" className="hover:text-blue-200">Login</Link></li>
        </ul>
      )}
    </nav>
  );
}

