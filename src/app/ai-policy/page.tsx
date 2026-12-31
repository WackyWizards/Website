import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'AI Policy',
  description:
    'Our AI Policy outlines how Wacky Wizards uses Artificial Intelligence within our organization.',
};

type SectionProps = {
  color: string;
  title: string;
  children: React.ReactNode;
};

function Section({ title, children }: SectionProps) {
  return (
    <section className="mb-12">
      <h2 className="text-3xl font-bold text-white mb-6 flex items-center">{title}</h2>

      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-4">
        {children}
      </div>
    </section>
  );
}

export default function AIPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white font-(family-name:--font-geist-sans) py-16">
      <div className="relative mx-auto max-w-4xl px-6 md:px-10 pt-6 md:pt-10">
        <header className="mb-12 text-center border-b border-white/10 pb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent mb-4">
            AI Policy
          </h1>

          <p className="text-base sm:text-lg text-gray-400">Last Updated: December 31st, 2026</p>
        </header>

        <div className="max-w-none text-gray-300">
          <div className="p-8 mb-8 text-center">
            <p className="text-xl leading-relaxed text-gray-200">
              This policy outlines how Wacky Wizards uses Artificial Intelligence within our
              organization. We believe AI is a useful tool for improving productivity, but it should
              never replace human creativity, judgment, or responsibility.
            </p>
          </div>

          <Section color="bg-blue-500" title="Our Philosophy">
            <p>Artificial Intelligence is a tool and not a replacement for our team.</p>

            <p>
              We use AI where it can improve efficiency or assist with repetitive tasks while
              ensuring that all important decisions, creative work, and final deliverables remain
              under human control and authorship.
            </p>

            <p>
              Technology should enhance human work, not replace it. We continue to be a human-first
              organization.
            </p>
          </Section>

          <Section color="bg-emerald-500" title="Software Development">
            <p>AI may be used to assist with:</p>

            <div className="grid gap-3">
              {[
                'Reviewing code for bugs or potential issues.',
                'Suggesting improvements to code structure, readability, and performance.',
                'Explaining programming concepts, APIs, or documentation.',
                'Helping developers research technical problems.',
                'Analyzing data to identify patterns or trends.',
                'Generating code snippets or templates based on user input.',
                'Generating documentation or code comments.',
                'Generating test cases or scenarios.',
              ].map((item) => (
                <div key={item} className="flex items-start">
                  <span className="text-white mr-3">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
              <p className="text-emerald-200 font-medium mb-2">Our Commitment</p>

              <div className="grid gap-2">
                {[
                  'The majority of our production code is written by hand.',
                  'Every AI-generated suggestion is reviewed, understood, and approved by a developer before being used.',
                  'AI never has authority to make production changes without human oversight.',
                ].map((item) => (
                  <div key={item} className="flex items-start">
                    <span className="text-emerald-300 mr-3">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <Section color="bg-purple-500" title="Artwork & Creative Content">
            <p>
              We <strong>do not</strong> use AI-generated artwork, textures, models, music, or other
              creative assets in our released products.
            </p>

            <p>AI may be used internally to assist with:</p>

            <div className="grid gap-3">
              {[
                'Brainstorming ideas',
                'Mood boards',
                'Concept exploration',
                'Early visual inspiration',
              ].map((item) => (
                <div key={item} className="flex items-start">
                  <span className="text-white mr-3">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <p>
              All assets included in our released software and services are created or appropriately
              licensed by humans.
            </p>
          </Section>

          <Section color="bg-amber-500" title="Writing & Communication">
            <p>AI may assist with:</p>

            <div className="grid gap-3">
              {[
                'Grammar and spelling',
                'Translation between languages',
                'Improving clarity and readability',
              ].map((item) => (
                <div key={item} className="flex items-start">
                  <span className="text-white mr-3">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <p>
              Our documentation, policies, announcements, and creative writing are authored and
              approved by members of our team.
            </p>
          </Section>

          <Section color="bg-red-500" title="Privacy & Confidentiality">
            <p>We aim to protect the privacy of our users and contributors.</p>

            <p>
              When using AI tools, we avoid submitting confidential or sensitive information to
              public AI services unless doing so is necessary, lawful, and consistent with our
              Privacy Policy.
            </p>
          </Section>

          <Section color="bg-green-500" title="Human Accountability">
            <p>AI does not make decisions on behalf of Wacky Wizards.</p>

            <p>
              Final responsibility for our software, moderation, policies, creative direction, and
              public communications always belongs to our team.
            </p>
          </Section>

          <Section color="bg-indigo-500" title="Transparency">
            <p>We believe transparency builds trust.</p>

            <p>
              If our use of AI changes in a meaningful way, we will update this policy accordingly.
            </p>
          </Section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">Contact Information</h2>

            <div className="bg-linear-to-r from-blue-500/10 to-emerald-500/10 backdrop-blur-sm border border-white/10 rounded-xl p-8">
              <p className="mb-6 text-lg">
                If you have any questions about this AI Policy or our use of Artificial
                Intelligence, please contact us:
              </p>

              <div className="space-y-4">
                <div className="flex items-center">
                  <div>
                    <span className="font-semibold text-white">Email:</span>
                    <a
                      href="mailto:contact@wackywizards.org"
                      className="text-blue-400 hover:text-blue-300 ml-1 underline transition-colors"
                    >
                      contact@wackywizards.org
                    </a>
                  </div>
                </div>

                <div className="flex items-center">
                  <div>
                    <span className="font-semibold text-white">Discord:</span>
                    <a
                      href="https://www.wackywizards.org/discord"
                      className="text-blue-400 hover:text-blue-300 ml-1 underline transition-colors"
                    >
                      Support Server
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
