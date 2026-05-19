import { Star, MessageCircle, ThumbsUp, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const reviews = [
  {
    id: 1,
    name: "Ramesh Patel",
    date: "1 month ago",
    content: "Excellent work by Dr. Avinash Tank. The surgery went very smoothly. Superb staff behavior and the clinic aesthetic is incredibly clean and hygienic. Highly recommend for any gastro issues.",
    rating: 5,
    highlight: "Superb staff behavior"
  },
  {
    id: 2,
    name: "Sneha Desai",
    date: "3 months ago",
    content: "I visited for gallbladder stones. Doctor gave proper time and explained everything beautifully. The clinic environment is top-notch hygienic. Very satisfied with the treatment experience.",
    rating: 5,
    highlight: "Hygienic clinic ambiance"
  },
  {
    id: 3,
    name: "Karan Shah",
    date: "2 weeks ago",
    content: "Great treatment experience. From my first consultation to post-surgery follow-up, the care was exceptional. The support staff is very polite and helpful.",
    rating: 5,
    highlight: "Great treatment experience"
  },
  {
    id: 4,
    name: "Anjali Mehta",
    date: "5 months ago",
    content: "One of the best gastroenterologists in Ahmedabad. Accurate diagnosis and very clear communication about the hernia surgery procedure. Total peace of mind.",
    rating: 5,
    highlight: "Accurate diagnosis"
  }
];

export default function Testimonials() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Summary */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif italic text-slate-900 mb-6 tracking-tight">Patient Testimonials</h1>
          
          <div className="flex flex-col items-center justify-center bg-white p-8 rounded-3xl shadow-sm border border-slate-100 max-w-xl mx-auto">
            <div className="flex items-center space-x-2 text-amber-400 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 fill-current" />
              ))}
            </div>
            <div className="text-5xl font-extrabold text-slate-900 mb-2">4.7 <span className="text-xl text-slate-500 font-medium">/ 5</span></div>
            <p className="text-slate-600 font-medium">Google Maps Average Rating</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-sm rounded-full border border-emerald-100 font-medium">Highly Hygienic</span>
              <span className="px-3 py-1 bg-sky-50 text-sky-700 text-sm rounded-full border border-sky-100 font-medium">Polite Staff</span>
              <span className="px-3 py-1 bg-purple-50 text-purple-700 text-sm rounded-full border border-purple-100 font-medium">Excellent Doctors</span>
            </div>
          </div>
        </div>

        {/* Masonry-style Grid for Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-5xl mx-auto">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative">
              <Quote className="absolute top-8 right-8 w-10 h-10 text-sky-50 rotate-180" />
              
              <div className="flex items-center space-x-1 text-amber-400 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 mb-3">"{review.highlight}"</h3>
              <p className="text-slate-600 mb-6 leading-relaxed relative z-10">
                {review.content}
              </p>
              
              <div className="flex items-center justify-between border-t border-slate-50 pt-4 mt-auto">
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-900">{review.name}</span>
                  <span className="text-xs text-slate-500">{review.date}</span>
                </div>
                <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
                  <MessageCircle className="w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center max-w-2xl mx-auto bg-sky-600 text-white p-12 rounded-[2.5rem] shadow-xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
           <h2 className="text-4xl font-serif italic mb-4 relative z-10">Experience Top-Tier Care</h2>
           <p className="text-sky-100 mb-8 relative z-10">Join hundreds of satisfied patients who have entrusted their health to our expert team.</p>
           <Link to="/contact" className="inline-flex items-center px-8 py-3.5 bg-white text-sky-700 font-bold rounded-full hover:bg-sky-50 transition shadow-lg relative z-10">
             Book Your Appointment Options
           </Link>
        </div>

      </div>
    </div>
  );
}
