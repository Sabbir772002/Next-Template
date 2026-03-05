'use client';

import { useState } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 shadow-lg sticky top-0 z-50">
      <div className="flex justify-between items-center px-8 py-4">
        <a href="/" className="text-white font-bold text-2xl">Vondo</a>
        <ul className="hidden md:flex gap-8 items-center text-white">
          <li><a href="/" className="hover:text-blue-200 transition">Home</a></li>
          <li><a href="/myapp" className="hover:text-blue-200 transition">My App</a></li>
          <li><a href="/about" className="hover:text-blue-200 transition">About</a></li>
          <li><a href="/services" className="hover:text-blue-200 transition">Services</a></li>
          <li><a href="/products" className="hover:text-blue-200 transition">Products</a></li>
          <li><a href="/blog" className="hover:text-blue-200 transition">Blog</a></li>
          <li><a href="/dashboard" className="hover:text-blue-200 transition">Dashboard</a></li>
          <li><a href="/profile" className="hover:text-blue-200 transition">Profile</a></li>
          <li><a href="/settings" className="hover:text-blue-200 transition">Settings</a></li>
          <li><a href="/login" className="hover:text-blue-200 transition">Login</a></li>
        </ul>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white text-2xl">☰</button>
      </div>

      {isOpen && (
        <ul className="md:hidden absolute top-full right-0 bg-blue-700 flex flex-col gap-4 p-4 text-white">
          <li><a href="/" className="hover:text-blue-200">Home</a></li>
          <li><a href="/myapp" className="hover:text-blue-200">My App</a></li>
          <li><a href="/about" className="hover:text-blue-200">About</a></li>
          <li><a href="/services" className="hover:text-blue-200">Services</a></li>
          <li><a href="/products" className="hover:text-blue-200">Products</a></li>
          <li><a href="/blog" className="hover:text-blue-200">Blog</a></li>
          <li><a href="/dashboard" className="hover:text-blue-200">Dashboard</a></li>
          <li><a href="/profile" className="hover:text-blue-200">Profile</a></li>
          <li><a href="/settings" className="hover:text-blue-200">Settings</a></li>
          <li><a href="/login" className="hover:text-blue-200">Login</a></li>
        </ul>
      )}
    </nav>
  );
}
