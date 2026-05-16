import PropertyCard from "./PropertyCard";
import { useState } from "react";
import HeroText from "@/components/HomePage/HeroText";
import ActionButton from "./ActionButton";
import { CalendarRangeIcon, HouseIcon, Home as HomeIcon, TrendingUp, Award, Users, Building, MapPin, Star, Briefcase } from "lucide-react";
import RichSearchBox from "./RichSearchBox";
import Stats from "../Stats";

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

const Home = () => {

  return (
    <>
      {/* Hero Section */}
      <section className="py-20 px-6 max-w-5xl mx-auto text-center flex flex-col items-center">
        <div>
          <HeroText />
        </div>

        {/* Rich Serach Box */}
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
      </section>
      {/* END: Hero Section */}

      {/* BEGIN: Stats Section */}
      <section>
        <Stats timelineData={timelineData} />
      </section>
      {/* END: Stats Section */}

      {/* BEGIN: Featured Properties */}
      <section className="py-20 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Featured Properties
            </h2>
            <p className="text-gray-500 text-sm">
              Discover our hand-picked selection of premium properties in the
              most sought-after locations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <PropertyCard
              title="Luxurious 4BHK Villa with Sea View"
              price="₹450.00L"
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuCmMMi0QNp77Gd4s7Drx_5R2M-Q2hu5LThySL1zj4hhdasna5EZ_xHCkGT38Xv9dJZE8sls7pu0xfILPfNNBcHWgZ6z2Q4ij_yZVeRxZoYwzlzcEs7KAx_zNs_HgEEamJGtqsHIZQl4dUggNhGcws7QYaaAHSIwJMYO32YpRWN4X-pHELnBVu18RMQNiwOv13DWiWVxEH4SkjtWxDtl4pGNSjZCNCt218kZ_IYp8fMzHKy3XEl4jjvRqv9twWWL5No6Qn5W_wqYgqM"
              beds="4"
              baths="5"
              area="3500 sq ft"
              tags={["For Sell", "Featured"]}
            />
            <PropertyCard
              title="Premium 3BHK Apartment in Whitefield"
              price="₹125.00L"
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuCxHFfaqQY5HCbK1Y7fusnFpUsS-d-N1nNiP2RsJxdc57cFLTlc_tysAF1tg_gIMwxv4-xD9VN5aWlOkTlbL84Tuw6oIhTR5U6fVfFgWdJVzbOzPGyatZCcAWyKagqwKyaDZqoJqgK-3F9meaLhe6rMzGrYHCijTIBxKpWc4nyt3rqh5dwRmZrAEj-Y03YpWQ8XD9bpSgz2qIJXC8eGYZpnRnJ404qljsYESfoL_fymhV6LT1QEyZy5dAs4hwkSZeab3up9Tb6-Tt8"
              beds="3"
              baths="3"
              area="1850 sq ft"
              tags={["For Sell", "Featured"]}
            />
            <PropertyCard
              title="Ultra Luxury 4BHK Penthouse with Terrace"
              price="₹280.00L"
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuDj_NlmyPpOa2JXAJW8bVnG8q4IkZT0mh6BPXI3M9K5bwNEwxpO2ua5IvSYUcqnXeadL5iuizR24qZRWJJMHcDqu7_srBuJMgfrYoo9xzEKl9WteyRx9pej_BUi2JKe1NIH2DmKfGWZyZT0kHKW8ASeKPE6-PFQAM8RLXUo_MpUky3rGeSr84j4xxxAbMzAH14Bb2a6kN5MflWWjKnyQtTIbIM5bHPEbBuLHpAiR2Yk0dZp48i-zNjBi7WJnpJyJQFcNPj63LIqFR4"
              beds="4"
              baths="4"
              area="4200 sq ft"
              tags={["For Sell", "Featured"]}
            />
          </div>
        </div>
      </section>
      {/* END: Featured Properties */}

      {/* BEGIN: Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            What Our Clients Say
          </h2>
          <p className="text-gray-500 text-sm mb-12">
            Trusted by hundreds of satisfied customers
          </p>
          <div className="relative flex items-center">
            <button className="absolute left-0 -ml-4 z-10 w-10 h-10 bg-white rounded-full shadow-md border border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M15 19l-7-7 7-7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                ></path>
              </svg>
            </button>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              {/* Testimonial 1 */}
              <div className="border border-gray-100 rounded-xl p-8 flex flex-col items-center">
                <img
                  alt="Rajesh Kumar"
                  className="w-16 h-16 rounded-full object-cover mb-4 ring-4 ring-blue-50"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQ7l3pyNGN4ZMbybzMfIev4Dxy0nOdqcPUv88tTaR1myg0bn-svSE9RxU6QmmWh6XlNeAYi1ueKa3gPgDQXb6OMGB_XOZk_MNFYbiGvUrtwd3UUhUJQ41kcRsFY1kfms46WwDZ3hUcR08L4NbrkbKAK0u5jud5iGYDEioQiodfGBcydQbSiQpug4NxHfUlY8prcIV8UEh3zf5UcjpaTkyWslIqkshlvBoMZl9WFKewDzN6hNb0rV4cFdEDWWyNpAGnteqoD0Otqnc"
                />
                <div className="flex text-brand-blue mb-4 gap-1">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                </div>
                <p className="text-gray-500 text-sm italic mb-4">
                  "Excellent service! Found my dream home within a week. The
                  team was very professional and helpful throughout the
                  process."
                </p>
                <p className="font-bold text-gray-900 text-sm">Rajesh Kumar</p>
              </div>
              {/* Testimonial 2 */}
              <div className="border border-gray-100 rounded-xl p-8 flex flex-col items-center">
                <img
                  alt="Priya Sharma"
                  className="w-16 h-16 rounded-full object-cover mb-4 ring-4 ring-blue-50"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIR86F60SlqgeuKgdH0SIMskbyPernoSFPmB7M0I2QAhibdvFHKloBbYAdtdOUZMpMp4FP7braC5MQXX6Uox8WZBKsf-3MIXCi5lYU1LiF8CCAqRti9kJNIY2brIz6qnGBwVx7y8qMU6InWSjPbgaB285YbL6xlgrizu2W5SOdFLNr6O_0U9UaGP3MW54w7qKAUBq19AqKaD0IWYpHTPxOhLzBGW3qPkJaSgkXmCT0t0sK6espMAJ5yiWAR_d-C3Tf6m7Gfv9dwCQ"
                />
                <div className="flex text-brand-blue mb-4 gap-1">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                </div>
                <p className="text-gray-500 text-sm italic mb-4">
                  "ManishPropertyConsultant made my property search so easy.
                  Great selection of properties and transparent pricing."
                </p>
                <p className="font-bold text-gray-900 text-sm">Priya Sharma</p>
              </div>
              {/* Testimonial 3 */}
              <div className="border border-gray-100 rounded-xl p-8 flex flex-col items-center">
                <img
                  alt="Amit Patel"
                  className="w-16 h-16 rounded-full object-cover mb-4 ring-4 ring-blue-50"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCske6du3djIe06y16OOolykqp_KGszhgkiEDslEc1QCLkoP-xFYivKrIsB-fFQm-9RmAGUIFmmxKNKnBxn2DIRs6nsCOjFRYOdFt0e-0D_GJqLuqzkAIoNKz9k1FS3cHfBkJjgSj-v3rGpGnXLx5dAdWQV01VZXkWuP6BTy3azDOiqeMeJfbt1l8if3YV4rl6Ko1MVaffDqYPN1b4EdxQUC98GEs3MZKNCYKIx08TDJyo8U0_WR4QvBofxjiFXCuNg5hG1BZbuR_s"
                />
                <div className="flex text-brand-blue mb-4 gap-1">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                </div>
                <p className="text-gray-500 text-sm italic mb-4">
                  "Professional team with excellent market knowledge. Highly
                  recommend for anyone looking to buy or rent properties."
                </p>
                <p className="font-bold text-gray-900 text-sm">Amit Patel</p>
              </div>
            </div>
            <button className="absolute right-0 -ml-4 z-10 w-10 h-10 bg-white rounded-full shadow-md border border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M9 5l7 7-7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </section>
      {/* END: Testimonials Section */}

      {/* BEGIN: Contact Section */}
      <section className="py-20 bg-gray-50/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Get In Touch
            </h2>
            <p className="text-gray-500 text-sm">
              Have questions? We'd love to hear from you. Send us a message and
              we'll respond as soon as possible.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-8">
            {/* Contact Form */}
            <div className="flex-1 bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
              <form>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <input
                    className="w-full border-gray-200 rounded-md shadow-sm focus:border-brand-blue focus:ring-brand-blue sm:text-sm py-2 px-3 border"
                    type="text"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    className="w-full border-gray-200 rounded-md shadow-sm focus:border-brand-blue focus:ring-brand-blue sm:text-sm py-2 px-3 border"
                    type="email"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <input
                    className="w-full border-gray-200 rounded-md shadow-sm focus:border-brand-blue focus:ring-brand-blue sm:text-sm py-2 px-3 border"
                    type="tel"
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    className="w-full border-gray-200 rounded-md shadow-sm focus:border-brand-blue focus:ring-brand-blue sm:text-sm py-2 px-3 border"
                    rows="4"
                  ></textarea>
                </div>
                <button
                  className="w-full bg-brand-blue text-white py-3 px-4 rounded-md text-sm font-medium hover:bg-blue-800 transition"
                  type="submit"
                >
                  Send Message
                </button>
              </form>
            </div>
            {/* Contact Details */}
            <div className="w-full md:w-80 flex flex-col gap-4">
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4">
                <div className="text-brand-blue mt-1">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    ></path>
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">
                    Phone
                  </h4>
                  <p className="text-sm text-gray-500">+91 98765 43210</p>
                  <p className="text-sm text-gray-500">
                    Mon-Sat, 9:00 AM - 6:00 PM
                  </p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4">
                <div className="text-brand-blue mt-1">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    ></path>
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">
                    Email
                  </h4>
                  <p className="text-sm text-gray-500">
                    info@manishproperty.in
                  </p>
                  <p className="text-sm text-gray-500">
                    We'll respond within 24 hours
                  </p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4">
                <div className="text-brand-blue mt-1">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    ></path>
                    <path
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    ></path>
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">
                    Office
                  </h4>
                  <p className="text-sm text-gray-500">
                    123 Real Estate Street
                    <br />
                    Mumbai, Maharashtra 400001
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END: Contact Section */}
    </>
  );
};

export default Home;
