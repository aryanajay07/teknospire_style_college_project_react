import { useEffect, useRef, useState } from "react";
import Container from "./Container.jsx";

export default function Section({ title, subtitle, children, bgColor = "bg-white", id, variant = "default" }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const isHero = bgColor.includes("gradient");
  const isBlog = title && title.includes("Blog");
  const isDark = variant === "dark";
  const hasPattern = variant === "pattern";

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`py-24 md:py-40 ${bgColor} relative overflow-hidden transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      style={{
        background: isDark ? 'var(--bg-gradient-dark)' : hasPattern ? 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)' : undefined,
      }}
    >
      {(isHero || isBlog || hasPattern) && (
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id={`geometric-${id || 'default'}`} x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="3" fill="currentColor" />
                <rect x="15" y="15" width="30" height="1" fill="currentColor" />
                <rect x="15" y="45" width="30" height="1" fill="currentColor" />
                <rect x="15" y="15" width="1" height="30" fill="currentColor" />
                <rect x="45" y="15" width="1" height="30" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#geometric-${id || 'default'})`} />
          </svg>
        </div>
      )}
      <Container className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mb-16 text-center">
            {title && <h2 className={`heading-3 text-gray-900 uppercase tracking-wide mb-4 ${isDark ? 'text-white' : ''}`}>{title}</h2>}
            {subtitle && <p className={`body-large text-neutral-600 max-w-3xl mx-auto leading-relaxed ${isDark ? 'text-gray-300' : ''}`}>{subtitle}</p>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
