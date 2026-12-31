import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Our privacy policy explains what data we collect, how we use it, and how you can control it across our services.',
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-slate-950 text-white font-(family-name:--font-geist-sans) py-16">
      <div className="relative mx-auto max-w-4xl px-6 md:px-10 pt-6 md:pt-10">
        <header className="mb-12 text-center border-b border-white/10 pb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-4">
            Privacy Policy
          </h1>
          <p className="text-base sm:text-lg text-gray-400">Last Updated: December 1st, 2026</p>
        </header>

        <div className="max-w-none text-gray-300">
          <div className="p-8 mb-8 text-center">
            <p className="text-xl leading-relaxed text-gray-200">
              We are committed to protecting your privacy and being transparent about how we handle
              your data. This policy explains what information we collect, why we collect it, how we
              use it, and your rights regarding your personal data when you use our services.
            </p>
          </div>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Information We Collect
            </h2>

            <div className="space-y-8">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4">
                  Discord Account Registration
                </h3>
                <p className="mb-4">
                  When you register through Discord with our backend services, we collect and store:
                </p>
                <ul className="space-y-2 text-gray-300">
                  {[
                    'Your Discord User ID (required for service functionality)',
                    'Your Discord username and any associated legacy identifiers',
                    'User statistics including XP, level, and unlocked perks',
                    'Server interaction data and timestamps',
                  ].map((item) => (
                    <li key={item} className="flex items-start">
                      <span className="text-white mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4">
                  Steam Account Registration
                </h3>
                <p className="mb-4">
                  When you register through Steam with our backend services, we collect and store:
                </p>
                <ul className="space-y-2 text-gray-300">
                  {[
                    'Your Steam ID (required for service functionality)',
                    'Your Steam profile name',
                    'In-game statistics including XP, level, and unlocked perks',
                    'Game session data and timestamps',
                  ].map((item) => (
                    <li key={item} className="flex items-start">
                      <span className="text-white mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Optional Linked Accounts</h3>
                <p className="mb-4">If you choose to link third-party accounts, we may collect:</p>
                <ul className="space-y-2 text-gray-300">
                  {[
                    'Third-party platform identifiers',
                    'Cross-platform metadata necessary for linked features',
                  ].map((item) => (
                    <li key={item} className="flex items-start">
                      <span className="text-white mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Legal Basis for Processing
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <p className="mb-4">We process your data based on the following legal grounds:</p>
              <div className="grid gap-4">
                {[
                  {
                    label: 'Contractual Necessity:',
                    text: 'Processing required to provide our gaming services',
                  },
                  {
                    label: 'Legitimate Interest:',
                    text: 'Improving service quality, security, and user experience',
                  },
                  {
                    label: 'Consent:',
                    text: 'Optional features like account linking and non-essential cookies (you can withdraw consent anytime)',
                  },
                  {
                    label: 'Legal Obligation:',
                    text: 'Compliance with applicable laws and regulations',
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start">
                    <span className="text-white mr-3 font-bold">•</span>
                    <div>
                      <span className="font-semibold text-white">{item.label}</span>
                      <span className="text-gray-300"> {item.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              How We Use Your Information
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="grid gap-3">
                {[
                  'Enable core gameplay features including leveling, XP tracking, and progression systems',
                  'Associate statistics and achievements with your account across platforms',
                  'Provide customer support and respond to your inquiries',
                  'Prevent fraud, abuse, and maintain service security',
                  'Analyze website usage patterns to improve our services and user experience',
                  'Monitor website performance and identify technical issues',
                  'Send important service updates and notifications',
                ].map((item) => (
                  <div key={item} className="flex items-start">
                    <span className="text-white mr-3">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Data Storage and Security
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-4">
              <p>
                Your registered user data is stored securely in a private database with restricted
                access controls.
              </p>
              <p>
                <span className="font-semibold text-white">Data Location:</span> Our primary data
                server is located in Helsinki, Finland. We use reputable hosting providers including
                Hetzner who maintain appropriate data protection standards.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              International Data Transfers
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <p className="mb-4">
                If you are located outside our primary server region, your data may be transferred
                internationally. We ensure adequate protection through:
              </p>
              <div className="grid gap-3">
                {[
                  'Standard Contractual Clauses (SCCs) with service providers',
                  'Adequacy decisions where applicable',
                  'Additional safeguards as required by local data protection laws',
                ].map((item) => (
                  <div key={item} className="flex items-start">
                    <span className="text-white mr-3">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">Data Sharing</h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-6">
              <p>
                We do not sell your personal data. We may share data only in these limited
                circumstances:
              </p>

              <div className="grid gap-4">
                {[
                  {
                    label: 'Service Providers:',
                    text: 'Trusted partners who help operate our services (hosting, analytics)',
                  },
                  {
                    label: 'Analytics Services:',
                    text: 'Website usage data may be shared with analytics providers based on your cookie preferences',
                  },
                  {
                    label: 'Legal Requirements:',
                    text: 'When required by law, court order, or to protect our rights',
                  },
                  {
                    label: 'Business Transfers:',
                    text: 'In case of merger, acquisition, or asset sale (with notice)',
                  },
                  {
                    label: 'Consent:',
                    text: 'When you explicitly agree to sharing for specific purposes',
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start">
                    <span className="text-white mr-3 font-bold">•</span>
                    <div>
                      <span className="font-semibold text-white">{item.label}</span>
                      <span className="text-gray-300"> {item.text}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="mb-4">
                  <span className="font-semibold text-white">Third-Party Services:</span> When you
                  use our website, some data may be shared with third-party services we use, based on your cookie preferences:
                </p>
                <div className="grid gap-3">
                  {[
                    {
                      label: 'Analytics Providers:',
                      text: 'If you consent to analytics cookies, usage data is shared for website performance measurement',
                    },
                    {
                      label: 'Hosting Providers:',
                      text: 'Technical data necessary for website operation (always required)',
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start">
                      <span className="text-white mr-3 font-bold">•</span>
                      <div>
                        <span className="font-semibold text-white">{item.label}</span>
                        <span className="text-gray-300"> {item.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">Data Retention</h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="grid gap-4">
                {[
                  {
                    label: 'Active Accounts:',
                    text: 'Data retained while your account is active and for 2 years after last activity',
                  },
                  {
                    label: 'Inactive Accounts:',
                    text: 'Automatically deleted after 3 years of inactivity',
                  },
                  {
                    label: 'Deleted Accounts:',
                    text: 'Permanently removed within 30 days of deletion request',
                  },
                  {
                    label: 'Cookie Preferences:',
                    text: 'Stored until you change them or clear your browser data',
                  },
                  {
                    label: 'Legal Hold:',
                    text: 'Some data may be retained longer if required by law or for legitimate business purposes',
                  },
                  {
                    label: 'Backup Systems:',
                    text: 'Data in backups is deleted according to our backup retention schedule (maximum 1 year)',
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start">
                    <span className="text-white mr-3 font-bold">•</span>
                    <div>
                      <span className="font-semibold text-white">{item.label}</span>
                      <span className="text-gray-300"> {item.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Linked Accounts
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-4">
              <p>
                Account linking is entirely optional and requires your explicit consent. When you
                link accounts, we can:
              </p>
              <div className="grid gap-3">
                {[
                  'Synchronize progress and statistics across platforms',
                  'Display unified cross-platform profiles',
                  'Enable cross-platform rewards and achievements',
                  'Provide enhanced social features',
                ].map((item) => (
                  <div key={item} className="flex items-start">
                    <span className="text-white mr-3">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <p>
                You can unlink accounts and request deletion of linked data at any time by
                contacting us.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Cookies and Tracking Technologies
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-6">
              <p>
                We use different types of cookies and tracking technologies to provide and improve
                our services. You have control over which cookies we use through our cookie consent
                banner. Only necessary cookies are enabled by default; optional cookies are only set
                if you provide explicit consent. You can change your preferences at any time using
                the banner or your browser settings.
              </p>

              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Cookie Categories</h3>

                <div className="space-y-6">
                  {[
                    {
                      title: 'Necessary Cookies',
                      intro:
                        'These cookies are essential for the website to function properly and cannot be disabled:',
                      items: [
                        'Session management and authentication',
                        'Security features and fraud prevention',
                        'Basic website functionality',
                        'Your cookie preferences',
                      ],
                    },
                    {
                      title: 'Analytics Cookies',
                      intro:
                        'These cookies help us understand how visitors interact with our website (requires your consent):',
                      items: [
                        'Pages visited and time spent on each page',
                        'How you arrived at our website (referral sources)',
                        'Your approximate geographic location (country/city level)',
                        'Device and browser information',
                        'User interactions and navigation patterns',
                      ],
                    },
                  ].map((category) => (
                    <div key={category.title} className="border border-white/10 rounded-lg p-4">
                      <h4 className="text-lg font-medium text-white mb-3">{category.title}</h4>
                      <p className="mb-3">{category.intro}</p>
                      <div className="grid gap-2">
                        {category.items.map((item) => (
                          <div key={item} className="flex items-start">
                            <span className="text-white mr-3">•</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  Managing Your Cookie Preferences
                </h3>
                <p className="mb-4">You can control your cookie preferences through:</p>
                <div className="grid gap-3">
                  {[
                    {
                      label: 'Cookie Banner:',
                      text: 'When you first visit our website, you can accept all, reject all, or customize your preferences',
                    },
                    {
                      label: 'Browser Settings:',
                      text: 'Most browsers allow you to control cookies through their settings',
                    },
                    {
                      label: 'Opt-out Tools:',
                      text: 'Some third-party services provide their own opt-out mechanisms',
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start">
                      <span className="text-white mr-3 font-bold">•</span>
                      <div>
                        <span className="font-semibold text-white">{item.label}</span>
                        <span className="text-gray-300"> {item.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mt-4">
                  <p className="text-yellow-200">
                    <span className="font-semibold">Note:</span> Disabling certain cookies may limit
                    website functionality and affect your user experience. Necessary cookies cannot
                    be disabled as they are essential for the website to function.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Third-Party Services</h3>
                <p className="mb-4">
                  When you consent to analytics or marketing cookies, we may use the following
                  third-party services:
                </p>
                <div className="grid gap-3">
                  {[
                    {
                      label: 'Google Analytics:',
                      text: 'For website analytics and user behavior insights',
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start">
                      <span className="text-white mr-3 font-bold">•</span>
                      <div>
                        <span className="font-semibold text-white">{item.label}</span>
                        <span className="text-gray-300"> {item.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 mb-2">
                  Each service has its own privacy policy governing how they handle your data. We
                  encourage you to review their policies:
                </p>
                <div className="grid gap-2">
                  {[
                    {
                      label: 'Google Analytics',
                      href: 'https://policies.google.com/privacy/partners',
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start">
                      <span className="text-white mr-3">•</span>
                      <span>
                        {item.label}:{' '}
                        <a
                          href={item.href}
                          className="text-blue-400 hover:text-blue-300 underline transition-colors"
                        >
                          {item.href}
                        </a>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Do Not Track</h3>
                <p>
                  Our website respects your cookie choices made through our consent banner. However,
                  we do not respond to Do Not Track (DNT) signals from browsers as there is no
                  universal standard for how to interpret these signals.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Children&apos;s Privacy
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-4">
              <p>
                Our services are not intended for children under 13 years of age. We do not
                knowingly collect personal information from children under 13. If we become aware
                that we have collected personal information from a child under 13, we will take
                steps to delete such information promptly.
              </p>
              <p>
                We comply with the Children&apos;s Online Privacy Protection Act (COPPA) and do not
                knowingly collect data from children under 13 in the United States.
              </p>
              <p>
                If you are a parent or guardian and believe your child has provided us with personal
                information, please contact us immediately.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              Your Privacy Rights
            </h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-6">
              <p>Depending on your location, you may have the following rights:</p>

              {[
                {
                  title: 'All Users',
                  items: [
                    'Request access to your personal data',
                    'Request correction of inaccurate data',
                    'Request deletion of your data',
                    'Withdraw consent for optional processing (including cookie preferences)',
                    'Change your cookie preferences at any time',
                  ],
                },
                {
                  title: 'EU/UK Users (GDPR)',
                  items: [
                    'Right to data portability',
                    'Right to restrict processing',
                    'Right to object to processing',
                    'Right to lodge complaints with supervisory authorities',
                  ],
                },
                {
                  title: 'California Users (CCPA)',
                  items: [
                    'Right to know what personal information is collected',
                    'Right to delete personal information',
                    'Right to opt-out of the sale of personal information',
                    'Right to non-discrimination for exercising privacy rights',
                  ],
                },
              ].map((group) => (
                <div key={group.title}>
                  <h3 className="text-xl font-semibold text-white mb-4">{group.title}</h3>
                  <div className="grid gap-3">
                    {group.items.map((item) => (
                      <div key={item} className="flex items-start">
                        <span className="text-white mr-3">•</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <p className="text-blue-200">
                  <span className="font-semibold">Response Time:</span> We will respond to privacy
                  requests within 30 days (or as required by applicable law).
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">Data Deletion</h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-4">
              <p>You can request data deletion through:</p>
              <div className="grid gap-3">
                {[
                  'Your account settings (self-service deletion)',
                  'Emailing us at the contact address below',
                  'Contacting us through Discord',
                ].map((item) => (
                  <div key={item} className="flex items-start">
                    <span className="text-white mr-3">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                <p className="text-green-200">
                  <span className="font-semibold">Processing Time:</span> Deletion requests are
                  processed within 14 days. Some data may be retained longer if required by law or
                  for legitimate business purposes (e.g., fraud prevention).
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">Policy Updates</h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-4">
              <p>
                We may update this privacy policy from time to time. When we make material changes,
                we will:
              </p>
              <div className="grid gap-3">
                {[
                  'Update the "Last Updated" date at the top of this policy',
                  'Notify users via our official discord server and in-service notifications.',
                  'Obtain new consent where required by law',
                ].map((item) => (
                  <div key={item} className="flex items-start">
                    <span className="text-white mr-3">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <p>
                Continued use of our services after policy updates constitutes acceptance of the
                revised policy.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">Contact Information</h2>
            <div className="bg-linear-to-r from-blue-500/10 to-emerald-500/10 backdrop-blur-sm border border-white/10 rounded-xl p-8">
              <p className="mb-6 text-lg">
                For questions, concerns, or requests regarding this privacy policy or your personal
                data, please contact us:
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

                <div className="flex items-center">
                  <div>
                    <span className="font-semibold text-white">Response Time:</span>
                    <span className="text-gray-300 ml-1">
                      We aim to respond within 48 hours for general inquiries and within 30 days for
                      formal privacy requests.
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-lg">
                <p className="text-sm text-gray-400">
                  Note: For privacy-related requests, we recommend using email for verification and
                  documentation purposes.
                </p>
              </div>
            </div>
          </section>

          <div className="border-t border-white/10 pt-8">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <p className="text-sm text-gray-400 text-center">
                By using our services, you agree to the terms outlined in this privacy policy. If
                you do not agree, please discontinue use of our services immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}