import { useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Design Philosophy: Modern Minimalist with Purple Accent
 * - Clean, spacious layout with generous whitespace
 * - Purple accent line on section headings for visual hierarchy
 * - Mobile-optimized for WebView integration
 * - Sticky header for easy navigation
 * - Soft shadows and subtle depth
 */

interface Section {
  id: string;
  title: string;
  content: string[];
}

const sections: Section[] = [
  {
    id: "overview",
    title: "Terms and Conditions Overview",
    content: [
      "Welcome to Audio Enhancer (\"App\", \"we\", \"us\", or \"our\"). These Terms and Conditions (\"Terms\") govern your use of our mobile application and related services. By downloading, installing, or using the Audio Enhancer app, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use the App.",
      "We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to the App. Your continued use of the App following the posting of revised Terms means that you accept and agree to the changes.",
    ],
  },
  {
    id: "audio-processing",
    title: "Audio Processing and Enhancement",
    content: [
      "Audio Enhancer provides audio enhancement services that allow you to clean, improve, and optimize audio files. You may upload audio files from your device or record audio directly through the App. The App will process your audio and provide enhanced versions for download.",
      "You retain all rights to your original audio files. By submitting audio to our service, you grant us a limited license to process and enhance your audio for the purpose of providing the service. We do not claim ownership of your audio files.",
      "Audio processing may take time depending on file size and processing complexity. We do not guarantee specific enhancement results, as audio quality depends on the original file quality and the enhancement algorithms applied.",
      "You are solely responsible for ensuring that any audio you upload does not violate any third-party rights, including copyright, trademark, or privacy rights. You must have the legal right to upload and process any audio through our service.",
    ],
  },
  {
    id: "admob-ads",
    title: "Advertising and AdMob",
    content: [
      "The Audio Enhancer app displays advertisements from Google AdMob and other advertising networks. These ads may be displayed while you use the App, including during audio processing and in the main interface.",
      "We do not control the content of advertisements displayed by third-party ad networks. Advertisements are provided by AdMob and other partners based on your interests and usage patterns. Clicking on advertisements may direct you to external websites or services.",
      "By using the App, you consent to the display of advertisements. You may see personalized ads based on your device information and usage data. If you wish to limit ad personalization, you can adjust your device's advertising settings.",
      "We are not responsible for the content, accuracy, or practices of third-party advertisers. Any interactions with advertisements are between you and the advertiser. We recommend reviewing the privacy policies of advertisers before clicking on their ads.",
    ],
  },
  {
    id: "in-app-purchases",
    title: "In-App Purchases and Google Play Billing",
    content: [
      "Audio Enhancer offers in-app purchases through Google Play Billing. These purchases may include premium features, advanced audio processing capabilities, ad-free experience, or additional processing credits.",
      "All in-app purchases are processed through Google Play. Your payment method, billing address, and purchase history are managed by Google. By making an in-app purchase, you agree to Google's terms and conditions for Google Play Billing.",
      "Prices for in-app purchases are displayed in your local currency and may vary by region. Prices may change at any time. We will notify you of significant price changes before charging your payment method.",
      "All in-app purchases are final and non-refundable, except as required by applicable law. If you believe you were charged in error, please contact us or Google Play support. Refund requests must be made within the timeframe specified by Google Play.",
      "You are responsible for all charges incurred through your Google Play account. Keep your account credentials secure and monitor your billing statements. If you notice unauthorized purchases, contact Google Play support immediately.",
    ],
  },
  {
    id: "user-responsibilities",
    title: "User Responsibilities and Conduct",
    content: [
      "You agree to use the App only for lawful purposes and in a way that does not infringe upon the rights of others or restrict their use and enjoyment of the App. Prohibited behavior includes: harassing or causing distress or inconvenience to any person; transmitting obscene or offensive content; disrupting the normal flow of dialogue within the App.",
      "You are responsible for maintaining the confidentiality of your account information and password. You agree to accept responsibility for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account.",
      "You agree not to reverse engineer, decompile, disassemble, or attempt to derive the source code of the App or any underlying technology. You may not modify, adapt, translate, or create derivative works based on the App.",
      "You agree not to use the App to process audio that is illegal, defamatory, obscene, or otherwise harmful. You are solely responsible for the audio content you process through the service.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy and Data Collection",
    content: [
      "Your use of the App is also governed by our Privacy Policy. Please review our Privacy Policy to understand our practices regarding the collection and use of your personal information.",
      "We collect certain data to provide and improve the App, including device information, usage statistics, and crash reports. This data helps us optimize performance and fix issues.",
      "Audio files you upload are processed on our servers. We maintain reasonable security measures to protect your data. However, no transmission over the internet is completely secure. We cannot guarantee absolute security of your information.",
      "We do not sell your personal information to third parties. However, we may share anonymized usage data with analytics partners and advertisers to improve our services.",
      "You have the right to request access to, correction of, or deletion of your personal data, subject to applicable laws. Contact us at the email address provided below to exercise these rights.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property Rights",
    content: [
      "The App, including all content, features, and functionality, is owned by Audio Enhancer, its licensors, or other providers of such material and is protected by copyright, trademark, and other intellectual property laws.",
      "You are granted a limited, non-exclusive, non-transferable license to use the App for your personal, non-commercial purposes. This license does not include the right to modify, copy, distribute, transmit, display, perform, reproduce, publish, license, create derivative works from, transfer, or sell any information, software, products, or services obtained from the App.",
      "The Audio Enhancer name, logo, and all related marks are trademarks of Audio Enhancer. You may not use these trademarks without our prior written permission.",
    ],
  },
  {
    id: "limitation-liability",
    title: "Limitation of Liability",
    content: [
      "To the fullest extent permitted by applicable law, Audio Enhancer shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to damages for loss of profits, goodwill, use, data, or other intangible losses, arising out of or in connection with your use of the App.",
      "Our total liability to you for all claims arising out of or relating to these Terms or the App shall not exceed the amount you have paid to us in the twelve months preceding the claim, or $100, whichever is greater.",
      "Some jurisdictions do not allow the exclusion of certain warranties or the limitation of liability for incidental or consequential damages, so some of the above limitations may not apply to you.",
    ],
  },
  {
    id: "disclaimer",
    title: "Disclaimer of Warranties",
    content: [
      "The App is provided \"as is\" and \"as available\" without warranties of any kind, either express or implied. We disclaim all warranties, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement.",
      "We do not warrant that the App will be uninterrupted, error-free, or free of harmful components. We do not warrant that audio enhancement results will meet your expectations or requirements.",
      "Your use of the App is at your sole risk. We are not responsible for any damage to your device, loss of data, or other consequences resulting from your use of the App.",
    ],
  },
  {
    id: "termination",
    title: "Termination",
    content: [
      "We may terminate or suspend your access to the App immediately, without prior notice or liability, for any reason, including if you breach these Terms.",
      "Upon termination, your right to use the App will immediately cease. We are not liable to you or any third party for any claims arising from or related to the termination of your access to the App.",
      "Sections of these Terms that by their nature should survive termination, including but not limited to Intellectual Property Rights, Limitation of Liability, and Disclaimer of Warranties, shall survive termination.",
    ],
  },
  {
    id: "contact",
    title: "Contact Information",
    content: [
      "If you have questions about these Terms and Conditions, please contact us at: support@audioenhancer.app",
      "We will respond to inquiries within a reasonable timeframe. Please provide detailed information about your question or concern to help us assist you more effectively.",
    ],
  },
];

export default function Home() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="container py-4 flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt="Audio Enhancer"
            className="h-10 w-10 object-contain"
          />
          <div>
            <h1 className="text-lg font-bold text-foreground" style={{ fontFamily: "Poppins" }}>
              Audio Enhancer
            </h1>
            <p className="text-xs text-muted-foreground">Terms & Conditions</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8 max-w-2xl">
        {/* Hero Section */}
        <div className="mb-12 fade-in">
          <div className="bg-secondary rounded-lg p-8 border border-border">
            <h2
              className="text-3xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Poppins" }}
            >
              Terms and Conditions
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              Please read these Terms and Conditions carefully before using the Audio Enhancer
              application. By accessing and using this App, you accept and agree to be bound by
              and abide by the terms and provision of this agreement.
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              Last updated: January 2025
            </p>
          </div>
        </div>

        {/* Table of Contents */}
        <div className="mb-12 fade-in">
          <h3
            className="text-lg font-semibold text-foreground mb-4"
            style={{ fontFamily: "Poppins" }}
          >
            Quick Navigation
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => {
                  const element = document.getElementById(section.id);
                  element?.scrollIntoView({ behavior: "smooth" });
                  setExpandedSection(section.id);
                }}
                className="text-left text-sm text-primary hover:text-primary/80 hover:underline transition-colors p-2 rounded hover:bg-secondary"
              >
                {section.title}
              </button>
            ))}
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          {sections.map((section, index) => (
            <div
              key={section.id}
              id={section.id}
              className="fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-start justify-between gap-4 p-4 rounded-lg border border-border hover:bg-secondary transition-colors group card-shadow"
              >
                <div className="text-left flex-1">
                  <h3
                    className="section-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors"
                    style={{ fontFamily: "Poppins" }}
                  >
                    {section.title}
                  </h3>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${
                    expandedSection === section.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Expanded Content */}
              {expandedSection === section.id && (
                <div className="mt-2 p-4 bg-secondary rounded-lg border border-border animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="space-y-4">
                    {section.content.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-foreground/90 leading-relaxed text-sm sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground fade-in">
          <p className="mb-2">
            By using Audio Enhancer, you acknowledge that you have read and agree to these Terms
            and Conditions.
          </p>
          <p>
            For questions or concerns, please contact us at{" "}
            <span className="text-primary font-medium">support@audioenhancer.app</span>
          </p>
        </div>
      </main>
    </div>
  );
}
