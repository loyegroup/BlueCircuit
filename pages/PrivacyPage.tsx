'use client';

export function PrivacyPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="mb-8">Privacy Policy</h1>

        <div className="prose prose-gray max-w-none space-y-6">
          <section>
            <h2>1. Information We Collect</h2>
            <p>
              At BlueCircuit, we collect information that you provide directly to us when you create an account,
              make a purchase, or contact us. This may include your name, email address, shipping address, and
              payment information.
            </p>
          </section>

          <section>
            <h2>2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Process and fulfill your orders</li>
              <li>Send you order confirmations and shipping updates</li>
              <li>Respond to your questions and provide customer support</li>
              <li>Send you marketing communications (with your consent)</li>
              <li>Improve our products and services</li>
            </ul>
          </section>

          <section>
            <h2>3. Information Sharing</h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. We may share your
              information with trusted service providers who assist us in operating our website and conducting
              our business, as long as they agree to keep your information confidential.
            </p>
          </section>

          <section>
            <h2>4. Data Security</h2>
            <p>
              We implement appropriate security measures to protect your personal information from unauthorized
              access, alteration, disclosure, or destruction. However, no method of transmission over the
              internet is 100% secure.
            </p>
          </section>

          <section>
            <h2>5. Cookies</h2>
            <p>
              Our website uses cookies to enhance your browsing experience. You can choose to disable cookies
              through your browser settings, but this may affect the functionality of our website.
            </p>
          </section>

          <section>
            <h2>6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Opt-out of marketing communications</li>
            </ul>
          </section>

          <section>
            <h2>7. Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. We will notify you of any changes by posting
              the new policy on this page and updating the "Last Updated" date.
            </p>
          </section>

          <section>
            <h2>8. Contact Us</h2>
            <p>
              If you have any questions about this privacy policy, please contact us at:
              <br />
              Email: privacy@bluecircuit.com
              <br />
              Phone: +1 (555) 123-4567
            </p>
          </section>

          <p className="text-sm text-muted-foreground mt-12">
            Last Updated: October 15, 2025
          </p>
        </div>
      </div>
    </div>
  );
}
