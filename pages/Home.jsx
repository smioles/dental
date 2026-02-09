
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/40/1920/1080" 
            className="w-full h-full object-cover opacity-20"
            alt="Clinic interior"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              A Healthy Smile <br />
              <span className="text-cyan-600">Starts with Care.</span>
            </h1>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Experience modern dentistry with a personal touch. At Belleville Dental, we blend clinical expertise with a warm, compassionate environment to ensure your visit is comfortable and effective.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/contact" 
                className="bg-cyan-600 text-white px-8 py-4 rounded-full font-bold text-center hover:bg-cyan-700 transition-all shadow-xl hover:shadow-cyan-500/20 transform hover:-translate-y-1"
              >
                Schedule Appointment
              </Link>
              <Link 
                to="/services" 
                className="bg-white text-cyan-600 border-2 border-cyan-600 px-8 py-4 rounded-full font-bold text-center hover:bg-cyan-50 transition-all"
              >
                Explore Services
              </Link>
            </div>
            
            <div className="mt-12 flex items-center space-x-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i+10}/100/100`} className="w-10 h-10 rounded-full border-2 border-white" alt="Patient avatar" />
                ))}
              </div>
              <p className="text-sm text-slate-500 font-medium">
                <span className="text-slate-900 font-bold">500+</span> Happy patients this month
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center p-8 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-16 h-16 bg-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center text-2xl mb-6">
                <i className="fas fa-heartbeat"></i>
              </div>
              <h3 className="text-xl font-bold mb-4">Patient-Focused</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                We listen to your concerns and customize every treatment plan to fit your unique needs and comfort level.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-16 h-16 bg-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center text-2xl mb-6">
                <i className="fas fa-microscope"></i>
              </div>
              <h3 className="text-xl font-bold mb-4">Advanced Tech</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                From digital X-rays to gentle laser dentistry, we use the latest technology for precise and comfortable results.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-16 h-16 bg-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center text-2xl mb-6">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3 className="text-xl font-bold mb-4">Anxiety-Free</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                Dental anxiety is real. We offer gentle care and sedation options to ensure your visit is completely stress-free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services Preview */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-cyan-600 font-bold tracking-widest uppercase text-xs">Excellence in Care</span>
          <h2 className="text-4xl font-bold mt-4 mb-16">Comprehensive Dental Solutions</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {[
              { title: 'Family Dentistry', icon: 'fa-users', desc: 'Preventive care for all ages.' },
              { title: 'Cosmetic Design', icon: 'fa-sparkles', desc: 'Transform your smile with veneers.' },
              { title: 'Dental Implants', icon: 'fa-vial', desc: 'Permanent tooth replacement solutions.' },
              { title: 'Emergency Care', icon: 'fa-ambulance', desc: 'Urgent relief when you need it most.' },
            ].map((s, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group">
                <i className={`fas ${s.icon} text-cyan-500 text-2xl mb-6 group-hover:scale-110 transition-transform`}></i>
                <h4 className="font-bold text-lg mb-2">{s.title}</h4>
                <p className="text-slate-500 text-sm mb-6">{s.desc}</p>
                <Link to="/services" className="text-cyan-600 text-sm font-bold flex items-center group-hover:translate-x-1 transition-transform">
                  Learn More <i className="fas fa-arrow-right ml-2 text-xs"></i>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-cyan-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
          <i className="fas fa-tooth text-[300px] -mr-32 -mt-32"></i>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/10 backdrop-blur-md rounded-[40px] p-12 md:p-20 text-center border border-white/20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready for a brighter, healthier smile?</h2>
            <p className="text-cyan-50 text-xl mb-12 max-w-2xl mx-auto opacity-90 leading-relaxed">
              We're currently welcoming new patients of all ages. Join the Belleville Dental family today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link 
                to="/contact" 
                className="bg-white text-cyan-600 px-10 py-5 rounded-full font-bold text-lg hover:bg-slate-50 transition-all shadow-2xl shadow-black/10"
              >
                Book Your First Visit
              </Link>
              <a 
                href="tel:6135550123" 
                className="bg-transparent text-white border-2 border-white/30 px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center"
              >
                <i className="fas fa-phone mr-3"></i> (613) 555-0123
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
