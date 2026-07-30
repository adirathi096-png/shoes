import React from 'react';
import { SAMPLE_TESTIMONIALS } from '../data/products';
import { Star, Quote, CheckCircle, ShieldCheck } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-16 bg-[#FDFBF7] border-b border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#8B4513] font-bold text-xs tracking-widest uppercase bg-[#F5EFE6] px-3.5 py-1.5 rounded-full border border-[#E8E1D5]">
            Real Customer Reviews
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#3D2B1F] mt-3 tracking-tight uppercase">
            What Our Customers Say
          </h2>
          <p className="text-[#6B5A4B] mt-2 text-sm sm:text-base">
            Verified feedback from shoe enthusiasts who ordered through our WhatsApp outlet.
          </p>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAMPLE_TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-2xl border border-[#E8E1D5] shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative"
            >
              <Quote className="w-8 h-8 text-[#E8E1D5] absolute top-4 right-4 pointer-events-none" />

              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center gap-1 text-[#8B4513]">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-[#6B5A4B] text-sm leading-relaxed italic">
                  "{review.comment}"
                </p>

                {/* Purchased Shoe Badge */}
                <div className="pt-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#F5EFE6] border border-[#E8E1D5] text-[#3D2B1F] text-xs font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#8B4513]" />
                    Ordered: {review.shoePurchased}
                  </span>
                </div>
              </div>

              {/* Author Footer */}
              <div className="pt-6 mt-6 border-t border-[#E8E1D5] flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-[#8B4513]"
                />
                <div>
                  <h4 className="font-bold text-sm text-[#3D2B1F] flex items-center gap-1 uppercase">
                    {review.name}
                    <CheckCircle className="w-3.5 h-3.5 text-[#25D366] fill-[#25D366]/20" />
                  </h4>
                  <p className="text-xs text-[#6B5A4B] font-medium">{review.city} • Verified Buyer</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
