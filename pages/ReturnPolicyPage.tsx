'use client';

export function ReturnPolicyPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="mb-8">Return Policy</h1>

        <div className="prose prose-gray max-w-none space-y-6">
          <section>
            <h2>Our Commitment</h2>
            <p>
              At BlueCircuit, we want you to be completely satisfied with your purchase. If you're not happy
              with your order, we're here to help with our straightforward return policy.
            </p>
          </section>

          <section>
            <h2>Return Window</h2>
            <p>
              You have <strong>30 days</strong> from the date of delivery to return most items for a full
              refund or exchange. The item must be in its original condition with all accessories,
              documentation, and packaging.
            </p>
          </section>

          <section>
            <h2>Eligible Items for Return</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Unopened phones and laptops in original packaging</li>
              <li>Accessories in unused condition with original packaging</li>
              <li>Items with manufacturer defects</li>
              <li>Wrong items shipped by error</li>
            </ul>
          </section>

          <section>
            <h2>Non-Returnable Items</h2>
            <p>The following items cannot be returned:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Opened software or digital products</li>
              <li>Items marked as "Final Sale"</li>
              <li>Gift cards</li>
              <li>Items damaged due to misuse or improper handling</li>
              <li>Items without proof of purchase</li>
            </ul>
          </section>

          <section>
            <h2>How to Return an Item</h2>
            <ol className="list-decimal pl-6 space-y-3">
              <li>
                <strong>Contact Us:</strong> Email us at returns@bluecircuit.com or call +1 (555) 123-4567
                to initiate a return. Please have your order number ready.
              </li>
              <li>
                <strong>Receive Authorization:</strong> We'll send you a Return Merchandise Authorization
                (RMA) number and return shipping instructions.
              </li>
              <li>
                <strong>Package the Item:</strong> Securely pack the item in its original packaging with all
                accessories and documentation.
              </li>
              <li>
                <strong>Ship the Return:</strong> Use the prepaid shipping label we provide (for defective
                items) or ship at your own cost (for other returns).
              </li>
            </ol>
          </section>

          <section>
            <h2>Refund Process</h2>
            <p>
              Once we receive your return, we'll inspect the item within 2-3 business days. If approved:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Refunds will be issued to your original payment method</li>
              <li>Processing time is typically 5-7 business days</li>
              <li>You'll receive an email confirmation once the refund is processed</li>
            </ul>
          </section>

          <section>
            <h2>Exchanges</h2>
            <p>
              If you'd like to exchange an item for a different model or color, please contact us. We'll help
              arrange the exchange at no additional cost, subject to product availability.
            </p>
          </section>

          <section>
            <h2>Shipping Costs</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Defective Items:</strong> We provide a prepaid return label at no cost to you
              </li>
              <li>
                <strong>Change of Mind:</strong> Return shipping costs are the customer's responsibility
              </li>
              <li>
                <strong>Wrong Item Shipped:</strong> We provide a prepaid return label and cover all costs
              </li>
            </ul>
          </section>

          <section>
            <h2>Damaged or Defective Items</h2>
            <p>
              If you receive a damaged or defective item, please contact us immediately. We may ask for photos
              of the damage. We'll arrange for a replacement or full refund, including return shipping costs.
            </p>
          </section>

          <section>
            <h2>Restocking Fee</h2>
            <p>
              A 15% restocking fee may apply to opened electronics returned for reasons other than defects.
              This fee helps cover the cost of testing and repackaging.
            </p>
          </section>

          <section>
            <h2>Contact Us</h2>
            <p>
              If you have questions about our return policy, please reach out:
              <br />
              Email: returns@bluecircuit.com
              <br />
              Phone: +1 (555) 123-4567
              <br />
              Hours: Monday-Friday, 9AM-6PM EST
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
