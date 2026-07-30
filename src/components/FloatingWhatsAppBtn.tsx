import React from 'react';
import { StoreConfig } from '../types';
import { MessageSquare } from 'lucide-react';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

interface FloatingWhatsAppBtnProps {
  config: StoreConfig;
}

export const FloatingWhatsAppBtn: React.FC<FloatingWhatsAppBtnProps> = ({ config }) => {
  const whatsappUrl = buildWhatsAppInquiryUrl(
    config.whatsappNumber,
    `Hi ${config.storeName}, I have an inquiry about shoe availability and sizes at your outlet.`,
    config.storeName
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 border-2 border-white group"
      aria-label="Chat on WhatsApp"
    >
      <MessageSquare className="w-6 h-6 fill-current text-white animate-bounce" />
      <span className="hidden sm:inline-block font-bold text-xs sm:text-sm tracking-wide">
        Order on WhatsApp
      </span>
    </a>
  );
};
