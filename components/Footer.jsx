
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-cyan-600 p-2 rounded-lg">
                <i className="fas fa-tooth text-white text-xl"></i>
              </div>
              <span className="text-xl font-bold text-white font-serif">Belleville Dental</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Modern, patient-focused dental care providing excellence in oral health for families in Belleville and the surrounding area.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-600 transition-colors">
                <i className="fab fa-facebook-f text-sm"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-600 transition-colors">
                <i className="fab fa-instagram text-sm"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-600 transition-colors">
                <i className="fab fa-linkedin-in text-sm"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Navigation</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/services" className="hover:text-cyan-400 transition-colors">Our Services</Link></li>
              <li><Link to="/education" className="hover:text-cyan-400 transition-colors">Patient Education</Link></li>
              <li><Link to="/about" className="hover:text-cyan-400 transition-colors">Meet the Team</Link></li>
              <li><Link to="/faqs" className="hover:text-cyan-400 transition-colors">Common Questions</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-400 transition-colors">Appointment Booking</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <i className="fas fa-map-marker-alt text-cyan-500 mt-1"></i>
                <span>123 Dental Lane,<br />Belleville, ON K8N 1A1</span>
              </li>
              <li className="flex items-center space-x-3">
                <i className="fas fa-phone text-cyan-500"></i>
                <span>(613) 555-0123</span>
              </li>
              <li className="flex items-center space-x-3">
                <i className="fas fa-envelope text-cyan-500"></i>
                <span>care@bellevilledental.ca</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Clinic Hours</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between"><span>Mon - Thu</span> <span className="text-white">8:00 AM - 7:00 PM</span></li>
              <li className="flex justify-between"><span>Friday</span> <span className="text-white">8:00 AM - 4:00 PM</span></li>
              <li className="flex justify-between"><span>Saturday</span> <span className="text-white">9:00 AM - 2:00 PM</span></li>
              <li className="flex justify-between"><span>Sunday</span> <span className="text-red-400">Closed</span></li>
            </ul>
            <div className="mt-6 p-3 bg-slate-800 rounded-lg border border-slate-700">
              <p className="text-xs italic">After-hours emergency? Please call our urgent care line.</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs">
          <p>&copy; {new Date().getFullYear()} Belleville Dental. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
