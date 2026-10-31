
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import HeroSection from "../components/HeroSection";
import OurProcess from "../components/OurProcess";
import PricingBannerSection from "../components/PricingBannerSection";
import AboutUsSection from "../components/AboutUsSection";
import BlogsSection from "../components/BlogsSection";
import ContactSection from "../components/ContactSection";
import FooterSection from "../components/FooterSection";
import Navbar from "../components/Navbar";
import PricingTable from "../components/PricingTable";
import BirdNestAnimation from '../components/BirdNestAnimation';
import OurWorks from "../components/OurWorks";
import StoriesSection from "../components/StoriesSection";
import promoimage from "../assets/images/herro/dashboard_banner.jpeg";

export default function Home() {
  const [showLoader, setShowLoader] = useState(true);
  const [showPromotion, setShowPromotion] = useState(false);
  const [hasTriggeredPromotion, setHasTriggeredPromotion] = useState(false);

  // Hide loader when animation completes
  const handleLoaderComplete = () => {
    setTimeout(() => setShowLoader(false), 500);
  };

  // Fallback: hide loader after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  // Show promotion only after user scrolls 300px
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 300 && !hasTriggeredPromotion) {
        setShowPromotion(true);
        setHasTriggeredPromotion(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasTriggeredPromotion]);

  // Disable background scrolling and close with Escape
  useEffect(() => {
    if (!showPromotion) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setShowPromotion(false);
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [showPromotion]);

  return (
    <>
      {/* Bird Nest Loader */}
      <AnimatePresence>
        {showLoader && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{
              duration: 0.8,
              ease: "easeInOut"
            }}
            className="fixed inset-0 z-50 bg-white"
            data-bird-loader="true"
          >
            <BirdNestAnimation
              onComplete={handleLoaderComplete}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Promotional Image Popup */}
      <AnimatePresence>
        {showPromotion && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-3 sm:p-5 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setShowPromotion(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Promotional offer"
          >
            <motion.div
              className="relative w-fit max-w-[90vw] overflow-hidden border-2 border-black shadow-[0_25px_80px_rgba(0,0,0,0.8)]"
              style={{
                maxHeight: '75dvh'
              }}
              initial={{
                opacity: 0,
                scale: 0.92,
                y: 20
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                scale: 0.96
              }}
              transition={{
                duration: 0.35,
                ease: "easeOut"
              }}
              onClick={(event) => event.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowPromotion(false)}
                className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-2xl leading-none text-white shadow-lg transition hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Close promotion"
              >
                &times;
              </button>

              {/* Promotion Image */}
              <img
                src={promoimage}
                alt="Special promotional offer"
                className="block h-auto w-auto max-h-[75dvh] max-w-[90vw] object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Page Content */}
      <motion.div
        initial={{
          opacity: 1,
          y: 100
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 1,
          delay: showLoader ? 0 : 0.5,
          ease: "easeOut"
        }}
        className="w-full"
      >
        <HeroSection>
          <motion.div
            className="relative z-10 w-full overflow-visible bg-[#FFF6ED] pt-16 pb-0 md:pt-24"
            initial={{
              opacity: 0,
              y: 50
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: {
                duration: 1,
                ease: [0.16, 0.77, 0.47, 0.97]
              }
            }}
            viewport={{
              once: true,
              margin: "-100px"
            }}
          >
            <div className="mx-auto max-w-[90rem] px-4 sm:px-8 md:px-14">
            </div>
          </motion.div>
        </HeroSection>

        <OurProcess />
        <OurWorks />
        <StoriesSection />
        <PricingBannerSection />
        <AboutUsSection />
        <BlogsSection />
        <ContactSection />
        <FooterSection />
      </motion.div>
    </>
  );
}
