import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Shield, Lock, Eye, FileText, Bell, Mail } from 'lucide-react';

const PrivacyPage = () => {
  const sections = [
    {
      id: 1,
      title: "Information We Collect",
      icon: FileText,
      items: [
        {
          label: "Personal Data",
          text: "We may collect personal data such as your name, email address, phone number, and payment information when you create an account, subscribe to services, or make a purchase."
        },
        {
          label: "Automatically Collected Information",
          text: "This includes IP addresses, browser types, referring URLs, device identifiers, and other technical data related to your use of our Website."
        },
        {
          label: "Cookies",
          text: "We use cookies and similar technologies to enhance user experience, analyze site traffic, and provide personalized content."
        }
      ]
    },
    {
      id: 2,
      title: "How We Use Your Information",
      icon: Eye,
      items: [
        {
          label: "To Provide Services",
          text: "We use your information to provide the services you request, process transactions, and manage accounts."
        },
        {
          label: "Analytics and Improvements",
          text: "Your information is used to analyze user behavior and improve our Website's features and services."
        },
        {
          label: "Marketing",
          text: "With your consent, we may use your contact information to send you promotional materials, newsletters, or information about special offers."
        }
      ]
    },
    {
      id: 3,
      title: "Sharing Your Information",
      icon: Shield,
      items: [
        {
          label: "Third-Party Service Providers",
          text: "We may share your information with service providers who help us operate the Website, such as payment processors, hosting providers, or analytics partners."
        },
        {
          label: "Legal Compliance",
          text: "We may disclose your information to comply with applicable laws, regulations, or legal processes, or in response to valid requests from government authorities."
        },
        {
          label: "Business Transfers",
          text: "In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of the business assets."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="relative pt-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 gradient-bg" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Lock className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Your Privacy Matters</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Privacy <span className="text-primary">Policy</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4">
              Welcome to AIPCProtect.com. We value your privacy and are committed to protecting it. This Privacy Policy explains how we collect, use, disclose, and safeguard your information.
            </p>
            
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Effective Date:</strong> 10.01.2024
            </p>
          </div>

          {/* Main Sections */}
          <div className="space-y-8 mb-16">
            {sections.map((section) => (
              <div 
                key={section.id}
                className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20">
                    <section.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold">
                    {section.id}. {section.title}
                  </h2>
                </div>
                
                <div className="space-y-4 pl-0 sm:pl-16">
                  {section.items.map((item, idx) => (
                    <div key={idx} className="group">
                      <p className="text-muted-foreground">
                        <span className="text-primary font-medium">{section.id}.{idx + 1}.</span>{' '}
                        <strong className="text-foreground">{item.label}:</strong>{' '}
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional Sections */}
          <div className="grid sm:grid-cols-2 gap-6 mb-16">
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/20">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold">4. Security of Your Information</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                We implement reasonable technical, administrative, and physical safeguards to protect your information from unauthorized access, use, or disclosure.
              </p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/20">
                  <Lock className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold">5. Your Privacy Rights</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Depending on your location, you may have the right to access, correct, or delete your personal data. Contact us to exercise these rights.
              </p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/20">
                  <Bell className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold">6. Changes to this Policy</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                We may update this Privacy Policy from time to time. Any changes will be posted on this page, so please review it periodically.
              </p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/20">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold">7. Contact Us</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                If you have any questions about this Privacy Policy, please contact us at{' '}
                <a href="mailto:privacy@aipcprotect.com" className="text-primary hover:underline">
                  privacy@aipcprotect.com
                </a>
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border border-primary/20 rounded-2xl p-8 sm:p-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Questions About Your <span className="text-primary">Privacy</span>?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Our team is here to help you understand how we protect your data.
            </p>
            <a 
              href="mailto:privacy@aipcprotect.com"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-full transition-colors"
            >
              <Mail className="w-5 h-5" />
              Contact Privacy Team
            </a>
          </div>
          
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PrivacyPage;
