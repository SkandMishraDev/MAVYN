import React, { useState, useEffect, useRef } from "react";
import { Link } from "./Link";
import Logo from "./Logo";

import { IconPlaceholder } from "./ui/Icons";
import { cn } from "@/lib/utils";
import { useRouter } from "@/contexts/RouterContext";

const services = [
  {
    slug: "managed-compliance-kyc-aml",
    title: "KYC/AML Solutions",
    icon: "Shield",
  },
  {
    slug: "sme-onboarding-as-a-service",
    title: "Customer Engagement",
    icon: "Users",
  },
  {
    slug: "digital-journey-transformation",
    title: "Business Process Solutions",
    icon: "Zap",
  },
  {
    slug: "customer-experience-nps",
    title: "Advisory & Staffing Solutions",
    icon: "TrendingUp",
  },
  { slug: "banking-advisory", title: "Strategic Advisory", icon: "BarChart3" },
];

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesMenuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const { navigate } = useRouter();

  const toggleMenu = () => setIsOpen(!isOpen);
  const handleMobileLinkClick = () => setIsOpen(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        servicesMenuRef.current &&
        !servicesMenuRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        const menuButton = headerRef.current.querySelector(
          'button[aria-label="Toggle menu"]'
        );
        if (!menuButton || !menuButton.contains(event.target as Node)) {
          setIsOpen(false);
        }
      }
    };

    if (typeof window !== "undefined") {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm"
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link
          href="/"
          className="flex-shrink-0"
          onClick={() => {
            setServicesOpen(false);
            setIsOpen(false);
          }}
        >
          <Logo className="text-gray-900" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-3">
          <Link
            href="/about-us"
            className="inline-flex items-center gap-2 h-10 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <span>Who We Are</span>
          </Link>

          {/* Services Dropdown */}
          <div className="relative" ref={servicesMenuRef}>
            <button
              onMouseDown={e => {
                e.preventDefault();
                setServicesOpen(!servicesOpen);
              }}
              onMouseEnter={() => setServicesOpen(true)}
              aria-expanded={servicesOpen}
              className={cn(
                "group inline-flex items-center gap-2 h-10 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors",
                servicesOpen && "bg-gray-100"
              )}
            >
              <span>Solutions</span>
              <IconPlaceholder
                name="ChevronDown"
                size={16}
                className={cn(
                  "transition duration-200",
                  servicesOpen && "rotate-180"
                )}
              />
            </button>

            {/* Dropdown Content */}
            <div
              onMouseLeave={() => setServicesOpen(false)}
              className={cn(
                "absolute right-0 top-full w-auto min-w-[500px] z-50 transition-all duration-300 ease-out origin-top",
                servicesOpen
                  ? "opacity-100 scale-100 visible mt-2"
                  : "opacity-0 scale-95 invisible"
              )}
            >
              <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-4">
                <div className="grid grid-cols-1 gap-2">
                  {services.map(service => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-blue-50 transition-colors group"
                      onClick={() => setServicesOpen(false)}
                    >
                      <IconPlaceholder
                        name={service.icon}
                        className="text-blue-600 mt-1 group-hover:scale-110 transition-transform"
                        size={20}
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">
                          {service.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/insights"
            className="inline-flex items-center gap-2 h-10 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <span>Insights</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 h-10 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <span>Get in Touch</span>
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <IconPlaceholder name="X" size={24} />
          ) : (
            <IconPlaceholder name="Menu" size={24} />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="container py-4 flex flex-col gap-2">
            <Link
              href="/about-us"
              className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
              onClick={handleMobileLinkClick}
            >
              <span>Who We Are</span>
            </Link>

            <div className="px-4 py-2">
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center justify-between w-full text-gray-700 hover:text-blue-600 transition-colors"
              >
                <span className="font-medium">Solutions</span>
                <div className="flex items-center gap-2">
                  <IconPlaceholder
                    name="ChevronDown"
                    size={16}
                    className={cn(
                      "transition duration-200",
                      servicesOpen && "rotate-180"
                    )}
                  />
                </div>
              </button>
              {servicesOpen && (
                <div className="mt-2 pl-4 space-y-2">
                  {services.map(service => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="block py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                      onClick={handleMobileLinkClick}
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/insights"
              className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
              onClick={handleMobileLinkClick}
            >
              <span>Insights</span>
            </Link>

            <Link
              href="/contact"
              className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
              onClick={handleMobileLinkClick}
            >
              <span>Get in Touch</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
