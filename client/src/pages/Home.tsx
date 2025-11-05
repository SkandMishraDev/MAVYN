import React from "react";
import { Link } from "@/components/Link";
import { IconPlaceholder } from "@/components/ui/Icons";
import { useRouter } from "@/contexts/RouterContext";
import Testimonials from "@/components/Testimonials";
import NavBadge from "@/components/NavBadge";
import AnimatedSection from "@/components/AnimatedSection";

const services = [
  {
    slug: "managed-compliance-kyc-aml",
    title: "KYC/AML Solutions",
    icon: "Shield",
    description:
      "End-to-end KYC/AML services with AI-powered screening and regulatory reporting.",
  },
  {
    slug: "sme-onboarding-as-a-service",
    title: "Customer Engagement",
    icon: "Users",
    description:
      "Streamline customer onboarding and engagement across all touchpoints.",
  },
  {
    slug: "digital-journey-transformation",
    title: "Business Process Solutions",
    icon: "Zap",
    description: "Transform your business processes with digital innovation.",
  },
  {
    slug: "customer-experience-nps",
    title: "Advisory & Staffing Solutions",
    icon: "TrendingUp",
    description:
      "Expert advisory and staffing solutions for your organization.",
  },
  {
    slug: "banking-advisory",
    title: "Strategic Advisory",
    icon: "BarChart3",
    description: "Strategic guidance for banking and corporate transformation.",
  },
];

const trackRecord = [
  { metric: "50+", label: "Years Combined Experience", icon: "BarChart3" },
  { metric: "10,000+", label: "KYC/ODD Cases Completed", icon: "Users" },
  { metric: "99%", label: "SLA Adherence", icon: "CheckCircle" },
  { metric: "UAE & GCC", label: "Regional Coverage", icon: "Globe" },
];

export default function Home() {
  const { navigate } = useRouter();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section with Dubai Background */}
      <section
        className="relative py-32 md:py-48 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(37, 99, 235, 0.85) 0%, rgba(59, 130, 246, 0.75) 50%, rgba(96, 165, 250, 0.65) 100%), url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070')`,
        }}
      >
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-white leading-tight">
              Empowering your vision, with our innovation
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-3xl mx-auto">
              Integrated advisory, digital, and delivery solutions for banks and
              corporates across the UAE.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate("/services")}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Explore Our Solutions
              </button>
              <button
                onClick={() => navigate("/about-us")}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Meet the Founders
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <AnimatedSection className="py-20 md:py-28 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-gray-900">
              Who We Are
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              MAVYN is a UAE-born consulting firm delivering outcomes — locally
              rooted, execution-driven, and built for the realities of UAE
              banking and corporate sectors.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Our Purpose Section */}
      <AnimatedSection className="py-16 md:py-20 bg-gray-50" delay={100}>
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <IconPlaceholder
                    name="Target"
                    className="text-blue-600"
                    size={32}
                  />
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-serif font-bold mb-4 text-gray-900">
                  Our Purpose
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Bridging strategy and execution to deliver measurable impact
                  while maintaining compliance and excellence for UAE
                  organizations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Our Values Section */}
      <AnimatedSection className="py-16 md:py-24 bg-white" delay={200}>
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center text-gray-900">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="p-8 bg-white rounded-2xl border-2 border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <IconPlaceholder
                  name="Lightbulb"
                  className="text-blue-600"
                  size={24}
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                Innovation
              </h3>
              <p className="text-gray-600">
                We leverage cutting-edge technology and creative thinking to
                solve complex challenges.
              </p>
            </div>
            <div className="p-8 bg-white rounded-2xl border-2 border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <IconPlaceholder
                  name="CheckCircle"
                  className="text-blue-600"
                  size={24}
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                Excellence
              </h3>
              <p className="text-gray-600">
                We deliver exceptional quality in every engagement, exceeding
                client expectations consistently.
              </p>
            </div>
            <div className="p-8 bg-white rounded-2xl border-2 border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <IconPlaceholder
                  name="TrendingUp"
                  className="text-blue-600"
                  size={24}
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Impact</h3>
              <p className="text-gray-600">
                We focus on measurable outcomes that drive real business value
                and sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Track Record Section */}
      <AnimatedSection
        className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-blue-50"
        delay={300}
      >
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-center text-gray-900">
            Our Track Record
          </h2>
          <p className="text-lg text-gray-600 mb-12 text-center">
            Proven expertise delivering compliance and operational excellence
            across the UAE.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {trackRecord.map((item, idx) => (
              <div
                key={idx}
                className="p-8 bg-white rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <IconPlaceholder
                  name={item.icon}
                  className="text-blue-600 mx-auto mb-4"
                  size={40}
                />
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {item.metric}
                </div>
                <div className="text-sm text-gray-600">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Testimonials Section */}
      <AnimatedSection delay={400}>
        <Testimonials />
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection
        className="py-20 md:py-28 bg-gradient-to-r from-blue-600 to-blue-700"
        delay={500}
      >
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-white">
            Ready to Transform Your Banking Operations?
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Let's discuss how MAVYN can help you achieve compliance, delight
            customers, and scale efficiently.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Contact Us Today
            <IconPlaceholder name="ArrowRight" size={18} />
          </Link>
        </div>
      </AnimatedSection>
    </div>
  );
}
