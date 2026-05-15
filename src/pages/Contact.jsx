import { Building2, Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';

const Contact = () => {
  return (
    <>
      {/* BEGIN: Hero Section */}
      <section className="py-20 px-6 bg-white text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Contact Us</h1>
          <p className="text-lg text-gray-500">Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>
      </section>
      {/* END: Hero Section */}

      {/* BEGIN: Contact Info Grid */}
      <section className="pb-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Phone Card */}
          <div className="bg-white p-8 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-gray-50 flex flex-col items-start text-left">
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-brand-blue mb-6">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Phone</h3>
            <div className="space-y-1 mb-6 text-sm text-gray-500">
              <p>+91 98765 43210</p>
              <p>+91 98765 43211</p>
            </div>
            <a className="text-brand-blue text-sm font-medium mt-auto hover:underline" href="#">Call Now</a>
          </div>
          {/* Email Card --> */}
          <div className="bg-white p-8 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-gray-50 flex flex-col items-start text-left">
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-brand-blue mb-6">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Email</h3>
            <div className="space-y-1 mb-6 text-sm text-gray-500">
              <p>info@manishproperty.com</p>
              <p>support@manishproperty.com</p>
            </div>
            <a className="text-brand-blue text-sm font-medium mt-auto hover:underline" href="#">Send Email</a>
          </div>
          {/* Office Address Card --> */}
          <div className="bg-white p-8 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-gray-50 flex flex-col items-start text-left">
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-brand-blue mb-6">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Office Address</h3>
            <div className="space-y-1 mb-6 text-sm text-gray-500">
              <p>123 Business Plaza, 2nd Floor</p>
              <p>MG Road, Mumbai - 400001</p>
              <p>Maharashtra, India</p>
            </div>
            <a className="text-brand-blue text-sm font-medium mt-auto hover:underline" href="#">View Map</a>
          </div>
          {/* Working Hours Card --> */}
          <div className="bg-white p-8 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-gray-50 flex flex-col items-start text-left">
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-brand-blue mb-6">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Working Hours</h3>
            <div className="space-y-1 mb-6 text-sm text-gray-500">
              <p>Monday - Saturday: 9:00 AM - 7:00 PM</p>
              <p>Sunday: 10:00 AM - 5:00 PM</p>
            </div>
          </div>
        </div>
      </section>
      {/* END: Contact Info Grid */}

      {/* BEGIN: Message Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Send Us a Message</h2>
            <p className="text-gray-500">Fill out the form below and we'll get back to you within 24 hours</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="fullName">Full Name *</label>
                <input className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-brand-blue focus:border-brand-blue text-sm shadow-sm placeholder-gray-400" id="fullName" placeholder="Your full name" type="text"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="emailAddress">Email Address *</label>
                <input className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-brand-blue focus:border-brand-blue text-sm shadow-sm placeholder-gray-400" id="emailAddress" placeholder="your.email@example.com" type="email"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="phoneNumber">Phone Number *</label>
                <input className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-brand-blue focus:border-brand-blue text-sm shadow-sm placeholder-gray-400" id="phoneNumber" placeholder="+91 98765 43210" type="tel"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="message">Message *</label>
                <textarea className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-brand-blue focus:border-brand-blue text-sm shadow-sm placeholder-gray-400" id="message" placeholder="Tell us about your requirements..." rows="5"></textarea>
              </div>
              <button className="w-full bg-brand-blue text-white font-medium py-3 px-4 rounded-md hover:bg-blue-800 transition-colors shadow-sm" type="button">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
      {/* END: Message Section */}

      {/* BEGIN: Office Map Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Visit Our Office</h2>
            <p className="text-gray-500">Drop by our office for a face-to-face consultation</p>
          </div>
          <div className="w-full h-[500px] rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 relative">
            {/* Placeholder for actual map implementation --> */}
            <img alt="Office Location Map" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjijC_Matemm5HYKl3Q2BdTQ60YFEOVmRXDMkHQ0dY-GmZHJ--hX4L2aFsUJ-YV8gXz91dNjgPR_SaCfBFPrvAddk5PW8gV16TasPRlN0MGamyUxa7nI8coXZEbT52UlOhmBzLQoyU-YzTxLe5H9X0H23_qXOY9pMu5LzcYNlZlwpSK118cCbyx3DiOMMcuct2AaX2ODB0rN0AZC3c-wvKVAJsnUKJmGUolpNyvdkwy9mpKxP6CWdqyZrdpS5QMdv0JCq84iEAUeQ"/>
            <div className="absolute top-4 left-4">
              <button className="bg-white text-brand-blue text-sm font-medium px-4 py-2 rounded shadow-sm border border-gray-200 flex items-center gap-2">
                Open in Maps <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* END: Office Map Section --> */}
    </>
  );
};

export default Contact;
