import { Award, ShieldCheck, HeartPulse, Stethoscope } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-serif italic text-slate-900 mb-6 tracking-tight">About Dr. Avinash Tank</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Committed to excellence in gastrointestinal health through advanced surgical care, ethical practice, and deep patient empathy.
          </p>
        </div>

        {/* Content Section */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-10 lg:p-16 flex flex-col justify-center">
              <h2 className="text-3xl font-serif italic text-slate-900 mb-6">Expertise & Experience</h2>
              <div className="prose prose-slate prose-lg">
                <p className="mb-4 text-slate-600">
                  Dr. Avinash Tank is a distinguished Gastroenterologist and Surgeon based in Ahmedabad, Gujarat. With years of rigorous specialized training and extensive clinical experience, he has established himself as a trusted name in complex digestive, liver, and pancreatic disorders.
                </p>
                <p className="mb-4 text-slate-600">
                  His surgical proficiency covers a wide array of procedures including minimally invasive gallbladder stone removal, advanced hernia repairs, and critical liver and pancreatic surgeries. He combines state-of-the-art medical technology with proven surgical techniques to ensure optimal outomes and faster recovery times for his patients.
                </p>
                <p className="text-slate-600">
                  Beyond his surgical skills, Dr. Tank is highly regarded for his humble demeanor, giving every patient ample time to understand their diagnosis and treatment options.
                </p>
              </div>
            </div>
            <div className="bg-slate-100 relative min-h-[400px]">
              {/* Using placeholder, simulating a clinical setting or secondary profile photo */}
              <img 
                src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=800" 
                alt="Modern Clinic Setup" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-sky-900/10"></div>
            </div>
          </div>
        </div>

        {/* Philosophy & Environment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
            <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center mb-6">
              <HeartPulse className="w-7 h-7 text-sky-600" />
            </div>
            <h3 className="text-2xl font-serif italic text-slate-900 mb-4">Patient-Centric Philosophy</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              Patient care goes beyond the operating table. Dr. Tank's philosophy centers on transparent communication, ensuring patients and their families are fully informed and comfortable at every step of their healthcare journey.
            </p>
            <p className="text-slate-600 leading-relaxed">
              We believe in treating the person, not just the disease. Every treatment plan is uniquely tailored to the individual's specific health profile and lifestyle needs.
            </p>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
              <ShieldCheck className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-serif italic text-slate-900 mb-4">Modern & Hygienic Clinic</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              Located conveniently at Shilp Arcade in Satellite, our clinic infrastructure is designed to provide a calming, safe, and highly sterile environment.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Hygiene is our utmost priority. We maintain strict sanitization protocols that consistently earn high praise in patient reviews. Coupled with our polite and highly trained staff, we ensure a seamless and supportive visit every time.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
