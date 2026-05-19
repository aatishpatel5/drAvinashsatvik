import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#F1F5F9] border-t border-slate-200 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Dr. Avinash Tank</h3>
            <p className="text-slate-600 text-sm leading-relaxed max-w-xs">
              Leading Gastroenterologist & Surgeon in Ahmedabad, dedicated to providing advanced and compassionate care for digestive health.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-sky-500 flex-shrink-0 mt-0.5" />
                <span>3rd Floor, Shilp Arcade, Jodhpur Cross Rd, opp. Iconic Mall, Satellite, Ahmedabad, Gujarat 380015</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-sky-500 flex-shrink-0" />
                <a href="tel:08866020505" className="hover:text-sky-700 font-bold transition">088660 20505</a>
              </li>
              <li className="flex items-center">
                <Clock className="w-5 h-5 mr-3 text-sky-500 flex-shrink-0" />
                <span className="text-sky-700 font-bold">Closes at 7:00 PM</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm font-semibold text-slate-700">
              <li><a href="/" className="hover:text-sky-600 transition">Home</a></li>
              <li><a href="/about" className="hover:text-sky-600 transition">About Us</a></li>
              <li><a href="/treatments" className="hover:text-sky-600 transition">Treatments & Services</a></li>
              <li><a href="/testimonials" className="hover:text-sky-600 transition">Patient Testimonials</a></li>
              <li><a href="/contact" className="hover:text-sky-600 transition">Contact & Book</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Dr. Avinash Tank. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-slate-700 transition">Privacy Policy</a>
            <a href="#" className="hover:text-slate-700 transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
