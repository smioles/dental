
import React from 'react';

const About = () => {
  return (
    <div>
      {/* Philosophy */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-cyan-600 font-bold uppercase tracking-widest text-xs">Our Mission</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8">Modern Excellence, <br />Old-Fashioned Care.</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Belleville Dental was founded on a simple principle: every patient deserves high-quality, clinical excellence provided in a warm and inviting atmosphere. 
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                We understand that for many, a visit to the dentist can be stressful. That's why we've designed our clinic from the ground up to feel less like a clinical hospital and more like a supportive health center.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-3xl font-bold text-cyan-600">15+</h4>
                  <p className="text-sm text-slate-500 font-medium uppercase tracking-tighter">Years of Service</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-cyan-600">12k</h4>
                  <p className="text-sm text-slate-500 font-medium uppercase tracking-tighter">Happy Smiles</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img src="https://picsum.photos/seed/about1/800/800" className="rounded-[3rem] shadow-2xl relative z-10" alt="Dr. Belleville" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-cyan-100 rounded-full z-0"></div>
              <div className="absolute -top-6 -right-6 w-48 h-48 bg-slate-100 rounded-[2rem] z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-16">Meet Our Expert Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: 'Dr. Sarah Belleville', role: 'Lead Dentist', image: 'https://picsum.photos/seed/doc1/400/500' },
              { name: 'Dr. Marcus Chen', role: 'Oral Surgeon', image: 'https://picsum.photos/seed/doc2/400/500' },
              { name: 'Linda Robertson', role: 'Head Hygienist', image: 'https://picsum.photos/seed/doc3/400/500' }
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="relative overflow-hidden rounded-[2rem] mb-6">
                  <img src={member.image} className="w-full grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105" alt={member.name} />
                  <div className="absolute bottom-4 right-4 flex flex-col space-y-2 translate-y-20 group-hover:translate-y-0 transition-transform">
                    <button className="w-10 h-10 bg-white text-slate-800 rounded-full shadow-lg"><i className="fab fa-linkedin-in"></i></button>
                  </div>
                </div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-cyan-600 text-sm font-semibold uppercase tracking-widest">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Giving Back to Belleville</h2>
            <p className="text-slate-500 mb-12">
              We are proud supporters of local schools and sports teams. Every year, we provide complimentary screenings for underprivileged children in our community.
            </p>
            <img src="https://picsum.photos/seed/comm/1000/400" className="rounded-3xl shadow-xl border border-slate-100" alt="Community event" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
