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

  const navigationItems = [
    {
      label: 'Home',
      icon: FaHome,
      action: 'scroll',
      target: 'home',
    },
    {
      label: 'Team',
      icon: LuUsers,
      action: 'scroll',
      target: 'team',
    },
    {
      label: 'News',
      icon: FaNewspaper,
      action: 'redirect',
      target: 'news',
    },
  ];

  return (
    <nav className="fixed bg-slate-950 text-white font-(family-name:--font-geist-sans) p-4 top-0 z-50 border-b border-white/10 w-full">
      <div className="flex items-center w-full">
        <button
          onClick={() => scrollToSection('home')}
          className="text-xl font-bold cursor-pointer grow text-left"
        >
          {organization.name}
        </button>

        <div className="h-full flex items-center space-x-4 md:flex">
          <button className="cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="absolute w-70 top-18 right-2 bg-slate-800 p-4 rounded-lg shadow-lg z-20">
            <div className="flex w-full flex-col items-start space-y-4">
              {navigationItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    onClick={() => {
                      if (item.action === 'scroll') {
                        scrollToSection(item.target);
                      } else if (item.action === 'redirect') {
                        redirectTo(item.target);
                      } else {
                        console.warn('Header navigation item action is undefined!');
                      }
                    }}
                    className="flex p-1 w-full hover:text-gray-400 cursor-pointer"
                  >
                    <p className="w-full">{item.label}</p>
                    <Icon size={24} />
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
