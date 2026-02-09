
import React from 'react';

const SERVICES_DATA = [
  {
    id: 'cleanings',
    title: 'Professional Cleanings & Prevention',
    description: 'Routine checkups and thorough cleanings to maintain your oral health foundation.',
    fullContent: 'Professional cleanings are the cornerstone of a healthy smile. Our hygienists use specialized tools to remove plaque and tartar that regular brushing misses, preventing gum disease and cavities.',
    icon: 'fa-broom',
    benefits: ['Prevents tooth loss', 'Brightens your smile', 'Freshens breath', 'Detects problems early'],
    expectations: {
      before: 'Complete a brief medical history update if anything has changed.',
      during: 'Gentle scaling to remove buildup, followed by professional polishing and a thorough exam by our dentist.',
      after: 'Your teeth will feel exceptionally clean! We will recommend the best home care routine tailored for you.'
    }
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry & Veneers',
    description: 'Enhance your natural beauty with whitening, bonding, and porcelain veneers.',
    fullContent: 'Cosmetic dentistry is about more than just looks; it\'s about confidence. We offer a range of solutions from simple whitening to transformative porcelain veneers.',
    icon: 'fa-magic',
    benefits: ['Boosts self-confidence', 'Fixes chips and cracks', 'Corrects misalignment visually', 'Stain-resistant options'],
    expectations: {
      before: 'A consultation to discuss your "smile goals" and take digital photos.',
      during: 'Minimal preparation of teeth (for veneers) and precise application of cosmetic materials.',
      after: 'A stunning, natural-looking smile that you\'ll be proud to show off.'
    }
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    description: 'The gold standard for replacing missing teeth permanently.',
    fullContent: 'Implants act as artificial tooth roots, providing a stable foundation for a natural-looking crown. Unlike dentures, they won\'t slip or click.',
    icon: 'fa-vial',
    benefits: ['Looks and feels natural', 'Prevents bone loss', 'Protects adjacent teeth', 'Built to last a lifetime'],
    expectations: {
      before: 'Advanced 3D imaging to assess bone density and plan placement.',
      during: 'A precise, surgical placement under local anesthesia or sedation for your comfort.',
      after: 'A healing period followed by the attachment of your custom-made crown.'
    }
  },
  {
    id: 'emergency',
    title: 'Emergency Dental Care',
    description: 'Immediate attention for toothaches, trauma, or broken teeth.',
    fullContent: 'Dental emergencies happen. We prioritize same-day appointments to get you out of pain and save your teeth.',
    icon: 'fa-plus-circle',
    benefits: ['Immediate pain relief', 'Saves damaged teeth', 'Prevents infection spread', 'Peace of mind'],
    expectations: {
      before: 'Call us immediately. We will provide first-aid instructions over the phone.',
      during: 'Triage to identify the source of pain and immediate intervention to stabilize the situation.',
      after: 'Follow-up care to ensure complete healing and permanent restoration.'
    }
  }
];

const Services = () => {
  return (
    <div className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Dental Services</h1>
          <p className="text-slate-600 leading-relaxed">
            From preventive care to complex restorative procedures, our team is equipped with the skills and technology to handle all your oral health needs under one roof.
          </p>
        </div>

        <div className="space-y-16">
          {SERVICES_DATA.map((service, index) => (
            <div 
              key={service.id} 
              className={`flex flex-col lg:flex-row items-center gap-12 bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-slate-100 ${
                index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="lg:w-1/2">
                <div className="inline-flex items-center space-x-2 text-cyan-600 font-bold mb-4">
                  <i className={`fas ${service.icon}`}></i>
                  <span className="uppercase tracking-widest text-xs">Service Spotlight</span>
                </div>
                <h2 className="text-3xl font-bold mb-6">{service.title}</h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {service.fullContent}
                </p>
                
                <div className="mb-8">
                  <h4 className="font-bold text-slate-900 mb-4">Key Benefits:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center text-sm text-slate-600">
                        <i className="fas fa-check-circle text-cyan-500 mr-2"></i>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-cyan-50 p-6 rounded-2xl border border-cyan-100">
                  <h4 className="font-bold text-cyan-800 mb-4 flex items-center">
                    <i className="fas fa-info-circle mr-2"></i> What to Expect
                  </h4>
                  <div className="space-y-4 text-sm text-cyan-900/80">
                    <p><strong>Before:</strong> {service.expectations.before}</p>
                    <p><strong>During:</strong> {service.expectations.during}</p>
                    <p><strong>After:</strong> {service.expectations.after}</p>
                  </div>
                </div>
              </div>
              
              <div className="lg:w-1/2 w-full">
                <img 
                  src={`https://picsum.photos/seed/${service.id}/800/600`} 
                  className="w-full h-auto rounded-[1.5rem] shadow-lg object-cover aspect-video"
                  alt={service.title}
                />
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-24 bg-slate-900 text-white p-12 rounded-[2rem] text-center">
          <h2 className="text-3xl font-bold mb-6">Can't find what you're looking for?</h2>
          <p className="text-slate-400 mb-10 max-w-2xl mx-auto">
            We provide a wide range of additional services including wisdom tooth extractions, root canals, and pediatric dentistry. 
            Contact us for a consultation.
          </p>
          <button className="bg-cyan-600 text-white px-10 py-4 rounded-full font-bold hover:bg-cyan-500 transition-all">
            Contact Specialist
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;
