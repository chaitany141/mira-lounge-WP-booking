import { useEffect } from 'react';

const WHATSAPP_NUMBER = '7620503715'; // Configurable WhatsApp number (with country code, no + or spaces)
const WHATSAPP_MESSAGE = 'Hello Mira Lounge, I would like to request a booking. Please share details regarding availability and package pricing.';

const Booking = () => {
  useEffect(() => {
    document.title = "Book Your Event | Mira Lounge";
  }, []);

  const handleWhatsAppRedirect = () => {
    const encodedMessage = encodeURIComponent(WHATSAPP_MESSAGE);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[70vh]">
      <div className="text-center mb-10 max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-heading text-mira-gold mb-4 uppercase tracking-wider">
          Reserve Your Date
        </h1>
        <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-mira-gold to-transparent mx-auto mb-6"></div>
        <p className="text-gray-300 text-lg font-light leading-relaxed">
          Experience the epitome of luxury and elegance at Delhi's premier wedding destination. Connect with our dedicated reservation desk directly on WhatsApp to request your booking.
        </p>
      </div>

      <div className="glass-card p-8 sm:p-12 w-full max-w-2xl text-center relative overflow-hidden">
        {/* Subtle gold decorative corner border */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-mira-gold/40"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-mira-gold/40"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-mira-gold/40"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-mira-gold/40"></div>

        <div className="flex justify-center mb-6">
          <div className="p-4 bg-mira-gold/10 rounded-full border border-mira-gold/30">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={1.5} 
              stroke="currentColor" 
              className="w-12 h-12 text-mira-gold"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z" />
            </svg>
          </div>
        </div>

        <h3 className="text-2xl font-heading text-white mb-4">Direct WhatsApp Booking</h3>
        <p className="text-gray-400 mb-8 max-w-md mx-auto leading-relaxed">
          Chat with our booking managers to check calendar availability, request tailored catering menus, select custom decoration packages, and secure your event.
        </p>

        <button 
          onClick={handleWhatsAppRedirect}
          className="btn-gold px-8 py-4 flex items-center justify-center gap-3 mx-auto text-lg group cursor-pointer"
        >
          {/* WhatsApp Logo Icon */}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 448 512" 
            className="w-6 h-6 fill-mira-black group-hover:scale-110 transition-transform duration-300"
          >
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L3 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
          </svg>
          Book Now
        </button>

        <div className="mt-8 text-sm text-gray-500 font-light flex items-center justify-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-mira-gold/60">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
          </svg>
          No account or login required.
        </div>
      </div>
    </div>
  );
};

export default Booking;
