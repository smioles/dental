
import React, { useState } from 'react';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', phone: '', message: '' });
      alert("Thank you! Your request has been received. Our team will contact you shortly.");
    }, 1500);
  };

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info Side */}
          <div>
            <span className="text-cyan-600 font-bold uppercase tracking-widest text-xs">Contact Us</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-8 mt-4">Get In Touch</h1>
            <p className="text-slate-500 text-lg mb-12 leading-relaxed">
              We're here to answer any questions you have. Whether you're a new patient looking to book your first visit or a returning one with a specific query, our friendly team is ready to help.
            </p>

            <div className="space-y-10">
              <div className="flex items-start space-x-6">
                <div className="bg-cyan-100 text-cyan-600 p-4 rounded-2xl">
                  <i className="fas fa-map-marked-alt text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Location</h4>
                  <p className="text-slate-500">123 Dental Lane, Belleville, ON K8N 1A1</p>
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-cyan-600 text-sm font-bold mt-2 inline-block hover:underline">
                    Get Directions <i className="fas fa-external-link-alt ml-1 text-[10px]"></i>
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-cyan-100 text-cyan-600 p-4 rounded-2xl">
                  <i className="fas fa-phone-alt text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone Number</h4>
                  <p className="text-slate-500">Office: (613) 555-0123</p>
                  <p className="text-slate-500">Emergencies: (613) 555-9999</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-cyan-100 text-cyan-600 p-4 rounded-2xl">
                  <i className="fas fa-envelope text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email Address</h4>
                  <p className="text-slate-500">care@bellevilledental.ca</p>
                  <p className="text-slate-400 text-sm mt-1">We typically respond within 24 hours.</p>
                </div>
              </div>
            </div>

            <div className="mt-16 bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <h4 className="font-bold mb-4">Patient Parking</h4>
              <p className="text-slate-500 text-sm">
                Complimentary parking is available for all patients at the rear of the building. Accessible spots are located directly in front of the main entrance.
              </p>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100 relative">
            <h3 className="text-2xl font-bold mb-8">Request an Appointment</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all" 
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    value={formState.phone}
                    onChange={(e) => setFormState({...formState, phone: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all" 
                    placeholder="(613) 555-0100"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all" 
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">How can we help?</label>
                <textarea 
                  rows={4} 
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all resize-none" 
                  placeholder="Tell us about your concern or requested service..."
                ></textarea>
              </div>

              <div className="bg-cyan-50 p-4 rounded-xl text-xs text-cyan-800 leading-relaxed mb-6">
                <i className="fas fa-shield-alt mr-2"></i>
                Your health information is confidential. We comply with all privacy regulations to ensure your data remains secure.
              </div>

              <button 
                type="submit" 
                disabled={submitted}
                className="w-full bg-cyan-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-cyan-700 transition-all flex items-center justify-center space-x-2 disabled:opacity-70"
              >
                {submitted ? (
                  <>
                    <i className="fas fa-circle-notch animate-spin"></i>
                    <span>Sending Request...</span>
                  </>
                ) : (
                  <>
                    <i className="fas fa-calendar-check"></i>
                    <span>Confirm Request</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
