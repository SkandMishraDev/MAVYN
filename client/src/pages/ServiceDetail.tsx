import React from "react";
import { Link } from "@/components/Link";
import { IconPlaceholder } from "@/components/ui/Icons";
import { useRouter } from "@/contexts/RouterContext";

interface ServiceDetailProps {
  slug: string;
}

const serviceDetails: Record<string, any> = {
  "managed-compliance-kyc-aml": {
    title: "KYC/AML Solutions",
    icon: "Shield",
    heroImage:
      "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    subtitle: "Streamline compliance and accelerate customer onboarding",
    overview:
      "End-to-end KYC/AML services with AI-powered screening and regulatory reporting to ensure full compliance while reducing onboarding time.",
    metrics: [
      { value: "70%", label: "Faster onboarding" },
      { value: "100%", label: "Regulatory compliance" },
      { value: "50%", label: "Cost reduction" },
    ],
    sections: [
      {
        title: "What We Deliver",
        description:
          "Our comprehensive KYC/AML solutions combine regulatory expertise with cutting-edge technology to deliver seamless compliance management.",
        items: [
          "AI-powered customer screening and verification",
          "Automated regulatory reporting to CBUAE and FATF standards",
          "Real-time sanctions screening and risk scoring",
          "KYC remediation and ongoing monitoring",
          "Full audit trail and documentation management",
        ],
      },
      {
        title: "Outcome",
        description:
          "Achieve complete regulatory confidence while dramatically reducing onboarding time and operational costs.",
        items: [
          "70% reduction in customer onboarding time",
          "100% compliance with UAE regulatory requirements",
          "50% reduction in compliance operational costs",
          "Enhanced customer experience with faster approvals",
          "Reduced regulatory risk and audit findings",
        ],
      },
    ],
  },
  "sme-onboarding-as-a-service": {
    title: "Customer Engagement",
    icon: "Users",
    heroImage:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    subtitle: "Build loyalty through data-driven customer engagement",
    overview:
      "Measure and improve customer satisfaction with real-time NPS tracking, VOC analytics, and AI-powered engagement models that drive retention and growth.",
    metrics: [
      { value: "+45", label: "Average NPS increase" },
      { value: "2.5x", label: "Customer retention" },
      { value: "90%", label: "Issue resolution rate" },
    ],
    sections: [
      {
        title: "What We Deliver",
        description:
          "Transform customer feedback into actionable insights that drive loyalty and business growth.",
        items: [
          "Real-time NPS tracking and analysis",
          "Voice of Customer (VOC) analytics platform",
          "AI-powered engagement models and predictions",
          "Automated complaint management and resolution",
          "Customer journey mapping and optimization",
        ],
      },
      {
        title: "Outcome",
        description:
          "Drive measurable improvements in customer satisfaction, retention, and lifetime value.",
        items: [
          "Average NPS increase of +45 points",
          "2.5x improvement in customer retention rates",
          "90% issue resolution rate within SLA",
          "Enhanced customer lifetime value",
          "Proactive engagement and churn prevention",
        ],
      },
    ],
  },
  "digital-journey-transformation": {
    title: "Business Process Solutions",
    icon: "Zap",
    heroImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    subtitle:
      "Simplify operations and enhance control through process excellence",
    overview:
      "Combine process engineering, digital automation, and domain expertise to deliver compliant, cost-efficient, and future-ready operational solutions.",
    metrics: [
      { value: "60%", label: "Process efficiency gain" },
      { value: "45%", label: "Cost reduction" },
      { value: "100%", label: "SLA compliance" },
    ],
    sections: [
      {
        title: "What We Deliver",
        description:
          "End-to-end business process transformation that combines lean methodology with digital automation.",
        items: [
          "Process engineering and optimization",
          "Digital automation with RPA and workflow tools",
          "Operating model design and implementation",
          "Governance frameworks and controls",
          "Performance monitoring and continuous improvement",
        ],
      },
      {
        title: "Outcome",
        description:
          "Achieve operational excellence with measurable improvements in efficiency, cost, and compliance.",
        items: [
          "60% improvement in process efficiency",
          "45% reduction in operational costs",
          "100% SLA compliance and performance",
          "Scalable and future-ready operations",
          "Enhanced control and governance",
        ],
      },
    ],
  },
  "customer-experience-nps": {
    title: "Advisory & Staffing Solutions",
    icon: "TrendingUp",
    heroImage:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    subtitle: "Expert guidance and flexible talent for strategic initiatives",
    overview:
      "Access specialized expertise and scalable resources for banking advisory, risk management, compliance excellence, and digital transformation projects.",
    metrics: [
      { value: "200+", label: "Expert consultants" },
      { value: "48hrs", label: "Resource deployment" },
      { value: "95%", label: "Client satisfaction" },
    ],
    sections: [
      {
        title: "What We Deliver",
        description:
          "Flexible staffing and advisory services that combine consulting rigor with operational delivery excellence.",
        items: [
          "Banking and financial services advisory",
          "Risk management and compliance expertise",
          "Digital transformation specialists",
          "Project-based and managed resource models",
          "Performance-based SLAs and governance",
        ],
      },
      {
        title: "Outcome",
        description:
          "Access world-class expertise on demand with rapid deployment and assured quality.",
        items: [
          "Access to 200+ expert consultants",
          "Resource deployment within 48 hours",
          "95% client satisfaction rating",
          "Flexible capacity to scale up or down",
          "Cost-effective alternative to permanent hiring",
        ],
      },
    ],
  },
  "banking-advisory": {
    title: "Strategic Advisory",
    icon: "BarChart3",
    heroImage:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    subtitle:
      "Transform vision into reality with data-driven market intelligence",
    overview:
      "Analyze market dynamics, competitive landscapes, and financial viability to de-risk investments and accelerate growth—delivering the insights you need to make confident, high-impact business decisions in the UAE market.",
    metrics: [
      { value: "85%", label: "Decision confidence" },
      { value: "40%", label: "Faster market entry" },
      { value: "30%", label: "Risk reduction" },
    ],
    sections: [
      {
        title: "What We Deliver",
        description:
          "Comprehensive market intelligence and strategic advisory services to support your most critical business decisions.",
        items: [
          "Market dynamics and competitive analysis",
          "Financial viability and investment assessment",
          "Market entry strategy and execution planning",
          "Risk assessment and mitigation strategies",
          "Growth acceleration and expansion advisory",
        ],
      },
      {
        title: "Outcome",
        description:
          "Make confident, data-driven decisions that accelerate growth and minimize risk in the UAE market.",
        items: [
          "85% increase in decision confidence",
          "40% faster market entry and expansion",
          "30% reduction in investment risk",
          "Enhanced competitive positioning",
          "Accelerated revenue growth and market share",
        ],
      },
    ],
  },
};

export default function ServiceDetail({ slug }: ServiceDetailProps) {
  const service = serviceDetails[slug];
  const { navigate } = useRouter();

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Service Not Found
          </h1>
          <Link
            href="/services"
            className="text-blue-600 hover:text-indigo-700"
          >
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  const handleApplyNow = () => {
    navigate("/contact");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Banner Section with Background Image */}
      <section
        className="py-24 md:py-32 bg-cover bg-center bg-no-repeat relative min-h-[400px] md:min-h-[500px] flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${service.heroImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container relative z-10 animate-in fade-in slide-in-from-top-12 duration-500 w-full">
          <div className="max-w-3xl mx-auto text-center text-white">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full">
                <IconPlaceholder
                  name={service.icon}
                  className="text-white"
                  size={48}
                />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-sora font-bold mb-6">
              {service.title}
            </h1>
            <p className="text-lg md:text-xl text-gray-100 mb-8">
              {service.subtitle}
            </p>
            <button
              onClick={handleApplyNow}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 transform hover:-translate-y-0.5 active:translate-y-0 bg-white text-blue-600 hover:bg-gray-100 shadow-lg h-11 rounded-full px-8 text-base"
            >
              Apply Now
            </button>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 md:py-24">
        <div className="container animate-in fade-in duration-700 delay-150">
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed mb-12">
              {service.overview}
            </p>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      {service.metrics && (
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container animate-in fade-in duration-700 delay-200">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-sora font-bold mb-12 text-center text-gray-900">
                Key Metrics
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {service.metrics.map((metric: any, index: number) => (
                  <div
                    key={index}
                    className="p-8 bg-white rounded-2xl border border-gray-200 shadow-lg text-center"
                  >
                    <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-3">
                      {metric.value}
                    </div>
                    <div className="text-gray-700 text-lg">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Service Sections */}
      <section className="py-16 md:py-24 flex-grow">
        <div className="container animate-in fade-in duration-700 delay-300">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {service.sections.map((section: any, index: number) => (
                <div
                  key={index}
                  className="p-8 bg-white rounded-2xl border border-gray-200 shadow-lg"
                >
                  <h3 className="text-2xl font-sora font-bold mb-4 text-gray-900">
                    {section.title}
                  </h3>
                  <p className="text-gray-700 mb-6">{section.description}</p>
                  <ul className="space-y-2">
                    {section.items.map((item: string, itemIndex: number) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        <IconPlaceholder
                          name="CheckCircle"
                          size={20}
                          className="text-blue-600 flex-shrink-0 mt-0.5"
                        />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="container animate-in fade-in duration-700 delay-600">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-sora font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              Let's discuss how this solution can help you achieve your business
              goals.
            </p>
            <button
              onClick={handleApplyNow}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 transform hover:-translate-y-0.5 active:translate-y-0 bg-white text-blue-600 hover:bg-gray-100 shadow-lg h-11 rounded-full px-8 text-base"
            >
              Contact Us Today
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
