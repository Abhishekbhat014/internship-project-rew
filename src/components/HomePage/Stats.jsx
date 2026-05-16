import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import Logo from "@/assets/Logo.png";

export default function RadialOrbitalTimeline({
  timelineData = [],
  testimonials = [],
  autoRotateInterval = 6000,
}) {
  const [expandedItems, setExpandedItems] = useState({});
  const [viewMode, setViewMode] = useState("orbital");
  const [rotationAngle, setRotationAngle] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [centerOffset, setCenterOffset] = useState({
    x: 0,
    y: 0,
  });
  const [activeNodeId, setActiveNodeId] = useState(null);
  const containerRef = useRef(null);
  const orbitRef = useRef(null);
  const nodeRefs = useRef({});

  // Testimonial state
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const handleContainerClick = (e) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setExpandedItems({});
      setActiveNodeId(null);
      setAutoRotate(true);
    }
  };

  const toggleItem = (id) => {
    setExpandedItems((prev) => {
      const newState = { ...prev };
      Object.keys(newState).forEach((key) => {
        if (parseInt(key) !== id) {
          newState[parseInt(key)] = false;
        }
      });

      newState[id] = !prev[id];

      if (!prev[id]) {
        setActiveNodeId(id);
        setAutoRotate(false);
        centerViewOnNode(id);
      } else {
        setActiveNodeId(null);
        setAutoRotate(true);
      }

      return newState;
    });
  };

  useEffect(() => {
    let rotationTimer;

    if (autoRotate && viewMode === "orbital") {
      rotationTimer = setInterval(() => {
        setRotationAngle((prev) => {
          const newAngle = (prev + 0.3) % 360;
          return Number(newAngle.toFixed(3));
        });
      }, 50);
    }

    return () => {
      if (rotationTimer) {
        clearInterval(rotationTimer);
      }
    };
  }, [autoRotate, viewMode]);

  // Auto-rotate testimonials
  useEffect(() => {
    if (autoRotateInterval <= 0 || testimonials.length <= 1) return;

    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, autoRotateInterval);

    return () => clearInterval(interval);
  }, [testimonials.length, autoRotateInterval]);

  const centerViewOnNode = (nodeId) => {
    if (viewMode !== "orbital" || !nodeRefs.current[nodeId]) return;

    const nodeIndex = timelineData.findIndex((item) => item.id === nodeId);
    const totalNodes = timelineData.length;
    const targetAngle = (nodeIndex / totalNodes) * 360;

    setRotationAngle(270 - targetAngle);
  };

  const calculateNodePosition = (index, total) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radius = 200;
    const radian = (angle * Math.PI) / 180;

    const x = radius * Math.cos(radian) + centerOffset.x;
    const y = radius * Math.sin(radian) + centerOffset.y;

    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = Math.max(
      0.4,
      Math.min(1, 0.4 + 0.6 * ((1 + Math.sin(radian)) / 2))
    );

    return { x, y, angle, zIndex, opacity };
  };


  const handlePrevTestimonial = () => {
    setActiveTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div className="w-full flex flex-col lg:flex-row items-stretch overflow-hidden rounded-md">
      {/* LEFT: Orbital Section */}
      <div
        className="w-full lg:w-1/2 h-[600px] flex flex-col items-center justify-center overflow-hidden"
        ref={containerRef}
        onClick={handleContainerClick}
      >

        <div className="relative w-full max-w-4xl h-[500px] flex items-center justify-center">
          <div
            className="absolute w-full h-full flex items-center justify-center"
            ref={orbitRef}
            style={{
              perspective: "1000px",
              transform: `translate(${centerOffset.x}px, ${centerOffset.y}px)`,
            }}
          >
            <div className="absolute flex flex-col items-center z-10">
              <div className="w-20 h-20 rounded-md bg-white shadow-lg shadow-gray-300/50 flex items-center justify-center relative">
                <div className="absolute w-24 h-24 rounded-md border border-gray-300/40 animate-ping opacity-60"></div>
                <div
                  className="absolute w-28 h-28 rounded-md border border-gray-300/20 animate-ping opacity-40"
                  style={{ animationDelay: "0.5s" }}
                ></div>
                <img src={Logo} alt="Company Logo" className="w-full h-full object-contain rounded-md" />
              </div>
              <span className="mt-1.5 text-[9px] font-bold tracking-widest text-BLACK uppercase whitespace-nowrap">
                Our Impact
              </span>
            </div>

            <div className="absolute w-96 h-96 rounded-md border border-gray-400/20"></div>

            {timelineData.map((item, index) => {
              const position = calculateNodePosition(index, timelineData.length);
              const isExpanded = expandedItems[item.id];
              const Icon = item.icon;

              const nodeStyle = {
                transform: `translate(${position.x}px, ${position.y}px)`,
                zIndex: isExpanded ? 200 : position.zIndex,
                opacity: isExpanded ? 1 : position.opacity,
              };

              return (
                <div
                  key={item.id}
                  ref={(el) => (nodeRefs.current[item.id] = el)}
                  className="absolute transition-all duration-700 cursor-pointer"
                  style={nodeStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleItem(item.id);
                  }}
                >
                  <div
                    className="absolute rounded-md -inset-1"
                    style={{
                      background: `radial-gradient(circle, rgba(100,100,200,0.15) 0%, rgba(100,100,200,0) 70%)`,
                      width: `${item.energy * 0.5 + 40}px`,
                      height: `${item.energy * 0.5 + 40}px`,
                      left: `-${(item.energy * 0.5 + 40 - 40) / 2}px`,
                      top: `-${(item.energy * 0.5 + 40 - 40) / 2}px`,
                    }}
                  ></div>

                  <div
                    className={`
                    w-10 h-10 rounded-md flex items-center justify-center
                    ${isExpanded ? "bg-gray-900 text-white" : "bg-white text-gray-800 shadow-md"}
                    border-2
                    ${isExpanded ? "border-gray-900 shadow-lg shadow-gray-400/30" : "border-gray-300"}
                    transition-all duration-300 transform
                    ${isExpanded ? "scale-150" : ""}
                  `}
                  >
                    <Icon size={16} />
                  </div>

                  <div
                    className={`
                    absolute top-12  whitespace-nowrap
                    text-xs font-semibold tracking-wider
                    transition-all duration-300
                    ${isExpanded ? "text-gray-900 scale-125 font-bold" : "text-gray-900"}
                  `}
                  >
                    {item.title}
                  </div>

                  {isExpanded && (
                    <div className="absolute top-20 left-1/2 -translate-x-1/2 w-64 bg-white/95 backdrop-blur-lg border border-gray-200 rounded-md shadow-xl shadow-gray-300/30 overflow-visible">
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-px h-3 bg-gray-400"></div>
                    <div className="p-4">
                        <h3 className="text-sm font-semibold text-gray-900 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-600 leading-relaxed">{item.content}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* RIGHT: Testimonials Section */}
      {testimonials.length > 0 && (
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 lg:px-12 py-12">
          {/* Section Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              What Our Clients Say
            </h2>
            <p className="mt-2 text-gray-500 text-base">
              Trusted by hundreds of satisfied customers
            </p>
          </div>

          {/* Testimonial Card */}
          <div className="relative">
            <div className="absolute -top-4 -left-2 z-10">
              <Quote className="h-10 w-10 text-blue-200" strokeWidth={1} />
            </div>

            <div className="relative min-h-[280px]">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className="absolute inset-0 transition-all duration-500 ease-in-out"
                  style={{
                    opacity: index === activeTestimonial ? 1 : 0,
                    transform: index === activeTestimonial ? "translateX(0)" : "translateX(40px)",
                    pointerEvents: index === activeTestimonial ? "auto" : "none",
                  }}
                >
                  <div className="bg-white border border-gray-100 rounded-md p-6 md:p-8 shadow-sm h-full flex flex-col">
                    {/* Header: Avatar + Info + Stars */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-md object-cover ring-2 ring-blue-50"
                        />
                        <div className="text-left">
                          <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                          <p className="text-sm text-gray-500">
                            {testimonial.role}{testimonial.company ? `, ${testimonial.company}` : ""}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {[...Array(testimonial.rating || 5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>

                    {/* Separator */}
                    <div className="border-t border-gray-100 my-4"></div>

                    {/* Content */}
                    <p className="flex-1 italic text-gray-600 text-base leading-relaxed">
                      "{testimonial.content}"
                    </p>

                    {/* Verified Badge */}
                    <div className="mt-4 text-xs text-right text-gray-400">
                      ✓ Verified Customer
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={handlePrevTestimonial}
              className="w-10 h-10 rounded-md border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:text-gray-800 hover:border-gray-400 transition-all shadow-sm"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex gap-2 items-center">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-md transition-all duration-300 ${
                    index === activeTestimonial
                      ? "bg-blue-600 w-6"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  onClick={() => setActiveTestimonial(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNextTestimonial}
              className="w-10 h-10 rounded-md border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:text-gray-800 hover:border-gray-400 transition-all shadow-sm"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
