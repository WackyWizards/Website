import Team from '@/app/components/team';
import LatestNews from '@/app/components/latest-news';
import { Snowfall, WinterTheme, SeasonalGreeting } from '@/app/components/winter-theme';
import { organization } from '@/constants';
import Image from 'next/image'

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white font-(family-name:--font-geist-sans)">
      <Snowfall />

      <section
        id="home"
        className="relative min-h-screen px-6 flex flex-col items-center justify-center text-center border-b border-white/10"
      >
        <WinterTheme />

        <div className="flex items-center justify-center">
          <Image width={45} height={45} className="w-45 h-45 rounded-lg" src="/logo.png" alt="Organization Logo" unoptimized/>
          <div className="text-left m-5">
            <h1 className="relative text-5xl sm:text-7xl font-semibold tracking-tight">
              {organization.name}
            </h1>

            <p className="relative text-xl text-slate-400 mt-4">We make software.</p>
            <div className="relative">
              <SeasonalGreeting />
            </div>

            <div className="relative flex items-center gap-5 mt-4">
              {Array.from(organization.socialLinks.values()).map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="text-slate-400 hover:text-sky-300 transition-colors"
                >
                  <link.icon className="w-7 h-7" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LatestNews />
      <Team />
    </main>
  );
}
