import { IconPlaceholder } from "@/components/ui/Icons";
import AnimatedSection from "@/components/AnimatedSection";
import { useParallax } from "@/hooks/useParallax";

const teamMembers = [
  {
    name: "Muna Salvi",
    role: "Founder | Governance & Transformation Leader",
    image: "https://placehold.co/600x400/4F46E5/FFFFFF?text=Muna+Salvi",
    expertise: "Regulatory Compliance & Risk Management",
    bio: "Expert in regulatory compliance, risk management, and organizational transformation with extensive experience across UAE financial institutions and multinational corporations.",
  },
  {
    name: "Vivek Tiwari",
    role: "Co-Founder | Banking & Digital Innovation Specialist",
    image: "https://placehold.co/600x400/3730A3/FFFFFF?text=Vivek+Tiwari",
    expertise: "Digital Transformation & Customer Experience",
    bio: "Seasoned banking professional specializing in digital transformation, customer experience design, and technology-led innovation for retail and corporate banking sectors.",
  },
];

const values = [
  {
    title: "Innovation",
    icon: "Lightbulb",
    description:
      "We leverage cutting-edge technology and creative thinking to solve complex challenges.",
  },
  {
    title: "Excellence",
    icon: "CheckCircle",
    description:
      "We deliver exceptional quality in every engagement, exceeding client expectations consistently.",
  },
  {
    title: "Impact",
    icon: "Target",
    description:
      "We focus on measurable outcomes that drive real business value and sustainable growth.",
  },
];

export default function AboutUs() {
  const parallaxOffset = useParallax(0.3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-blue-600/90 to-blue-700/90 overflow-hidden group">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 ease-out group-hover:scale-110"
          style={{ 
            backgroundImage: 'url(/about-banner.jpg)',
            transform: `translateY(${parallaxOffset}px)`
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-blue-700/90" />
        <div className="container animate-in fade-in slide-in-from-top-12 duration-500 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-sora font-bold mb-6 text-white">
              About MAVYN
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              MAVYN is a UAE-born consulting firm delivering outcomes — locally
              rooted, execution-driven, and built for the realities of UAE
              banking and corporate sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <AnimatedSection className="py-16 md:py-24 bg-white">
        <div className="container animate-in fade-in duration-700 delay-150">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-sora font-bold mb-8 text-gray-900">
              Who We Are
            </h2>

            <div className="space-y-6 text-gray-700 leading-relaxed mb-12">
              <p>
                MAVYN is a UAE-born consulting firm delivering outcomes —
                locally rooted, execution-driven, and built for the realities of
                UAE banking and corporate sectors.
              </p>

              <p>
                Founded by two senior banking leaders,{" "}
                <span className="font-bold">Muna Salvi and Vivek Tiwari</span>,
                MAVYN was created to bridge a critical gap in the industry. For
                years, banks and financial institutions have had to choose
                between compliance advisors, technology vendors, or outsourcing
                teams — often managing three disconnected service providers with
                overlapping objectives.
              </p>

              <p>
                <span className="font-bold">
                  MAVYN is the first to integrate all three — advisory,
                  technology, and managed delivery — into one seamless solution.
                </span>{" "}
                Our approach combines regulatory expertise, digital capability,
                and operational execution, giving clients a single point of
                accountability for end-to-end transformation.
              </p>
            </div>

            {/* Our Purpose */}
            <div className="mb-12 p-8 bg-blue-50 rounded-2xl">
              <h3 className="text-2xl font-sora font-bold mb-4 text-gray-900">
                Our Purpose
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Bridging strategy and execution to deliver measurable impact
                while maintaining compliance and excellence for UAE
                organizations.
              </p>
            </div>

            {/* Our Values */}
            <div>
              <h3 className="text-2xl font-sora font-bold mb-8 text-gray-900">
                Our Values
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {values.map((value, idx) => (
                  <div
                    key={idx}
                    className="p-6 bg-white border border-gray-200 rounded-2xl hover:shadow-lg transition-shadow"
                  >
                    <IconPlaceholder
                      name={value.icon}
                      className="text-blue-600 mb-4"
                      size={32}
                    />
                    <h4 className="text-lg font-sora font-bold mb-3 text-gray-900">
                      {value.title}
                    </h4>
                    <p className="text-gray-600 text-sm">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Meet the Founders */}
      <AnimatedSection
        className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-blue-50"
        delay={100}
      >
        <div className="container animate-in fade-in duration-700 delay-200">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-sora font-bold mb-4 text-center text-gray-900">
              Meet the Founders
            </h2>
            <p className="text-lg text-gray-600 text-center mb-12">
              Leadership that combines decades of expertise in governance,
              transformation, banking, and digital innovation.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {teamMembers.map((member, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="h-64 bg-gradient-to-br from-indigo-200 to-purple-200 flex items-center justify-center">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <div className="mb-4 pb-4 border-b-2 border-blue-600">
                      <h3 className="text-2xl font-sora font-bold text-gray-900 mb-1">
                        {member.name}
                      </h3>
                      <p className="text-blue-600 font-semibold">
                        {member.role}
                      </p>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Together at MAVYN */}
      <AnimatedSection className="py-16 md:py-24 bg-white" delay={200}>
        <div className="container animate-in fade-in duration-700 delay-300">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-sora font-bold mb-6 text-gray-900">
              Together at MAVYN
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Muna and Vivek bring complementary expertise — one rooted in
              governance and transformation, the other in banking innovation and
              digital leadership. Together, they've built a firm that doesn't
              just advise on compliance or deliver technology — they orchestrate
              complete business transformation for UAE banks and corporates.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
