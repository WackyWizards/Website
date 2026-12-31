import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Code of Conduct',
  description:
    'Our Code of Conduct outlines our expectations for community participants and the consequences for unacceptable behavior.',
};

export default function CodeOfConduct() {
  return (
    <main className="min-h-screen bg-slate-950 text-white font-(family-name:--font-geist-sans) py-16">
      <div className="relative mx-auto max-w-4xl px-6 md:px-10 pt-6 md:pt-10">
        <header className="mb-12 text-center border-b border-white/10 pb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent mb-4">
            Code of Conduct
          </h1>
          <p className="text-base sm:text-lg text-gray-400">Last Updated: December 1st, 2026</p>
        </header>

        <div className="max-w-none text-gray-300">
          <div className="p-8 mb-8 text-center">
            <p className="text-xl leading-relaxed text-gray-200">
              A primary goal of this community is to be inclusive to the largest number of people,
              with the most varied and diverse backgrounds possible. We are committed to providing a
              friendly, safe, and welcoming environment for all, regardless of gender, sexual
              orientation, ability, ethnicity, socioeconomic status, and religion (or lack thereof).
            </p>
          </div>

          {/* Purpose */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Purpose
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-4">
              <p>
                This Code of Conduct outlines our expectations for all those who participate in our
                community, as well as the consequences for unacceptable behavior. We invite all
                participants to help us create safe and positive experiences for everyone.
              </p>
              <p>
                A supplemental goal of this Code of Conduct is to increase responsible community
                participation by encouraging participants to recognize and strengthen the
                relationships between our actions and their effects on our community. Communities
                mirror the societies in which they exist, and positive action is essential to
                counteract the many forms of inequality and abuses of power that exist in society.
              </p>
              <p>
                If you see someone making an extra effort to ensure our community is welcoming,
                friendly, and encouraging to all participants - we want to know!
              </p>
            </div>
          </section>

          {/* Expected Behavior */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Expected Behavior
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <p className="mb-4">The following behaviors are expected and requested of all community members:</p>
              <div className="grid gap-3">
                {[
                  'Participate in an authentic and active way. In doing so, you contribute to the health and longevity of this community.',
                  'Exercise consideration and respect in your speech and actions.',
                  'Attempt collaboration before conflict.',
                  'Refrain from demeaning, discriminatory, or harassing behavior and speech.',
                  'Be mindful of your surroundings and of your fellow participants. Alert community moderators if you notice a dangerous situation, someone in distress, or violations of this Code of Conduct, even if they seem inconsequential.',
                  'Abide by the terms of service of any platform used by this community.',
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <span className="text-emerald-400 mr-3 mt-0.5">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Unacceptable Behavior */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Unacceptable Behavior
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <p className="mb-4">
                The following behaviors are considered harassment and are unacceptable within our
                community:
              </p>
              <div className="grid gap-3">
                {[
                  'Violence, threats of violence, or violent language directed against another person.',
                  'Sexist, racist, homophobic, transphobic, ableist, or otherwise discriminatory jokes and language.',
                  'Posting or displaying sexually explicit or violent material.',
                  'Posting or threatening to post other people\'s personally identifying information ("doxing").',
                  'Personal insults, particularly those related to gender, sexual orientation, race, religion, or disability.',
                  'Inappropriate photography or recording.',
                  'Unwelcome sexual attention, including sexualized comments or jokes and unwelcome sexual advances.',
                  'Deliberate intimidation, stalking, or following (online or in person).',
                  'Sustained disruption of community events, including talks and presentations.',
                  'Advocating for, or encouraging, any of the above behavior.',
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <span className="text-red-400 mr-3 mt-0.5">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Consequences */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Consequences of Unacceptable Behavior
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-6">
              <p>
                Unacceptable behavior from any community member, including sponsors and those with
                decision-making authority, will not be tolerated. Anyone asked to stop unacceptable
                behavior is expected to comply immediately.
              </p>
              <p>
                If a community member engages in unacceptable behavior, the staff team may take
                action following this tiered approach:
              </p>
              <div className="grid gap-4">
                {[
                  {
                    color: 'bg-yellow-500',
                    label: 'Warning',
                    desc: 'A formal notice that the behavior is unacceptable, with an explanation of why.',
                  },
                  {
                    color: 'bg-orange-500',
                    label: 'Temporary Restriction',
                    desc: 'Temporary suspension from community spaces or events.',
                  },
                  {
                    color: 'bg-red-500',
                    label: 'Permanent Ban',
                    desc: 'Permanent expulsion from the community without warning (and without refund in the case of a paid event or service).',
                  },
                ].map(({ color, label, desc }, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className={`w-7 h-7 ${color} rounded-full flex items-center justify-center shrink-0 mt-0.5`}>
                      <span className="text-white text-xs font-bold">{i + 1}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-white">{label}:</span>
                      <span className="text-gray-300"> {desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                <p className="text-orange-200">
                  <span className="font-semibold">Note:</span> Staff reserve the right to skip steps
                  and act immediately in cases of severe violations.
                </p>
              </div>
            </div>
          </section>

          {/* Reporting */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Reporting
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-4">
              <p>
                If you are subject to or witness unacceptable behavior, or have any other concerns,
                please contact the staff team as soon as possible. Please include as much detail as
                possible, such as screenshots or descriptions of the incident and any relevant
                context.
              </p>
              <div className="grid gap-3">
                <div className="flex items-center gap-4">
                  <div>
                    <span className="font-semibold text-white">Email: </span>
                    <a
                      href="mailto:contact@wackywizards.org"
                      className="text-blue-400 hover:text-blue-300 underline transition-colors"
                    >
                      contact@wackywizards.org
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <span className="font-semibold text-white">Discord: </span>
                    <a
                      href="https://www.wackywizards.org/discord"
                      className="text-blue-400 hover:text-blue-300 underline transition-colors"
                    >
                      Support Server
                    </a>
                  </div>
                </div>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <p className="text-blue-200">
                  <span className="font-semibold">Response Time:</span> You can expect an
                  acknowledgment within 48 hours and a resolution or status update within 7 days.
                </p>
              </div>
              <p>
                Staff members are also available to help community members engage with local law
                enforcement or to otherwise help those experiencing unacceptable behavior feel safe.
              </p>
            </div>
          </section>

          {/* Appeals */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Appeals
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-4">
              <p>
                If you believe a moderation decision was made in error, you may appeal by emailing{' '}
                <a
                  href="mailto:contact@wackywizards.org"
                  className="text-blue-400 hover:text-blue-300 underline transition-colors"
                >
                  contact@wackywizards.org
                </a>{' '}
                with the subject line{' '}
                <span className="font-semibold text-white">&quot;Code of Conduct Appeal&quot;</span>
                . Appeals will be reviewed by a staff member not involved in the original decision.
              </p>
            </div>
          </section>

          {/* Scope */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Scope
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-4">
              <p>
                This Code of Conduct applies in all community spaces, including but not limited to:
              </p>
              <div className="grid gap-3">
                {[
                  'Online platforms (chat servers, forums, social media, mailing lists)',
                  'Project repositories and issue trackers',
                  'Community events, meetups, and conferences (in-person or virtual)',
                  'One-on-one communications pertaining to community business',
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <span className="text-white mr-3 mt-0.5">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <p>
                This Code of Conduct and its related procedures also apply to unacceptable behavior
                occurring outside the scope of community activities when such behavior has the
                potential to adversely affect the safety and well-being of community members.
              </p>
            </div>
          </section>

          {/* Review */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Annual Review
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-4">
              <p>
                This Code of Conduct is reviewed annually to ensure it remains relevant and
                effective. Community members are welcome to submit feedback or suggestions at any
                time to{' '}
                <a
                  href="mailto:contact@wackywizards.org"
                  className="text-blue-400 hover:text-blue-300 underline transition-colors"
                >
                  contact@wackywizards.org
                </a>
                .
              </p>
            </div>
          </section>

          {/* Credits */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Credits
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-4">
              <p>
                The Citizen Code of Conduct is distributed by Stumptown Syndicate under a Creative
                Commons Attribution-ShareAlike license. Portions of text derived from the Django
                Code of Conduct and the Geek Feminism Anti-Harassment Policy. Updates and edits for the Wacky Wizards community by kelliedev.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
