import { useState } from 'react';
import { ChevronDown, ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const treatments = [
  {
    id: 'gallbladder',
    title: 'Gallbladder Stone Surgery',
    description: 'Advanced laparoscopic cholecystectomy for the safe and effective removal of symptomatic gallstones.',
    details: 'Gallstones can cause severe abdominal pain, nausea, and serious complications if left untreated. Dr. Tank utilizes minimally invasive laparoscopic techniques to remove the gallbladder. This advanced approach involves tiny incisions, leading to significantly less pain, minimal scarring, and a much faster recovery time allowing you to return to your normal life quickly.',
    benefits: ['Minimally invasive (laparoscopic)', 'Quick recovery time', 'Minimal scarring', 'Same day or next day discharge']
  },
  {
    id: 'liver',
    title: 'Liver Surgery & Treatments',
    description: 'Comprehensive evaluation and surgical management of benign and malignant liver conditions.',
    details: 'The liver is a complex organ requiring highly specialized care. We offer expert surgical interventions for liver cysts, tumors, abscesses, and complex hepatic-biliary disorders. Every case is approached with precise pre-operative planning and state-of-the-art surgical techniques to preserve maximum healthy tissue and ensure the best possible functional outcomes.',
    benefits: ['Expert diagnosis and staging', 'Advanced surgical techniques', 'Comprehensive post-op care', 'Multidisciplinary approach']
  },
  {
    id: 'pancreas',
    title: 'Pancreas Surgery',
    description: 'Specialized interventions for acute/chronic pancreatitis and pancreatic tumors.',
    details: 'Pancreatic surgery demands immense precision and expertise. Dr. Tank provides surgical management for complications of pancreatitis, benign pancreatic lesions, and complex resections for malignant conditions. Our goal is to relieve pain, manage complications, and provide curative surgical options with the highest safety standards.',
    benefits: ['Management of chronic pain', 'Precise tumor resections', 'State-of-the-art monitoring', 'Nutritional guidance post-surgery']
  },
  {
    id: 'hernia',
    title: 'Hernia Surgery',
    description: 'Safe and durable repair for inguinal, umbilical, incisional, and hiatal hernias.',
    details: 'A hernia occurs when an internal organ pushes through a weak spot in muscle or tissue. We specialize in tension-free mesh repairs using both traditional open and advanced laparoscopic methods, depending on what is best for the patient. Our techniques minimize recurrence rates and significantly reduce post-operative discomfort.',
    benefits: ['Laparoscopic and open options', 'Tension-free mesh repair', 'Low recurrence rate', 'Rapid return to daily activities']
  }
];

export default function Treatments() {
  const [openSection, setOpenSection] = useState<string>('gallbladder');

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif italic text-slate-900 mb-6 tracking-tight">Our Treatments & Services</h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Providing leading-edge surgical solutions and comprehensive gastroenterological care tailored to your specific health needs.
          </p>
        </div>

        {/* Accordion / Detailed Sections */}
        <div className="space-y-6">
          {treatments.map((treatment) => {
            const isOpen = openSection === treatment.id;
            
            return (
              <div 
                key={treatment.id} 
                className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen ? 'border-sky-200 shadow-lg' : 'border-slate-200 shadow-sm hover:border-sky-300'
                }`}
              >
                <button
                  onClick={() => setOpenSection(isOpen ? '' : treatment.id)}
                  className="w-full px-6 py-6 lg:px-8 lg:py-8 flex items-center justify-between focus:outline-none"
                >
                  <div className="text-left">
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">{treatment.title}</h2>
                    <p className="text-slate-600 text-sm md:text-base">{treatment.description}</p>
                  </div>
                  <div className={`ml-6 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-sky-100 text-sky-600' : 'bg-slate-50 text-slate-400'}`}>
                    <ChevronDown className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-8 lg:px-8 border-t border-slate-100 bg-slate-50/50">
                    <div className="pt-6">
                      <p className="text-slate-700 leading-relaxed mb-6">
                        {treatment.details}
                      </p>
                      
                      <h4 className="font-semibold text-slate-900 mb-4">Key Benefits & Approach:</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                        {treatment.benefits.map((benefit, i) => (
                          <div key={i} className="flex items-start">
                            <Check className="w-5 h-5 text-emerald-500 mr-2 flex-shrink-0" />
                            <span className="text-sm text-slate-700">{benefit}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 items-center bg-sky-50 p-6 rounded-xl border border-sky-100">
                        <div className="flex-1">
                          <h4 className="font-semibold text-sky-900">Need specific advice?</h4>
                          <p className="text-sm text-sky-700">Discuss your symptoms directly with Dr. Tank.</p>
                        </div>
                        <div className="flex gap-3 w-full sm:w-auto">
                          <Link 
                            to="/contact" 
                            className="flex-1 sm:flex-none inline-flex justify-center items-center px-6 py-2.5 bg-sky-600 text-white font-medium rounded-lg hover:bg-sky-700 transition-colors shadow-sm"
                          >
                            Book Consultation
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
