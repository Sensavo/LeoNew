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
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground">
              <strong>Effective Date:</strong> 10.01.2024
            </p>
          </div>

          {/* Content */}
          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 lg:p-10">
            <p className="text-muted-foreground mb-8">
              Welcome to AIPCProtect.com (referred to as "the Website"). We value your privacy and are committed to protecting it. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our Website.
            </p>

            {/* Section 1 */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4">
                1. Information We Collect
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">1.1. Personal Data:</strong> We may collect personal data such as your name, email address, phone number, and payment information when you create an account, subscribe to services, or make a purchase.
                </p>
                <p>
                  <strong className="text-foreground">1.2. Automatically Collected Information:</strong> This includes IP addresses, browser types, referring URLs, device identifiers, and other technical data related to your use of our Website.
                </p>
                <p>
                  <strong className="text-foreground">1.3. Cookies:</strong> We use cookies and similar technologies to enhance user experience, analyze site traffic, and provide personalized content.
                </p>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4">
                2. How We Use Your Information
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">2.1. To Provide Services:</strong> We use your information to provide the services you request, process transactions, and manage accounts.
                </p>
                <p>
                  <strong className="text-foreground">2.2. Analytics and Improvements:</strong> Your information is used to analyze user behavior and improve our Website's features and services.
                </p>
                <p>
                  <strong className="text-foreground">2.3. Marketing:</strong> With your consent, we may use your contact information to send you promotional materials, newsletters, or information about special offers.
                </p>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4">
                3. Sharing Your Information
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">3.1. Third-Party Service Providers:</strong> We may share your information with service providers who help us operate the Website, such as payment processors, hosting providers, or analytics partners.
                </p>
                <p>
                  <strong className="text-foreground">3.2. Legal Compliance:</strong> We may disclose your information to comply with applicable laws, regulations, or legal processes, or in response to valid requests from government authorities.
                </p>
                <p>
                  <strong className="text-foreground">3.3. Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of the business assets.
                </p>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4">
                4. Security of Your Information
              </h2>
              <p className="text-muted-foreground">
                We implement reasonable technical, administrative, and physical safeguards to protect your information from unauthorized access, use, or disclosure.
              </p>
            </div>

            {/* Section 5 */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4">
                5. Your Privacy Rights
              </h2>
              <p className="text-muted-foreground">
                Depending on your location, you may have the right to access, correct, or delete your personal data. If you wish to exercise any of these rights, please contact us at <a href="mailto:privacy@aipcprotect.com" className="text-primary hover:underline">privacy@aipcprotect.com</a>.
              </p>
            </div>

            {/* Section 6 */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4">
                6. Changes to this Privacy Policy
              </h2>
              <p className="text-muted-foreground">
                We may update this Privacy Policy from time to time. Any changes will be posted on this page, so please review it periodically.
              </p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="text-xl font-bold text-foreground mb-4">
                7. Contact Us
              </h2>
              <p className="text-muted-foreground">
                If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@aipcprotect.com" className="text-primary hover:underline">privacy@aipcprotect.com</a>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPage;
