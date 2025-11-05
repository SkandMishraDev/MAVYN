import { useState } from "react";
import { IconPlaceholder } from "@/components/ui/Icons";
import AnimatedSection from "@/components/AnimatedSection";
import { useParallax } from "@/hooks/useParallax";
import { Link } from "@/components/Link";
import Assessment from "@/components/Assessment";
import { assessments as assessmentData } from "@/data/assessmentData";

export default function Insights() {
  const parallaxOffset = useParallax(0.3);
  const [activeAssessment, setActiveAssessment] = useState<string | null>(null);

  const currentAssessment = assessmentData.find(a => a.id === activeAssessment);
  const challenges = [
    {
      number: 1,
      title: "Lack of In-House Expertise",
      description:
        "Shortage of compliance and cybersecurity experts leaves businesses vulnerable.",
    },
    {
      number: 2,
      title: "Fragmented Tools & Policies",
      description:
        "Inconsistent practices from using disparate compliance tools.",
    },
    {
      number: 3,
      title: "Rapidly Changing Laws",
      description:
        "Fast-paced regulatory changes in data protection and cybersecurity.",
    },
    {
      number: 4,
      title: "Cross-Border Data Transfers",
      description:
        "Complex data residency and privacy requirements across jurisdictions.",
    },
  ];

  const deliveryMethods = [
    {
      icon: "Target",
      title: "Specialist Expertise",
      description:
        "Deep knowledge of UAE regulations and practical implementation experience.",
    },
    {
      icon: "Zap",
      title: "Execution-Driven",
      description:
        "We don't just advise—we implement, manage, and deliver measurable outcomes.",
    },
    {
      icon: "TrendingUp",
      title: "Continuous Monitoring",
      description:
        "Stay ahead of regulatory changes with proactive risk assessments and updates.",
    },
  ];

  const frameworks = [
    {
      icon: "Shield",
      title: "PDPL 2021",
      description:
        "Personal Data Protection Law governing data processing, storage, and usage with strict consent requirements.",
    },
    {
      icon: "AlertTriangle",
      title: "AML-CFT Laws",
      description:
        "Anti-Money Laundering and Counter-Terrorism Financing regulations requiring due diligence and reporting.",
    },
    {
      icon: "Lock",
      title: "Cybercrime Law",
      description:
        "Criminalizes hacking, data theft, and digital platform misuse—requiring robust cybersecurity measures.",
    },
    {
      icon: "FileText",
      title: "ESR",
      description:
        "Economic Substance Regulations ensuring entities have substantial operations in the UAE.",
    },
    {
      icon: "Users",
      title: "UBO Rules",
      description:
        "Ultimate Beneficial Ownership regulations requiring disclosure of company ownership structures.",
    },
    {
      icon: "DollarSign",
      title: "VAT Compliance",
      description:
        "Tax compliance introduced in 2018, requiring proper documentation and reporting.",
    },
  ];

  const assessments = [
    {
      icon: "FileText",
      title: "Business Solutions Readiness",
      description:
        "Assess your organization's operational efficiency, process maturity, and business process optimization capabilities.",
      color: "from-blue-500 to-blue-700",
      bgColor: "bg-blue-50",
      iconBg: "bg-blue-500",
    },
    {
      icon: "Shield",
      title: "Compliance & KYC/AML Readiness",
      description:
        "Evaluate your KYC/AML infrastructure, compliance automation level, and regulatory risk management capabilities.",
      color: "from-blue-500 to-pink-500",
      bgColor: "bg-pink-50",
      iconBg: "bg-blue-500",
    },
    {
      icon: "Zap",
      title: "Digital Transformation Readiness",
      description:
        "Measure your digital maturity, technology adoption, customer experience capabilities, and innovation readiness.",
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-green-50",
      iconBg: "bg-green-500",
    },
  ];

  const benefits = [
    {
      icon: "Target",
      title: "Identify Gaps",
      description:
        "Discover specific areas where your organization can improve",
    },
    {
      icon: "BarChart",
      title: "Benchmark Performance",
      description: "See how you compare to industry best practices",
    },
    {
      icon: "Lightbulb",
      title: "Get Expert Guidance",
      description: "Receive tailored recommendations from MAVYN specialists",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-blue-600/90 to-blue-700/90 overflow-hidden group">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 ease-out group-hover:scale-110"
          style={{ 
            backgroundImage: 'url(/insights-banner.jpg)',
            transform: `translateY(${parallaxOffset}px)`
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-blue-700/90" />
        <div className="container relative z-10">
          <AnimatedSection className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-sora font-bold mb-6 text-white">
              Navigating UAE's Regulatory Landscape
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Stay ahead of evolving regulations with expert guidance and
              practical compliance solutions.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Top Compliance Challenges */}
      <AnimatedSection delay={100}>
        <section className="py-16 md:py-24 bg-white">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-sora font-bold mb-4 text-gray-900">
                  Top Compliance Challenges in 2025
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {challenges.map((challenge, index) => (
                  <AnimatedSection key={index} delay={index * 100}>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xl font-bold">
                          {challenge.number}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-sora font-bold mb-2 text-gray-900">
                          {challenge.title}
                        </h3>
                        <p className="text-gray-600">{challenge.description}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* How MAVYN Delivers */}
      <AnimatedSection delay={200}>
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-sora font-bold mb-4 text-gray-900">
                  How MAVYN Delivers Compliance Excellence
                </h2>
                <p className="text-lg text-gray-600">
                  We bridge the gap between regulatory requirements and
                  operational reality.
                </p>
              </div>
{/*animationn change*/}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {deliveryMethods.map((method, index) => (
                  <AnimatedSection key={index} delay={index * 100}>
                    <div className= "bg-white rounded-2xl p-6 shadow-md border border-gray-200 hover:shadow-2xl hover:border-blue-300 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 flex flex-col h-full w-full cursor-pointer">
                      <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-6">
                        <IconPlaceholder
                          name={method.icon as any}
                          className="text-blue-600"
                          size={32}
                        />
                      </div>
                      <h3 className="text-xl font-sora font-bold mb-3 text-gray-900">
                        {method.title}
                      </h3>
                      <p className="text-gray-600">{method.description}</p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Key Regulatory Frameworks */}
      <AnimatedSection delay={300}>
        <section className="py-16 md:py-24 bg-white">
          <div className="container">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-sora font-bold mb-4 text-gray-900">
                  Key UAE Regulatory Frameworks
                </h2>
                <p className="text-lg text-gray-600">
                  Understanding and adhering to these frameworks is critical for
                  business success in the UAE.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {frameworks.map((framework, index) => (
                  <AnimatedSection key={index} delay={index * 50} className="flex">
                    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200 hover:shadow-2xl hover:border-blue-300 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 flex flex-col h-full w-full cursor-pointer">
                      <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                        <IconPlaceholder
                          name={framework.icon as any}
                          className="text-blue-600"
                          size={24}
                        />
                      </div>
                      <h3 className="text-lg font-sora font-bold mb-2 text-gray-900">
                        {framework.title}
                      </h3>
                      <p className="text-sm text-gray-600 flex-grow">
                        {framework.description}
                      </p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Assessment Section */}
      <AnimatedSection delay={400}>
        <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-blue-50">
          <div className="container">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-sora font-bold mb-4 text-gray-900">
                  Assess Your Organization's Readiness
                </h2>
                <p className="text-lg text-gray-600">
                  Choose an assessment to discover where your organization
                  stands and receive personalized recommendations from MAVYN
                  experts.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {assessments.map((assessment, index) => (
                  <AnimatedSection
                    key={index}
                    delay={index * 100}
                    className="flex"
                  >
                    <div
                      className={`${assessment.bgColor} rounded-3xl p-8 shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full w-full`}
                    >
                      <div
                        className={`w-16 h-16 rounded-2xl ${assessment.iconBg} flex items-center justify-center mb-6`}
                      >
                        <IconPlaceholder
                          name={assessment.icon as any}
                          className="text-white"
                          size={32}
                        />
                      </div>
                      <h3 className="text-xl font-sora font-bold mb-3 text-gray-900">
                        {assessment.title}
                      </h3>
                      <p className="text-gray-700 mb-6 flex-grow">
                        {assessment.description}
                      </p>
                      <button
                        onClick={() => {
                          const assessmentId =
                            assessment.title === "Business Solutions Readiness"
                              ? "business-solutions"
                              : assessment.title ===
                                  "Compliance & KYC/AML Readiness"
                                ? "compliance-kyc-aml"
                                : "digital-transformation";
                          setActiveAssessment(assessmentId);
                        }}
                        className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transform hover:-translate-y-0.5 active:translate-y-0 bg-gradient-to-r ${assessment.color} text-white hover:shadow-lg h-11 px-8 w-full`}
                      >
                        Start Assessment
                        <IconPlaceholder name="ArrowRight" size={16} />
                      </button>
                    </div>
                  </AnimatedSection>
                ))}
              </div>

              {/* Why Take Assessments */}
              <AnimatedSection delay={500}>
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl">
                  <h3 className="text-2xl md:text-3xl font-sora font-bold mb-8 text-center text-gray-900">
                    Why Take These Assessments?
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                      <div key={index} className="text-center">
                        <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                          <IconPlaceholder
                            name={benefit.icon as any}
                            className="text-blue-600"
                            size={32}
                          />
                        </div>
                        <h4 className="text-xl font-sora font-bold mb-2 text-gray-900">
                          {benefit.title}
                        </h4>
                        <p className="text-gray-600">{benefit.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection delay={600}>
        <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-blue-700">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center text-white">
              <h2 className="text-3xl md:text-4xl font-sora font-bold mb-6">
                Ready to Strengthen Your Compliance Posture?
              </h2>
              <p className="text-lg md:text-xl mb-8 opacity-90">
                Let MAVYN guide you through the UAE's regulatory landscape with
                expert insights and practical solutions.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 transform hover:-translate-y-0.5 active:translate-y-0 bg-white text-blue-600 hover:bg-gray-50 shadow-lg hover:shadow-xl h-12 px-8 text-base"
              >
                Schedule a Consultation
                <IconPlaceholder name="ArrowRight" size={18} />
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Assessment Modal */}
      {currentAssessment && (
        <Assessment
          assessment={currentAssessment}
          onClose={() => setActiveAssessment(null)}
        />
      )}
    </div>
  );
}
