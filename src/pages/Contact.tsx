import { useState } from 'react';
import { MapPin, Phone, Clock, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful submission for the demo
    alert(`Thank you ${formData.name}. We have received your appointment request and will contact you shortly to confirm.`);
    setFormData({ name: '', phone: '', date: '', message: '' });
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif italic text-slate-900 mb-4 tracking-tight">Contact & Book Appointment</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Schedule your consultation with Dr. Avinash Tank. We ensure a prompt response and convenient slot booking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Contact Information & Map */}
          <div className="space-y-8 lg:order-2">
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Clinic Details</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center mr-4">
                    <MapPin className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-lg">Address</p>
                    <p className="text-slate-600 mt-1 leading-relaxed">
                      3rd Floor, Shilp Arcade, <br />
                      Jodhpur Cross Rd, opp. Iconic Mall,<br />
                      Satellite, Ahmedabad, Gujarat 380015
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center mr-4">
                    <Clock className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-lg">Daily Timings</p>
                    <p className="text-slate-600 mt-1">Closes at 7:00 PM</p>
                    <p className="text-xs text-slate-500 mt-1">Please call to confirm specific operational hours.</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <a 
                    href="tel:08866020505" 
                    className="flex-1 flex items-center justify-center space-x-2 bg-slate-900 text-white px-6 py-3.5 rounded-xl font-medium hover:bg-slate-800 transition shadow-sm"
                  >
                    <Phone className="w-5 h-5" />
                    <span>088660 20505</span>
                  </a>
                  <a 
                    href="https://wa.me/918866020505" 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center space-x-2 bg-[#25D366] text-white px-6 py-3.5 rounded-xl font-medium hover:bg-[#20bd5a] transition shadow-sm"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="bg-white p-3 rounded-3xl shadow-sm border border-slate-100 overflow-hidden h-64 md:h-80">
               {/* 
                  Using standard iframe for Google Maps based on prompt address.
               */}
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.936551694902!2d72.51888497603612!3d23.026105379172605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b3a39e32f5f%3A0xe5f9b4c0e64c3915!2sShilp%20Arcade!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: '1.25rem' }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Clinic Location"
              ></iframe>
            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-slate-100 lg:order-1 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-sky-50 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
             
             <h3 className="text-3xl font-serif italic text-slate-900 mb-8 relative z-10">Request an Appointment</h3>
             
             <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Patient Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                    placeholder="e.g. John Doe"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                      placeholder="Your mobile number"
                    />
                  </div>
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium text-slate-700 mb-2">Preferred Date</label>
                    <input
                      type="date"
                      id="date"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all text-slate-700"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Brief Message or Symptoms</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 bg-sky-600 text-white px-8 py-4 rounded-xl font-bold tracking-wide hover:bg-sky-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 transition-all active:scale-[0.98]"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Submit Request
                </button>
             </form>

             <p className="text-center text-sm text-slate-500 mt-6">
                Appointments are subject to confirmation via phone call.
             </p>
          </div>

        </div>
      </div>
    </div>
  );
}
