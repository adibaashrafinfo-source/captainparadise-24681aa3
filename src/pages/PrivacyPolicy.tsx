const PrivacyPolicy = () => (
  <div className="min-h-screen pt-16">
    <section className="bg-primary text-primary-foreground py-16 px-4">
      <div className="container mx-auto text-center max-w-3xl">
        <h1 className="text-4xl font-bold font-serif mb-2">Privacy Policy</h1>
        <p className="text-primary-foreground/70">Last updated: January 2025</p>
      </div>
    </section>
    <section className="py-12 px-4">
      <div className="container mx-auto max-w-3xl prose prose-lg">
        <h2 className="font-serif text-foreground">Information We Collect</h2>
        <p className="text-muted-foreground">We collect information you provide directly, such as your name, email, phone number, and address when you make a purchase, submit an inquiry, or create an account.</p>
        <h2 className="font-serif text-foreground">How We Use Your Information</h2>
        <p className="text-muted-foreground">We use the information to process transactions, send order updates, respond to inquiries, improve our services, and send promotional communications (with your consent).</p>
        <h2 className="font-serif text-foreground">Data Security</h2>
        <p className="text-muted-foreground">We implement industry-standard security measures to protect your personal information, including encryption and secure server infrastructure.</p>
        <h2 className="font-serif text-foreground">Third-Party Services</h2>
        <p className="text-muted-foreground">We may use third-party services for payment processing, analytics, and communication. These services have their own privacy policies.</p>
        <h2 className="font-serif text-foreground">Contact Us</h2>
        <p className="text-muted-foreground">For privacy-related questions, please contact us at info@captaingroup.com.</p>
      </div>
    </section>
  </div>
);

export default PrivacyPolicy;
