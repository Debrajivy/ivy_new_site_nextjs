
import React from 'react';
import { ChevronDown } from 'lucide-react';
import { homeFaqs } from '@/data/home-faqs';

// Native <details> so every answer is in the server HTML (crawlers and AI tools
// read it) while still opening and closing like an accordion.
const FAQ = () => {
  return (
    <section style={{marginTop:-20,marginBottom:20}} className="bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <h2 className="text-3xl font-bold">Have Questions About Ivy Pro School's Courses or Admissions?</h2>
          </div>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Get answers to common questions about our courses, teaching methodology, and support systems.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {homeFaqs.map((faq) => (
            <details key={faq.question} className="group border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-left font-semibold hover:underline [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="pb-4 text-sm text-gray-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
