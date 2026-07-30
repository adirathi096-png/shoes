/**
 * Formats a raw phone number into digits only for wa.me URL
 * Example: "+91 98765-43210" -> "919876543210"
 */
export const cleanPhoneNumber = (phone: string): string => {
  return phone.replace(/[^0-9]/g, '');
};

/**
 * Builds the WhatsApp direct order link according to store requirements
 */
export const buildWhatsAppOrderUrl = (
  phone: string,
  productName: string,
  price: number,
  size?: string,
  color?: string,
  storeName?: string
): string => {
  const digits = cleanPhoneNumber(phone) || '919876543210';
  
  let message = `Hi ${storeName || 'SoleCraft Outlet'}, I'm interested in ordering "${productName}" priced at ₹${price.toLocaleString('en-IN')}.`;
  
  if (size) {
    message += ` Selected Size: ${size}.`;
  }
  if (color) {
    message += ` Selected Color: ${color}.`;
  }
  
  message += ` Please confirm availability and shipping details.`;

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
};

/**
 * Builds a general inquiry WhatsApp URL
 */
export const buildWhatsAppInquiryUrl = (
  phone: string,
  customText?: string,
  storeName?: string
): string => {
  const digits = cleanPhoneNumber(phone) || '919876543210';
  const text = customText || `Hi ${storeName || 'SoleCraft Outlet'}, I have a question regarding shoe availability, sizes, and store locations.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
};
