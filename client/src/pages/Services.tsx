import { Link } from "@/components/Link";
import { IconPlaceholder } from "@/components/ui/Icons";
import { useRouter } from "@/contexts/RouterContext";

const services = [
  {
    slug: "managed-compliance-kyc-aml",
    title: "KYC/AML Solutions",
    icon: "Shield",
    description:
      "End-to-end KYC/AML services with AI-powered screening and regulatory reporting.",
    details:
      "Streamline compliance and accelerate customer onboarding with our comprehensive KYC/AML solutions.",
  },
  {
    slug: "sme-onboarding-as-a-service",
    title: "Customer Engagement",
    icon: "Users",
    description: "Build loyalty through data-driven customer engagement.",
    details:
      "Measure and improve customer satisfaction with real-time NPS tracking and VOC analytics.",
  },
  {
    slug: "digital-journey-transformation",
    title: "Business Process Solutions",
    icon: "Zap",
    description:
      "Simplify operations and enhance control through process excellence.",
    details:
      "Combine process engineering, digital automation, and domain expertise for operational excellence.",
  },
  {
    slug: "customer-experience-nps",
    title: "Advisory & Staffing Solutions",
    icon: "TrendingUp",
    description:
      "Expert guidance and flexible talent for strategic initiatives.",
    details:
      "Access specialized expertise and scalable resources for banking advisory and digital transformation.",
  },
  {
    slug: "banking-advisory",
    title: "Strategic Advisory",
    icon: "BarChart3",
    description:
      "Transform vision into reality with data-driven market intelligence.",
    details:
      "Analyze market dynamics and financial viability to de-risk investments and accelerate growth.",
  },
];

export default function Services() {
  const { navigate } = useRouter();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-blue-50 to-white">
        <div className="container animate-in fade-in slide-in-from-top-12 duration-500">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-sora font-bold mb-6 text-gray-900">
              Our Solutions
            </h1>
            <p className="text-lg md:text-xl text-gray-600">
              Tailored expertise for banks and corporates across the UAE.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 flex-grow">
        <div className="container animate-in fade-in duration-700 delay-150">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map(service => (
              <div
                key={service.slug}
                className="p-8 bg-white rounded-3xl border border-gray-200 shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer group flex flex-col"
                onClick={() => navigate(`/services/${service.slug}`)}
              >
                <IconPlaceholder
                  name={service.icon}
                  className="text-blue-600 mb-5 group-hover:scale-110 transition-transform"
                  size={40}
                />
                <h3 className="text-xl font-sora font-bold mb-3 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600 mb-6 flex-grow">
                  {service.description}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-indigo-700 transition-colors"
                >
                  Learn More
                  <IconPlaceholder name="ArrowRight" size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
