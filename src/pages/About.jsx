const About = () => {
  return (
    <>
      {/* BEGIN: Hero Section */}
      <section className="py-20 bg-gray-50 text-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">About Us</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Your trusted partner in finding the perfect property. With years of experience and a commitment to excellence, we make your real estate journey seamless and successful.
          </p>
        </div>
      </section>
      {/* END: Hero Section */}

      {/* BEGIN: Statistics Section */}
      <section className="py-16 bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-blue-500 mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">500+</h3>
              <p className="text-sm text-gray-500">Properties Sold</p>
            </div>
            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-blue-500 mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">1200+</h3>
              <p className="text-sm text-gray-500">Happy Clients</p>
            </div>
            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-blue-500 mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">20+</h3>
              <p className="text-sm text-gray-500">Years Experience</p>
            </div>
            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-blue-500 mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">98%</h3>
              <p className="text-sm text-gray-500">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>
      {/* END: Statistics Section */}

      {/* BEGIN: Values Grid */}
      <section className="py-20 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Mission Card */}
          <div className="border border-gray-200 rounded-lg p-8 hover:shadow-sm transition">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-blue-500 mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              To provide exceptional real estate services that exceed our clients' expectations and help them achieve their property dreams.
            </p>
          </div>
          {/* Values Card */}
          <div className="border border-gray-200 rounded-lg p-8 hover:shadow-sm transition">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-blue-500 mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Values</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Integrity, transparency, and dedication drive everything we do. We believe in building lasting relationships based on trust.
            </p>
          </div>
          {/* Vision Card */}
          <div className="border border-gray-200 rounded-lg p-8 hover:shadow-sm transition">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-blue-500 mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              To be the most trusted and innovative real estate platform, transforming how people buy, sell, and rent properties.
            </p>
          </div>
        </div>
      </section>
      {/* END: Values Grid */}

      {/* BEGIN: Our Story Section */}
      <section className="py-20 bg-white px-4 sm:px-6 lg:px-8 border-t border-gray-100">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Story</h2>
          <div className="space-y-6 text-gray-600 text-left">
            <p>
              Founded in 2003, ManishPropertyConsultant began with a simple mission: to make real estate transactions transparent, efficient, and stress-free. What started as a small local agency has grown into one of the most trusted names in real estate.
            </p>
            <p>
              Over the past two decades, we've helped thousands of families find their dream homes, assisted businesses in locating perfect commercial spaces, and guided investors in making smart property decisions. Our success is built on the foundation of trust, expertise, and unwavering commitment to our clients.
            </p>
            <p>
              Today, we combine traditional values with modern technology to offer you the best of both worlds. Our team of experienced professionals uses cutting-edge tools and market insights to ensure you get the best possible service and results.
            </p>
          </div>
        </div>
      </section>
      {/* END: Our Story Section */}

      {/* BEGIN: Meet Our Team */}
      <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8 border-y border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Experienced professionals dedicated to your success</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm">
              <img alt="Manish Kumar" className="w-full h-64 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAodWmRT6wHLEIBDQ9h-4VtnKMwI5ApKsE65G1i7U5AwCkcDUVKxddxdpSaxTs7bjixIROpsZE7yfdrA72SUEGDr-DXnjzuSHmh7SdsGBQtdmG7kHEHE6wpn4W9n1VuuZynlMHs87AQTOJkYvGEsxeSr1w6LB3nfos8UJbekip7eptuFYenmqQLZNidTJJur-B8RDUVQnLEHGm6Zy9jfNT-1G7WrGZSVnSodzl9F-Ap2PNbr56X6Zv3ONWEBzLEL5fF2rfmBIyJWtI" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Manish Kumar</h3>
                <p className="text-blue-600 text-sm font-medium mb-4">Founder & CEO</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  With over 20 years of experience in real estate, Manish leads our vision of transforming property services.
                </p>
              </div>
            </div>
            {/* Team Member 2 */}
            <div className="bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm">
              <img alt="Priya Sharma" className="w-full h-64 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPQ0ogcdK81RdEyuFDpD4Wn_0AKkIaXd5pSiHgLn6H_PdDEtk4mzpeJAZj4mQU4_uFpmn7n5USPTia2n51_Sl8MDceWAFENXmO9faCrWObtwf_KKPsdTVowIhdalL_V9AnXR2EYH2Atb3XChBXwlrHYOW82SB37urdIGUoKNHT5R16pn0poHKr6W1qXbVMOo9n3tznd-Mol-hyZ3Wn92sPKYqdF3purugllTZ-Cuve9-1M8CNGgxtNnClOywnQa2qPrLFK629vAGk" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Priya Sharma</h3>
                <p className="text-blue-600 text-sm font-medium mb-4">Head of Sales</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Priya brings expertise in luxury properties and has helped hundreds of families find their dream homes.
                </p>
              </div>
            </div>
            {/* Team Member 3 */}
            <div className="bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm">
              <img alt="Rajesh Patel" className="w-full h-64 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeZ_Tn03AP50UTU0jEnfjo3PtnXkF9JSVM3JZZtpJ_q7kLLm2naNrWp9yCx211mGPfr0oepLqa1NNKHw7PFH2RmJ0bHfVmnDiaKPR5aYCBPv7C9aC8XhanMrn2l_-KqHJoWzm1fjotjblP5XW5sHODBEfh7rA3CGUgR-CQ6Q8PwHTEZHrVsMUa3M1EqDuZjJJnE0fenvrqVQNZC53gn62T9CcGI-5Pv-NxUnaZHPD10QBuc6YKLe3TbE5MNzXl_srSEucF2AjY6mY" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Rajesh Patel</h3>
                <p className="text-blue-600 text-sm font-medium mb-4">Property Consultant</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Rajesh specializes in commercial real estate and investment properties with a proven track record.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END: Meet Our Team */}

      {/* BEGIN: Why Choose Us */}
      <section className="py-20 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-lg p-6 flex flex-col justify-center">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Expert Guidance</h3>
              <p className="text-gray-600 text-sm">
                Our experienced team provides professional advice at every step of your property journey.
              </p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 flex flex-col justify-center">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Market Knowledge</h3>
              <p className="text-gray-600 text-sm">
                Deep understanding of local markets ensures you get the best deals and opportunities.
              </p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 flex flex-col justify-center">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Transparent Process</h3>
              <p className="text-gray-600 text-sm">
                Clear communication and honest dealings with no hidden charges or surprises.
              </p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 flex flex-col justify-center">
              <h3 className="text-lg font-bold text-gray-900 mb-2">End-to-End Service</h3>
              <p className="text-gray-600 text-sm">
                From property search to final paperwork, we handle everything for you.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* END: Why Choose Us */}
    </>
  );
};

export default About;
