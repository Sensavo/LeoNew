import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
              Legal Information
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Privacy & Terms
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our commitment to protecting your privacy and ensuring transparent service terms
            </p>
          </div>

          {/* Privacy Policy Section */}
          <section className="mb-16">
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 lg:p-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-6">
                Privacy Policy
              </h2>
              <p className="text-muted-foreground mb-8 text-sm">
                <strong className="text-foreground">Effective Date:</strong> 10.01.2024
              </p>
              <p className="text-muted-foreground mb-8">
                Welcome to AIPCProtect.com (referred to as "the Website"). We value your privacy and are committed to protecting it. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our Website.
              </p>

              {/* Section 1 */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary text-sm font-bold">1</span>
                  Information We Collect
                </h3>
                <div className="space-y-4 pl-11">
                  <div className="bg-background/50 rounded-lg p-4 border border-border/50">
                    <p className="text-foreground font-medium mb-2">1.1. Personal Data</p>
                    <p className="text-muted-foreground text-sm">We may collect personal data such as your name, email address, phone number, and payment information when you create an account, subscribe to services, or make a purchase.</p>
                  </div>
                  <div className="bg-background/50 rounded-lg p-4 border border-border/50">
                    <p className="text-foreground font-medium mb-2">1.2. Automatically Collected Information</p>
                    <p className="text-muted-foreground text-sm">This includes IP addresses, browser types, referring URLs, device identifiers, and other technical data related to your use of our Website.</p>
                  </div>
                  <div className="bg-background/50 rounded-lg p-4 border border-border/50">
                    <p className="text-foreground font-medium mb-2">1.3. Cookies</p>
                    <p className="text-muted-foreground text-sm">We use cookies and similar technologies to enhance user experience, analyze site traffic, and provide personalized content.</p>
                  </div>
                </div>
              </div>

              {/* Section 2 */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary text-sm font-bold">2</span>
                  How We Use Your Information
                </h3>
                <div className="space-y-4 pl-11">
                  <div className="bg-background/50 rounded-lg p-4 border border-border/50">
                    <p className="text-foreground font-medium mb-2">2.1. To Provide Services</p>
                    <p className="text-muted-foreground text-sm">We use your information to provide the services you request, process transactions, and manage accounts.</p>
                  </div>
                  <div className="bg-background/50 rounded-lg p-4 border border-border/50">
                    <p className="text-foreground font-medium mb-2">2.2. Analytics and Improvements</p>
                    <p className="text-muted-foreground text-sm">Your information is used to analyze user behavior and improve our Website's features and services.</p>
                  </div>
                  <div className="bg-background/50 rounded-lg p-4 border border-border/50">
                    <p className="text-foreground font-medium mb-2">2.3. Marketing</p>
                    <p className="text-muted-foreground text-sm">With your consent, we may use your contact information to send you promotional materials, newsletters, or information about special offers.</p>
                  </div>
                </div>
              </div>

              {/* Section 3 */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary text-sm font-bold">3</span>
                  Sharing Your Information
                </h3>
                <div className="space-y-4 pl-11">
                  <div className="bg-background/50 rounded-lg p-4 border border-border/50">
                    <p className="text-foreground font-medium mb-2">3.1. Third-Party Service Providers</p>
                    <p className="text-muted-foreground text-sm">We may share your information with service providers who help us operate the Website, such as payment processors, hosting providers, or analytics partners.</p>
                  </div>
                  <div className="bg-background/50 rounded-lg p-4 border border-border/50">
                    <p className="text-foreground font-medium mb-2">3.2. Legal Compliance</p>
                    <p className="text-muted-foreground text-sm">We may disclose your information to comply with applicable laws, regulations, or legal processes, or in response to valid requests from government authorities.</p>
                  </div>
                  <div className="bg-background/50 rounded-lg p-4 border border-border/50">
                    <p className="text-foreground font-medium mb-2">3.3. Business Transfers</p>
                    <p className="text-muted-foreground text-sm">In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of the business assets.</p>
                  </div>
                </div>
              </div>

              {/* Section 4 */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary text-sm font-bold">4</span>
                  Security of Your Information
                </h3>
                <p className="text-muted-foreground pl-11">
                  We implement reasonable technical, administrative, and physical safeguards to protect your information from unauthorized access, use, or disclosure.
                </p>
              </div>

              {/* Section 5 */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary text-sm font-bold">5</span>
                  Your Privacy Rights
                </h3>
                <p className="text-muted-foreground pl-11">
                  Depending on your location, you may have the right to access, correct, or delete your personal data. If you wish to exercise any of these rights, please contact us at <a href="mailto:privacy@aipcprotect.com" className="text-primary hover:underline">privacy@aipcprotect.com</a>.
                </p>
              </div>

              {/* Section 6 */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary text-sm font-bold">6</span>
                  Changes to this Privacy Policy
                </h3>
                <p className="text-muted-foreground pl-11">
                  We may update this Privacy Policy from time to time. Any changes will be posted on this page, so please review it periodically.
                </p>
              </div>

              {/* Section 7 */}
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary text-sm font-bold">7</span>
                  Contact Us
                </h3>
                <p className="text-muted-foreground pl-11">
                  If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@aipcprotect.com" className="text-primary hover:underline">privacy@aipcprotect.com</a>
                </p>
              </div>
            </div>
          </section>

          {/* EULA Section */}
          <section className="mb-16">
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 lg:p-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-6">
                End-User License Agreement (EULA)
              </h2>
              <p className="text-muted-foreground mb-8 text-sm">
                <strong className="text-foreground">Effective Date:</strong> 10.01.2024
              </p>
              <p className="text-muted-foreground mb-8">
                This End-User License Agreement ("Agreement") is between you ("User") and AIPCProtect.com ("Provider"), governing the use of AIPCProtect's software and services (collectively referred to as "Software").
              </p>

              {/* EULA Sections */}
              <div className="space-y-6">
                <div className="border-l-2 border-primary/30 pl-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">1. Acceptance of Terms</h3>
                  <p className="text-muted-foreground text-sm">By downloading, installing, or using the Software, you agree to be bound by this Agreement.</p>
                </div>

                <div className="border-l-2 border-primary/30 pl-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">2. License Grant</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p><strong className="text-foreground/80">2.1. Scope:</strong> Provider grants User a limited, non-exclusive, non-transferable license to use the Software solely for personal or internal business purposes.</p>
                    <p><strong className="text-foreground/80">2.2. Restrictions:</strong> You may not modify, reverse-engineer, or create derivative works of the Software.</p>
                  </div>
                </div>

                <div className="border-l-2 border-primary/30 pl-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">3. Intellectual Property Rights</h3>
                  <p className="text-muted-foreground text-sm">All rights, titles, and interests in the Software, including intellectual property rights, belong to Provider.</p>
                </div>

                <div className="border-l-2 border-primary/30 pl-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">4. Updates and Modifications</h3>
                  <p className="text-muted-foreground text-sm">Provider may update, modify, or discontinue the Software at any time without prior notice.</p>
                </div>

                <div className="border-l-2 border-primary/30 pl-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">5. Disclaimer of Warranties</h3>
                  <p className="text-muted-foreground text-sm">The Software is provided "as is" and "as available." Provider disclaims all warranties, whether express, implied, or statutory, including any warranties of merchantability, fitness for a particular purpose, or non-infringement.</p>
                </div>

                <div className="border-l-2 border-primary/30 pl-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">6. Limitation of Liability</h3>
                  <p className="text-muted-foreground text-sm">Provider shall not be liable for any indirect, incidental, special, or consequential damages arising from the use or inability to use the Software.</p>
                </div>

                <div className="border-l-2 border-primary/30 pl-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">7. Governing Law</h3>
                  <p className="text-muted-foreground text-sm">This Agreement shall be governed by and construed in accordance with applicable laws.</p>
                </div>

                <div className="border-l-2 border-primary/30 pl-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">8. Termination</h3>
                  <p className="text-muted-foreground text-sm">Provider reserves the right to terminate this Agreement at any time if User breaches any terms.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Terms of Service Section */}
          <section className="mb-16">
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 lg:p-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-6">
                Terms of Service
              </h2>
              <p className="text-muted-foreground mb-8 text-sm">
                <strong className="text-foreground">Effective Date:</strong> 10.01.2024
              </p>

              {/* ToS Sections */}
              <div className="space-y-6">
                <div className="bg-background/50 rounded-xl p-5 border border-border/50">
                  <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-primary">§1</span> Acceptance of Terms
                  </h3>
                  <p className="text-muted-foreground text-sm">By accessing or using the Website, you agree to these Terms of Service ("Terms"), which may be updated by us from time to time. You are encouraged to review these Terms regularly.</p>
                </div>

                <div className="bg-background/50 rounded-xl p-5 border border-border/50">
                  <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-primary">§2</span> Services Provided
                  </h3>
                  <p className="text-muted-foreground text-sm">AIPCProtect.com provides software and related services aimed at improving security, privacy, and online safety.</p>
                </div>

                <div className="bg-background/50 rounded-xl p-5 border border-border/50">
                  <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-primary">§3</span> User Responsibilities
                  </h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p><strong className="text-foreground/80">3.1. Accurate Information:</strong> You agree to provide accurate and complete information when creating an account.</p>
                    <p><strong className="text-foreground/80">3.2. Prohibited Conduct:</strong> You shall not use the Website or its services for unlawful, fraudulent, or harmful activities.</p>
                  </div>
                </div>

                <div className="bg-background/50 rounded-xl p-5 border border-border/50">
                  <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-primary">§4</span> Fees and Payments
                  </h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p><strong className="text-foreground/80">4.1. Pricing:</strong> The pricing for services is displayed on the Website. By purchasing any service, you agree to pay the fees specified.</p>
                    <p><strong className="text-foreground/80">4.2. Payment Processing:</strong> Payments are processed through third-party service providers, and you agree to comply with their terms.</p>
                  </div>
                </div>

                <div className="bg-background/50 rounded-xl p-5 border border-border/50">
                  <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-primary">§5</span> Monetization and Affiliate Links
                  </h3>
                  <p className="text-muted-foreground text-sm">Please note that, to monetize our services, we may use affiliate links within the content. These links may generate a commission for us if you make a purchase through them.</p>
                </div>

                <div className="bg-background/50 rounded-xl p-5 border border-border/50">
                  <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-primary">§6</span> Disclaimers and Limitations of Liability
                  </h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p><strong className="text-foreground/80">6.1. No Warranty:</strong> We do not guarantee the accuracy, reliability, or completeness of the Website's content.</p>
                    <p><strong className="text-foreground/80">6.2. Limitation:</strong> We are not liable for any indirect, incidental, or consequential damages arising from your use of the Website or services.</p>
                  </div>
                </div>

                <div className="bg-background/50 rounded-xl p-5 border border-border/50">
                  <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-primary">§7</span> Termination
                  </h3>
                  <p className="text-muted-foreground text-sm">We reserve the right to terminate your access to the Website or any part thereof, at any time and for any reason, with or without notice.</p>
                </div>

                <div className="bg-background/50 rounded-xl p-5 border border-border/50">
                  <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-primary">§8</span> Governing Law
                  </h3>
                  <p className="text-muted-foreground text-sm">These Terms are governed by applicable laws, and you consent to the exclusive jurisdiction of the courts.</p>
                </div>

                <div className="bg-background/50 rounded-xl p-5 border border-border/50">
                  <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-primary">§9</span> Contact Us
                  </h3>
                  <p className="text-muted-foreground text-sm">For questions about these Terms, please contact us at <a href="mailto:privacy@aipcprotect.com" className="text-primary hover:underline">privacy@aipcprotect.com</a></p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact CTA */}
          <section className="text-center">
            <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border border-primary/20 rounded-2xl p-8 sm:p-10">
              <h2 className="text-xl sm:text-2xl font-bold mb-4">Have Questions?</h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                If you have any questions about our privacy practices or terms, we're here to help.
              </p>
              <a 
                href="mailto:privacy@aipcprotect.com"
                className="inline-flex items-center justify-center px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-full transition-colors"
              >
                Contact Privacy Team
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPage;
