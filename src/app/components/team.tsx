'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaPlus, FaGlobe } from 'react-icons/fa';
import { teamMembers, socialIcons } from '@/team';

export default function Team() {
  return (
    <section
      id="team"
      className="w-full min-h-screen flex flex-col items-center justify-center text-white px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="max-w-7xl w-full">
        {/* Header */}
        <header className="mb-14 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">Our Team</h2>
          <p className="text-slate-400">
            We are a team who <span className="text-white">love</span> what we do.
          </p>
        </header>

        {/* Team Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member) => (
            <div key={member.name} className="flex flex-col items-center text-center relative">
              {/* Avatar */}
              <button
                type="button"
                aria-label={`Say hi to ${member.name}`}
                className="relative mb-4 w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden
                bg-white/5 ring-1 ring-white/10 hover:ring-sky-400 transition-all duration-300"
              >
                <Image
                  src={member.avatar}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 96px, (max-width: 1024px) 112px, 128px"
                  className="object-cover hover:scale-105 transition-transform duration-300"
                  unoptimized
                />
              </button>

              {/* Name and Pronouns */}
              <h3 className="text-lg sm:text-xl font-semibold leading-tight">{member.name}</h3>
              {member.pronouns && (
                <p className="text-xs text-slate-500 mt-0.5">({member.pronouns})</p>
              )}

              {/* Role */}
              <p className="mt-1 text-sm text-slate-400 px-1">{member.role}</p>

              {/* Social Links */}
              {member.socialLinks && member.socialLinks.length > 0 && (
                <div className="mt-3 flex justify-center flex-wrap max-w-36.25 gap-1.5 w-fit mx-auto">
                  {member.socialLinks.map((link, index) => {
                    const IconComponent = socialIcons[link.media] || FaGlobe;
                    return (
                      <a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={link.media}
                        aria-label={link.media}
                        className="p-2 rounded-full border border-white/10 bg-white/5 text-slate-400
                        hover:text-sky-300 hover:border-sky-400/40 transition-colors"
                      >
                        <IconComponent size={16} />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          ))}

          {/* Join Us */}
          <Link href="/apply" className="group flex flex-col items-center text-center">
            <div
              className="mb-4 w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full border border-dashed border-white/20
              flex items-center justify-center group-hover:border-sky-400 transition-colors duration-300"
            >
              <FaPlus className="text-2xl lg:text-3xl text-slate-500 group-hover:text-sky-300 transition-colors duration-300" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold">You?</h3>
            <p className="mt-1 text-sm text-slate-400 leading-snug">
              Think you&apos;d be a good fit?
              <br />
              We&apos;d love to hear from you!
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
