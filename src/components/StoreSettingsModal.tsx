import React, { useState } from 'react';
import { StoreConfig } from '../types';
import { Settings, Phone, Store, MapPin, Check, X, MessageSquare, ExternalLink } from 'lucide-react';
import { cleanPhoneNumber, buildWhatsAppInquiryUrl } from '../utils/whatsapp';

interface StoreSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: StoreConfig;
  onSave: (newConfig: StoreConfig) => void;
}

export const StoreSettingsModal: React.FC<StoreSettingsModalProps> = ({
  isOpen,
  onClose,
  config,
  onSave
}) => {
  const [storeName, setStoreName] = useState(config.storeName);
  const [whatsappNumber, setWhatsappNumber] = useState(config.whatsappNumber);
  const [phoneDisplay, setPhoneDisplay] = useState(config.phoneDisplay);
  const [address, setAddress] = useState(config.address);
  const [city, setCity] = useState(config.city);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedNum = cleanPhoneNumber(whatsappNumber);
    onSave({
      ...config,
      storeName: storeName.trim() || 'SoleCraft Outlet',
      whatsappNumber: cleanedNum || '919876543210',
      phoneDisplay: phoneDisplay.trim() || '+91 98765 43210',
      address: address.trim(),
      city: city.trim()
    });
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  const sampleTestUrl = buildWhatsAppInquiryUrl(whatsappNumber, `Hi, I am testing WhatsApp ordering for ${storeName}`, storeName);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#FDFBF7] rounded-2xl shadow-2xl border border-[#E8E1D5] overflow-hidden">
        {/* Header */}
        <div className="bg-[#1A1A1A] text-white p-5 flex items-center justify-between border-b border-[#3D2B1F]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#8B4513] rounded-xl text-white">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg uppercase tracking-wider">Configure Store & WhatsApp</h3>
              <p className="text-xs text-[#E8E1D5]/70">Update store details & phone number to route orders directly to your WhatsApp</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#3D2B1F] text-[#E8E1D5] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div>
            <label className="block text-xs font-bold text-[#3D2B1F] uppercase tracking-wider mb-1.5">
              Store Name
            </label>
            <div className="relative">
              <Store className="w-4 h-4 absolute left-3 top-3 text-stone-400" />
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                placeholder="e.g. SoleCraft Shoes Outlet"
                className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E8E1D5] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B4513] text-[#3D2B1F]"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3D2B1F] uppercase tracking-wider mb-1.5">
              WhatsApp Phone Number (With Country Code, No + or spaces)
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 absolute left-3 top-3 text-[#25D366]" />
              <input
                type="text"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="e.g. 919876543210"
                className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E8E1D5] rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#8B4513] text-[#3D2B1F]"
                required
              />
            </div>
            <p className="mt-1 text-xs text-[#6B5A4B]">
              Format: Country Code + Mobile Number (e.g., <span className="font-mono text-[#3D2B1F] font-bold">919876543210</span> for India).
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3D2B1F] uppercase tracking-wider mb-1.5">
              Display Phone Number
            </label>
            <input
              type="text"
              value={phoneDisplay}
              onChange={(e) => setPhoneDisplay(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full px-3 py-2.5 bg-white border border-[#E8E1D5] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B4513] text-[#3D2B1F]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#3D2B1F] uppercase tracking-wider mb-1.5">
                Outlet Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E8E1D5] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B4513] text-[#3D2B1F]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#3D2B1F] uppercase tracking-wider mb-1.5">
                City / Pincode
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E8E1D5] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B4513] text-[#3D2B1F]"
              />
            </div>
          </div>

          {/* Test Link Preview Box */}
          <div className="p-3.5 bg-[#F5EFE6] rounded-xl border border-[#E8E1D5] space-y-2">
            <div className="flex items-center gap-2 text-[#3D2B1F] font-bold text-xs uppercase tracking-wider">
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Link Preview:</span>
            </div>
            <p className="text-xs text-[#3D2B1F] break-all font-mono bg-white p-2 rounded-lg border border-[#E8E1D5]">
              https://wa.me/{cleanPhoneNumber(whatsappNumber) || '91XXXXXXXXXX'}?text=...
            </p>
            <a
              href={sampleTestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#8B4513] font-bold uppercase tracking-wider hover:underline"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Test open WhatsApp in new tab
            </a>
          </div>

          {/* Actions */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full border border-[#E8E1D5] text-[#3D2B1F] text-xs font-bold uppercase tracking-wider hover:bg-[#F5EFE6] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-[#8B4513] hover:bg-[#A0522D] text-white text-xs font-bold uppercase tracking-wider shadow-md flex items-center gap-2 transition-all cursor-pointer"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4 text-[#D2B48C]" />
                  Saved!
                </>
              ) : (
                'Apply Settings'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
