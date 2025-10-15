'use client';

export function TermsPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="mb-8">Terms of Service</h1>

        <div className="prose prose-gray max-w-none space-y-6">
          <section>
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using BlueCircuit's website and services, you accept and agree to be bound by
              the terms and provisions of this agreement. If you do not agree to these terms, please do not
              use our services.
            </p>
          </section>

          <section>
            <h2>2. Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials on BlueCircuit's website
              for personal, non-commercial transitory viewing only. This is the grant of a license, not a
              transfer of title.
            </p>
            <p>Under this license you may not:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose</li>
              <li>Attempt to decompile or reverse engineer any software</li>
              <li>Remove any copyright or proprietary notations</li>
            </ul>
          </section>

          <section>
            <h2>3. Product Information</h2>
            <p>
              We strive to provide accurate product descriptions and pricing. However, we do not warrant that
              product descriptions, pricing, or other content is accurate, complete, reliable, current, or
              error-free.
            </p>
          </section>

          <section>
            <h2>4. Pricing and Payment</h2>
            <p>
              All prices are subject to change without notice. We reserve the right to refuse or cancel any
              order for any reason, including errors in pricing or product information. Payment must be
              received before orders are processed.
            </p>
          </section>

          <section>
            <h2>5. Shipping and Delivery</h2>
            <p>
              We aim to ship all orders within 1-2 business days. Delivery times may vary based on your
              location. BlueCircuit is not responsible for delays caused by shipping carriers or customs.
            </p>
          </section>

          <section>
            <h2>6. Warranties and Disclaimers</h2>
            <p>
              Products are sold with manufacturer warranties where applicable. BlueCircuit makes no additional
              warranties beyond those provided by manufacturers. All products are provided "as is" without any
              warranty of merchantability or fitness for a particular purpose.
            </p>
          </section>

          <section>
            <h2>7. Limitation of Liability</h2>
            <p>
              In no event shall BlueCircuit or its suppliers be liable for any damages (including, without
              limitation, damages for loss of data or profit, or due to business interruption) arising out of
              the use or inability to use our products or services.
            </p>
          </section>

          <section>
            <h2>8. Account Terms</h2>
            <p>
              You are responsible for maintaining the confidentiality of your account and password. You agree
              to accept responsibility for all activities that occur under your account.
            </p>
          </section>

          <section>
            <h2>9. Prohibited Uses</h2>
            <p>You may not use our site:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>In any way that violates any applicable law or regulation</li>
              <li>To transmit any harmful or malicious code</li>
              <li>To impersonate or attempt to impersonate BlueCircuit or its employees</li>
              <li>To engage in any automated use of the system</li>
            </ul>
          </section>

          <section>
            <h2>10. Governing Law</h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of the State of
              California, without regard to its conflict of law provisions.
            </p>
          </section>

          <section>
            <h2>11. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Changes will be effective immediately
              upon posting to the website. Your continued use of the service after changes constitutes
              acceptance of the modified terms.
            </p>
          </section>

          <section>
            <h2>12. Contact Information</h2>
            <p>
              For questions about these Terms of Service, please contact us at:
              <br />
              Email: legal@bluecircuit.com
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
