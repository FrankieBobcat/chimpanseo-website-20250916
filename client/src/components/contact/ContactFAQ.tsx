interface FAQ {
  question: string;
  answer: string;
}

const ContactFAQ = () => {
  const faqs: FAQ[] = [
    {
      question: "How long does it take to see results from SEO?",
      answer: "SEO is a long-term strategy, and results typically begin to appear within 3-6 months. However, significant improvements in rankings and traffic often take 6-12 months, depending on your industry competition, website condition, and the strategies implemented."
    },
    {
      question: "Do you offer one-time services or only monthly retainers?",
      answer: "We offer both one-time services (like SEO audits or website optimization) and monthly retainers. Our monthly plans are recommended for ongoing SEO success, as search engine optimization requires consistent effort and adaptation to algorithm changes."
    },
    {
      question: "What makes ChimpanSEO different from other SEO agencies?",
      answer: "ChimpanSEO stands out through our data-driven approach, transparent reporting, and focus on measurable business outcomes rather than just rankings. We also provide comprehensive education to clients, ensuring you understand what we're doing and why it matters for your business."
    },
    {
      question: "Do you work with businesses in any industry?",
      answer: "Yes, we work with businesses across various industries. Our team has experience in e-commerce, healthcare, legal, SaaS, hospitality, education, and many other sectors. We tailor our strategies to your specific industry challenges and opportunities."
    },
    {
      question: "What information do you need to provide a quote?",
      answer: "To provide an accurate quote, we typically need information about your website, business goals, target audience, current SEO efforts, and competitive landscape. After our initial consultation, we'll conduct a preliminary analysis to develop a customized proposal for your business."
    }
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-text-black">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-text-gray">
            Have questions about working with us? Here are answers to some common questions.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold mb-3 text-text-black">{faq.question}</h3>
                <p className="text-text-gray">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFAQ;