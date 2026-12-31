import { organization } from '@/constants';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white font-(family-name:--font-geist-sans)">
      <div className="max-w-9xl mx-auto px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Org info */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-white">{organization.name}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{organization.description}</p>
            <div className="flex space-x-4">
              {Array.from(organization.socialLinks.values()).map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center md:justify-between text-sm text-gray-400">
            <span className="w-full md:w-auto md:flex-grow text-center md:text-left">
              © 2026 {organization.name}. All rights reserved.
            </span>

            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/conduct" className="hover:text-white transition-colors">
                Code of Conduct
              </Link>
              <Link href="/ai-policy" className="hover:text-white transition-colors">
                AI Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
