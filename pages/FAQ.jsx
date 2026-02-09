
import React, { useState } from 'react';

const FAQS = [
  {
    q: "How often should I visit the dentist?",
    a: "For most patients, we recommend a checkup and professional cleaning every six months. This allows us to catch potential issues early when they are easiest to treat."
  },
  {
    q: "Do you accept my insurance?",
    a: "We work with most major insurance providers and offer direct billing (assignment of benefits) to make the process as seamless as possible for you."
  },
  {
    q: "What should I do in a dental emergency?",
    a: "Call us immediately at (613) 555-0123. If it's after hours, follow the prompts for our emergency triage line. We save time in our schedule every day for urgent cases."
  },
  {
    q: "I have dental anxiety. How can you help?",
    a: "You're not alone! We offer a judgment-free environment, gentle communication, 'stop' signals during procedures, and sedation options to ensure your comfort."
  },
  {
    q: "Are dental X-rays safe?",
    a: "Yes. We use modern digital X-rays which emit up to 90% less radiation than traditional film X-rays. They are essential for diagnosing issues that can't be seen by the naked eye."
  }
];

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Common Questions</h1>
          <p className="text-slate-500">Find answers to the most frequent inquiries from our patients.</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <button 
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-slate-800">{faq.q}</span>
                <i className={`fas fa-chevron-down text-cyan-500 transition-transform ${openIdx === i ? 'rotate-180' : ''}`}></i>
              </button>
              {openIdx === i && (
                <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-50 animate-in fade-in slide-in-from-top-2 duration-300">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-500 mb-4">Still have questions?</p>
          <a href="#/contact" className="text-cyan-600 font-bold hover:underline">Contact our front desk team &rarr;</a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
