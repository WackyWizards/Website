'use client';

import { organization } from '@/constants';
import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { FaHome, FaNewspaper } from 'react-icons/fa';
import { LuUsers } from 'react-icons/lu';
import { redirect, useRouter } from 'next/navigation';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  function scrollToSection(sectionId: string) {
    setIsOpen(false);

    if (location.pathname !== '/') {
      router.push('/#' + sectionId);
      return;
    }

    const element = document.getElementById(sectionId);

    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function redirectTo(url: string) {
    setIsOpen(false);
    redirect(url);
  }

  return (
    <nav className="fixed bg-slate-950 text-white font-(family-name:--font-geist-sans) p-4 top-0 z-50 border-b border-white/10 w-full">
      <div className="flex items-center w-full">
        <button
          onClick={() => scrollToSection('home')}
          className="text-xl font-bold cursor-pointer flex-grow text-left"
        >
          {organization.name}
        </button>

        <div className="h-full flex items-center space-x-4 md:flex">
          <button className="cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="absolute w-70 top-18 right-2 bg-gray-800 p-4 rounded shadow-lg z-20">
            <div className="flex w-full flex-col items-start space-y-4">
              <div
                onClick={() => scrollToSection('home')}
                className="flex p-1 w-full hover:text-gray-400 cursor-pointer"
              >
                <p className="w-full">Home</p>
                <FaHome className="text-gray-400" size={24} />
              </div>
              <div
                onClick={() => scrollToSection('team')}
                className="flex p-1 w-full hover:border-left hover:text-gray-400 cursor-pointer"
              >
                <p className="w-full">Team</p>
                <LuUsers className="text-gray-400" size={24} />
              </div>
              <div
                onClick={() => redirectTo('/news')}
                className="flex p-1 w-full hover:border-left hover:text-gray-400 cursor-pointer"
              >
                <p className="w-full">News</p>
                <FaNewspaper className="text-gray-400" size={24} />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
