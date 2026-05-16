import { Link } from "react-router-dom";
import PropertyCard from "./PropertyCard";
import HeroText from "@/components/HomePage/HeroText";
import ActionButton from "./ActionButton";
import { CalendarRangeIcon,HomeIcon,Award, Users, Building, MapPin, Star, HouseIcon, MapPinIcon, MailIcon, PhoneIcon} from "lucide-react";
import RichSearchBox from "./RichSearchBox";
import Stats from "./Stats";
import ContactForm from "../ui/ContactForm";
import GlobeWeather from "../GlobeWeather";

// TODO: Add dynamic data from API
const timelineData = [
  {
    id: 1,
    title: "Properties Sold",
    date: "2024",
    content: "Over 500 properties sold across premium locations in Maharashtra.",
    category: "sales",
    icon: HomeIcon,
    relatedIds: [2, 4],
    status: "completed",
    energy: 85,
  },
  {
    id: 2,
    title: "Client Satisfaction",
    date: "2024",
    content: "98% of our clients rate us 5 stars for our exceptional service.",
    category: "reviews",
    icon: Star,
    relatedIds: [1, 3],
    status: "completed",
    energy: 98,
  },
  {
    id: 3,
    title: "Years Experience",
    date: "2004-2024",
    content: "Two decades of trusted real estate consulting and property expertise.",
    category: "experience",
    icon: Award,
    relatedIds: [2, 5],
    status: "completed",
    energy: 100,
  },
  {
    id: 4,
    title: "Happy Families",
    date: "2024",
    content: "1200+ families found their dream homes through our services.",
    category: "clients",
    icon: Users,
    relatedIds: [1, 6],
    status: "completed",
    energy: 92,
  },
  {
    id: 5,
    title: "Premium Listings",
    date: "2024",
    content: "Exclusive access to 300+ premium and luxury property listings.",
    category: "listings",
    icon: Building,
    relatedIds: [3, 6],
    status: "in-progress",
    energy: 75,
  },
  {
    id: 6,
    title: "City Coverage",
    date: "2024",
    content: "Operating across 15+ major cities in India with local expertise.",
    category: "expansion",
    icon: MapPin,
    relatedIds: [4, 5],
    status: "in-progress",
    energy: 68,
  },
];

// TODO: Add dynamic data from API
const testimonialData = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Home Buyer",
    company: "",
    content: "Excellent service! Found my dream home within a week. The team was very professional and helpful throughout the process.",
    rating: 5,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQ7l3pyNGN4ZMbybzMfIev4Dxy0nOdqcPUv88tTaR1myg0bn-svSE9RxU6QmmWh6XlNeAYi1ueKa3gPgDQXb6OMGB_XOZk_MNFYbiGvUrtwd3UUhUJQ41kcRsFY1kfms46WwDZ3hUcR08L4NbrkbKAK0u5jud5iGYDEioQiodfGBcydQbSiQpug4NxHfUlY8prcIV8UEh3zf5UcjpaTkyWslIqkshlvBoMZl9WFKewDzN6hNb0rV4cFdEDWWyNpAGnteqoD0Otqnc",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Property Investor",
    company: "",
    content: "ManishPropertyConsultant made my property search so easy. Great selection of properties and transparent pricing.",
    rating: 5,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCIR86F60SlqgeuKgdH0SIMskbyPernoSFPmB7M0I2QAhibdvFHKloBbYAdtdOUZMpMp4FP7braC5MQXX6Uox8WZBKsf-3MIXCi5lYU1LiF8CCAqRti9kJNIY2brIz6qnGBwVx7y8qMU6InWSjPbgaB285YbL6xlgrizu2W5SOdFLNr6O_0U9UaGP3MW54w7qKAUBq19AqKaD0IWYpHTPxOhLzBGW3qPkJaSgkXmCT0t0sK6espMAJ5yiWAR_d-C3Tf6m7Gfv9dwCQ",
  },
  {
    id: 3,
    name: "Amit Patel",
    role: "Home Owner",
    company: "",
    content: "Professional team with excellent market knowledge. Highly recommend for anyone looking to buy or rent properties.",
    rating: 5,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCske6du3djIe06y16OOolykqp_KGszhgkiEDslEc1QCLkoP-xFYivKrIsB-fFQm-9RmAGUIFmmxKNKnBxn2DIRs6nsCOjFRYOdFt0e-0D_GJqLuqzkAIoNKz9k1FS3cHfBkJjgSj-v3rGpGnXLx5dAdWQV01VZXkWuP6BTy3azDOiqeMeJfbt1l8if3YV4rl6Ko1MVaffDqYPN1b4EdxQUC98GEs3MZKNCYKIx08TDJyo8U0_WR4QvBofxjiFXCuNg5hG1BZbuR_s",
  },
];

const Home = () => {

  return (
    <>
      {/* Hero Section */}
      <section className="py-20 px-6 relative text-center flex flex-col items-center">
        {/* Backdrop gradient blobs — same as Stats/orbit section */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/4 h-[500px] w-[500px] rounded-md bg-blue-100/60 blur-3xl" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/4 h-[400px] w-[400px] rounded-md bg-purple-100/50 blur-3xl" />
        </div>

        <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
          <HeroText />

          {/* Rich Search Box */}
          <RichSearchBox />

          {/* Action Buttons */}
          <div className="flex gap-4 mt-6">
            <ActionButton
              buttonText="Schedule a Visit"
              buttonPath="/schedule-visit"
              buttonIcon={<CalendarRangeIcon className="w-4 h-4" />}
            />
            <ActionButton
              buttonText="Sell your Property"
              buttonPath="/sell-property"
              buttonIcon={<HouseIcon className="w-4 h-4" />}
            />
          </div>
        </div>
      </section>
      {/* END: Hero Section */}

      {/* BEGIN: Stats + Testimonials Section */}
      <section className="pt-10 pb-0 px-6 relative">

        {/* Upper glassmorphism blobs */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/3 h-[420px] w-[420px] rounded-md bg-blue-100/55 blur-3xl" />
          <div className="absolute left-1/3 top-0 -translate-y-1/4 h-[300px] w-[300px] rounded-md bg-indigo-100/45 blur-3xl" />
        </div>

        {/* Glassmorphism card */}
        <div className="max-w-7xl mx-auto backdrop-blur-sm bg-white/40 overflow-hidden">
          <Stats timelineData={timelineData} testimonials={testimonialData} />
        </div>
      </section>
      {/* END: Stats + Testimonials Section */}

      {/* BEGIN: Featured Properties */}
      <section className="pt-8 pb-20 relative">
        
        {/* Backdrop gradient blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-md bg-blue-200/40 blur-3xl" />
          <div className="absolute left-0 bottom-0 translate-y-1/4 h-[400px] w-[400px] rounded-md bg-purple-200/35 blur-3xl" />
          <div className="absolute right-0 top-0 -translate-y-1/4 h-[350px] w-[350px] rounded-md bg-indigo-200/35 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-10 relative z-10">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Featured Properties
              </h2>
              <p className="text-gray-500 text-sm">
                Discover our hand-picked selection of premium properties in the
                most sought-after locations.
              </p>
            </div>
            <Link
              to="/properties"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-2.5 bg-brand-blue text-white text-sm font-semibold rounded-md shadow-md hover:bg-blue-800 hover:shadow-lg transition-all duration-200 active:scale-[0.97]"
            >
              View All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <PropertyCard
              propertyId="1"
              title="Luxurious 4BHK Villa with Sea View"
              price="₹450L"
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuCmMMi0QNp77Gd4s7Drx_5R2M-Q2hu5LThySL1zj4hhdasna5EZ_xHCkGT38Xv9dJZE8sls7pu0xfILPfNNBcHWgZ6z2Q4ij_yZVeRxZoYwzlzcEs7KAx_zNs_HgEEamJGtqsHIZQl4dUggNhGcws7QYaaAHSIwJMYO32YpRWN4X-pHELnBVu18RMQNiwOv13DWiWVxEH4SkjtWxDtl4pGNSjZCNCt218kZ_IYp8fMzHKy3XEl4jjvRqv9twWWL5No6Qn5W_wqYgqM"
              beds="4"
              baths="5"
              area="3500 sq ft"
              location="Mumbai, Maharashtra"
              description="Stunning sea-facing villa with private pool, modular kitchen, and panoramic ocean views. Located in a gated community with 24/7 security."
              tags={["For Sell", "Featured"]}
            />
            <PropertyCard
              propertyId="2"
              title="Premium 3BHK Apartment in Whitefield"
              price="₹125L"
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuCxHFfaqQY5HCbK1Y7fusnFpUsS-d-N1nNiP2RsJxdc57cFLTlc_tysAF1tg_gIMwxv4-xD9VN5aWlOkTlbL84Tuw6oIhTR5U6fVfFgWdJVzbOzPGyatZCcAWyKagqwKyaDZqoJqgK-3F9meaLhe6rMzGrYHCijTIBxKpWc4nyt3rqh5dwRmZrAEj-Y03YpWQ8XD9bpSgz2qIJXC8eGYZpnRnJ404qljsYESfoL_fymhV6LT1QEyZy5dAs4hwkSZeab3up9Tb6-Tt8"
              beds="3"
              baths="3"
              area="1850 sq ft"
              location="Bangalore, Karnataka"
              description="Spacious apartment in the heart of Whitefield with modern interiors, clubhouse access, and excellent connectivity to IT hubs."
              tags={["For Sell", "Featured"]}
            />
            <PropertyCard
              propertyId="3"
              title="Ultra Luxury 4BHK Penthouse with Terrace"
              price="₹280L"
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuDj_NlmyPpOa2JXAJW8bVnG8q4IkZT0mh6BPXI3M9K5bwNEwxpO2ua5IvSYUcqnXeadL5iuizR24qZRWJJMHcDqu7_srBuJMgfrYoo9xzEKl9WteyRx9pej_BUi2JKe1NIH2DmKfGWZyZT0kHKW8ASeKPE6-PFQAM8RLXUo_MpUky3rGeSr84j4xxxAbMzAH14Bb2a6kN5MflWWjKnyQtTIbIM5bHPEbBuLHpAiR2Yk0dZp48i-zNjBi7WJnpJyJQFcNPj63LIqFR4"
              beds="4"
              baths="4"
              area="4200 sq ft"
              location="Pune, Maharashtra"
              description="Exclusive rooftop penthouse with a private terrace, infinity jacuzzi, and city skyline views. Fully furnished with premium European fittings."
              tags={["For Sell", "Featured"]}
            />
          </div>
        </div>
      </section>
      {/* END: Featured Properties */}

      {/* BEGIN: Contact Section */}
      <section className="py-20 relative">
        {/* Backdrop gradient blobs — same as Stats/orbit section */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Top blobs */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/4 h-[500px] w-[500px] rounded-md bg-blue-100/60 blur-3xl" />
          <div className="absolute left-1/2 top-0 -translate-x-1/2 translate-y-1/2 h-[400px] w-[400px] rounded-md bg-purple-100/50 blur-3xl" />
          {/* Bottom blobs */}
          <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/4 h-[450px] w-[450px] rounded-md bg-indigo-100/55 blur-3xl" />
          <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 h-[350px] w-[350px] rounded-md bg-pink-100/40 blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row gap-8">

            {/* Contact Form */}
            <ContactForm />
            
            {/* Map + Contact Info */}
            <div className="w-full md:w-80 flex flex-col gap-3">
              
              {/* Interactive Globe */}
              <div className="rounded-md overflow-hidden border border-gray-100 shadow-sm bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col items-center justify-center p-2 relative">
                <GlobeWeather className="w-full" speed={0.004} />
                {/* Context label */}
                <div className="w-full px-3 pb-2 flex items-center justify-center gap-1.5">
                  <span className="text-[11px] text-gray-400 font-medium tracking-wide">
                    📍 We&apos;re based here —&nbsp;
                  </span>
                  <span className="text-[11px] text-brand-blue font-semibold tracking-wide">
                    Mumbai, Maharashtra
                  </span>
                </div>
              </div>

              {/* Contact info below map */}
              <a
                href="tel:+919876543210"
                className="bg-white rounded-md border border-gray-100 shadow-sm p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition-colors duration-150"
              >
                <div className="w-9 h-9 rounded-md bg-blue-50 flex items-center justify-center text-brand-blue shrink-0">
                  <PhoneIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Phone</p>
                  <p className="text-sm font-semibold text-gray-800">+91 98765 43210</p>
                  <p className="text-xs text-gray-400">Mon – Sat, 9 AM – 6 PM</p>
                </div>
              </a>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=info@manishproperty.in"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-md border border-gray-100 shadow-sm p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition-colors duration-150"
              >
                <div className="w-9 h-9 rounded-md bg-blue-50 flex items-center justify-center text-brand-blue shrink-0">
                  <MailIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Email</p>
                  <p className="text-sm font-semibold text-gray-800">info@manishproperty.in</p>
                  <p className="text-xs text-gray-400">We'll respond within 24 hours</p>
                </div>
              </a>

              <a
                href="https://maps.google.com/?q=123+Real+Estate+Street+Mumbai+Maharashtra+400001"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-md border border-gray-100 shadow-sm p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition-colors duration-150"
              >
                <div className="w-9 h-9 rounded-md bg-blue-50 flex items-center justify-center text-brand-blue shrink-0">
                  <MapPinIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Office</p>
                  <p className="text-sm font-semibold text-gray-800">123 Real Estate Street</p>
                  <p className="text-xs text-gray-400">Mumbai, Maharashtra 400001</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* END: Contact Section */}
    </>
  );
};

export default Home;
