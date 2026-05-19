import { Star, ArrowRight, Activity, Stethoscope, HeartPulse, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#F8FAFC] relative overflow-hidden">
        {/* Background Decorative Blob */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-sky-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-0 right-80 w-[400px] h-[400px] bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="max-w-2xl">
              <div className="flex items-center space-x-2 mb-6">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-700 bg-white px-3 py-1 rounded-full shadow-sm border border-slate-100">
                  4.7/5 Google Rating
                </span>
                <span className="text-xs text-slate-400 font-medium ml-2 uppercase tracking-widest hidden sm:inline">
                  • Top Rated in Ahmedabad
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-slate-900 leading-[1.1] mb-6 italic">
                Compassionate care for <span className="text-emerald-600 relative whitespace-nowrap">
                  <span className="relative z-10">Digestive Health.</span>
                  <span className="absolute bottom-0 left-0 w-full h-3 bg-sky-100 -rotate-2 z-0"></span>
                </span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl">
                Expert surgical and medical solutions for gallbladder, liver, and pancreas disorders with a focus on patient safety and hygiene.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <Link
                  to="/contact"
                  className="inline-flex justify-center items-center px-8 py-3.5 border border-transparent text-base font-semibold rounded-full shadow-md shadow-sky-100 text-white bg-sky-600 hover:bg-sky-700 transition-all hover:scale-[1.02]"
                >
                  Book an Appointment
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <a
                  href="tel:08866020505"
                  className="inline-flex justify-center items-center px-8 py-3.5 border-2 border-slate-200 text-base font-semibold rounded-full text-slate-700 bg-white hover:bg-slate-50 transition-all"
                >
                  Call Now: 088660 20505
                </a>
              </div>
              
              <div className="flex gap-4 mt-8 hidden sm:flex">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200"></div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-300"></div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-400"></div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-sky-600 flex items-center justify-center text-[10px] text-white font-bold">+1k</div>
                </div>
                <p className="text-sm text-slate-500 self-center ml-4">Trusted by <span className="font-bold text-slate-800">1,000+</span> patients across Gujarat</p>
              </div>

            </div>

            {/* Image Content - Seamless integration */}
            <div className="relative mx-auto lg:mx-0 w-full max-w-md">
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent z-10"></div>
                {/* 
                  NOTE: Using a placeholder image here representing the doctor. 
                  In a real scenario, this src would be replaced with the actual uploaded image path. 
                  The styling ensures it blends beautifully into the card UI.
                */}
                <img
                  src="drImg.webp"
                  alt="Dr. Avinash Tank"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-6 left-6 right-6 z-20">
                  <div className="backdrop-blur-md bg-white/90 p-4 rounded-xl shadow-lg border border-white/20">
                     <p className="font-bold text-slate-900 mb-1">Dr. Avinash Tank</p>
                     <p className="text-sm text-slate-600 font-medium">Gastroenterologist & Surgeon</p>
                  </div>
                </div>
              </div>
              
              {/* Decorative Elements around image */}
              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl animate-bounce-slow">
                <Activity className="w-8 h-8 text-sky-500" />
              </div>
              {/* <div className="absolute -bottom-8 -left-8 bg-white px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3">
                <div className="bg-emerald-100 p-2 rounded-full">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Extremely Hygienic</p>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mt-0.5">Patient verified</p>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* About Brief Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <h2 className="text-4xl font-serif italic text-slate-900 mb-6">Expertise You Can Trust</h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            Dr. Avinash Tank is a highly sought-after Gastroenterologist & Surgeon based in Ahmedabad. 
            With an unwavering commitment to patient well-being, he specializes in advanced treatments 
            and surgical interventions, ensuring the highest standards of medical care and clinic hygiene.
          </p>
          <Link to="/about" className="text-sky-600 font-semibold hover:text-sky-700 inline-flex items-center">
            Read Full Profile <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Key Treatments Overview */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif italic text-slate-900 mb-4">Core Treatments & Surgeries</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Providing advanced, minimally invasive surgical solutions for rapid recovery and optimal outcomes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Gallbladder Stone Surgery', icon: Stethoscope, desc: 'Advanced laparoscopic removal of gallbladder stones.' },
              { title: 'Liver Surgery', icon: Activity, desc: 'Comprehensive care and surgical treatments for liver conditions.' },
              { title: 'Pancreas Surgery', icon: HeartPulse, desc: 'Specialized interventions for pancreatic diseases.' },
              { title: 'Hernia Surgery', icon: Stethoscope, desc: 'Safe and effective repair surgeries for various types of hernias.' },
            ].map((treatment, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1 group">
                <div className="w-14 h-14 bg-sky-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sky-600 transition-colors">
                  <treatment.icon className="w-7 h-7 text-sky-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{treatment.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{treatment.desc}</p>
                <Link to="/treatments" className="text-sm font-semibold text-sky-600 flex items-center hover:text-sky-700">
                  Learn more <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-sky-600 rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,theme(colors.sky.400)_1px,transparent_1px)] bg-[length:24px_24px]"></div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif italic mb-6">Why Patients Choose Us</h2>
                <p className="text-sky-100 text-lg mb-8 leading-relaxed max-w-lg">
                  We believe in a patient-first approach, prioritizing absolute transparency, 
                  cutting-edge facilities, and an impeccably hygienic environment.
                </p>
                <ul className="space-y-4 mb-8 text-sky-50 font-medium">
                  <li className="flex items-center"><CheckCircle2 className="w-5 h-5 mr-3 text-emerald-400" /> Flawless 4.7/5 Google Review Rating</li>
                  <li className="flex items-center"><CheckCircle2 className="w-5 h-5 mr-3 text-emerald-400" /> Extremely hygienic clinic ambiance</li>
                  <li className="flex items-center"><CheckCircle2 className="w-5 h-5 mr-3 text-emerald-400" /> Polite, supportive & cooperative staff</li>
                  <li className="flex items-center"><CheckCircle2 className="w-5 h-5 mr-3 text-emerald-400" /> High success rates in advanced surgeries</li>
                </ul>
                <Link to="/testimonials" className="inline-flex items-center px-6 py-3 bg-white text-sky-700 font-bold rounded-full shadow-md hover:bg-sky-50 transition">
                  Read Patient Reviews
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 text-center">
                    <p className="text-4xl font-bold mb-2">4.7</p>
                    <div className="flex justify-center mb-2 text-amber-400">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <p className="text-sm font-semibold uppercase tracking-widest text-sky-100 mt-2">Google Average</p>
                 </div>
                 <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 text-center mt-8">
                    <CheckCircle2 className="w-8 h-8 mx-auto mb-3 text-emerald-400" />
                    <p className="text-xl font-bold mb-1">100%</p>
                    <p className="text-sm font-semibold uppercase tracking-widest text-sky-100 mt-2">Hygienic Focus</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
