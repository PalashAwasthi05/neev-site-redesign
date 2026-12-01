import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";

const NotFound = () => {
  const location = useLocation();
  const { ref, isVisible } = useScrollAnimation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="site-not-found">
      <Helmet>
        <title>Page Not Found | Neev</title>
        <meta name="description" content="The page you are looking for does not exist. Return to Neev to explore our enterprise data archiving and information lifecycle solutions." />
        <meta name="robots" content="noindex, follow" />
        <meta property="og:title" content="Page Not Found | Neev" />
        <meta property="og:description" content="The page you are looking for does not exist. Return to Neev to explore our enterprise data archiving and information lifecycle solutions." />
        <meta property="og:type" content="website" />
      </Helmet>
      <div 
        ref={ref as React.RefObject<HTMLDivElement>}
        className={`text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <h1 className={`mb-4 text-4xl font-bold transition-all duration-1000 delay-100 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'
        }`} data-reveal>404</h1>
        <p className={`mb-4 text-xl text-gray-600 transition-all duration-1000 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}>Oops! Page not found</p>
        <a 
          href="/" 
          className={`text-blue-500 underline hover:text-blue-700 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
