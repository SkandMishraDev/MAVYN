import React from "react";
import { Link } from "@/components/Link";
import { IconPlaceholder } from "@/components/ui/Icons";

export default function OurModel() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-blue-50 to-white">
        <div className="container animate-in fade-in slide-in-from-top-12 duration-500">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-sora font-bold mb-6 text-gray-900">
              Why Choose MAVYN
            </h1>
            <p className="text-lg md:text-xl text-gray-600">
              Discover what sets us apart: real experience, integrated
              solutions, local insight, and measurable impact.
            </p>
          </div>
        </div>
      </section>

      {/* Four Key Reasons Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container animate-in fade-in duration-700 delay-150">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Reason 1 */}
            <div className="p-8 bg-gradient-to-br from-blue-50 to-white rounded-3xl border border-blue-200 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-blue-500 text-white">
                    <span className="text-lg font-bold">1</span>
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-sora font-bold mb-3 text-gray-900">
                    Real Experience
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Founded by banking leaders with hands-on experience in
                    compliance, operations, and transformation — we know what
                    works in the UAE financial landscape.
                  </p>
                </div>
              </div>
            </div>

            {/* Reason 2 */}
            <div className="p-8 bg-gradient-to-br from-blue-50 to-white rounded-3xl border border-blue-200 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-blue-500 text-white">
                    <span className="text-lg font-bold">2</span>
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-sora font-bold mb-3 text-gray-900">
                    Integrated Solutions
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    We combine advisory, digital, and staffing into one seamless
                    framework — delivering end-to-end execution, not just
                    advice.
                  </p>
                </div>
              </div>
            </div>

            {/* Reason 3 */}
            <div className="p-8 bg-gradient-to-br from-blue-50 to-white rounded-3xl border border-blue-200 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-blue-500 text-white">
                    <span className="text-lg font-bold">3</span>
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-sora font-bold mb-3 text-gray-900">
                    Local Insight, Global Standards
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Deep understanding of CBUAE and FATF regulations, backed by
                    global best practices and proven delivery models.
                  </p>
                </div>
              </div>
            </div>

            {/* Reason 4 */}
            <div className="p-8 bg-gradient-to-br from-green-50 to-white rounded-3xl border border-green-200 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-green-600 text-white">
                    <span className="text-lg font-bold">4</span>
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-sora font-bold mb-3 text-gray-900">
                    Measurable Impact
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Every engagement is governed by clear SLAs, quality metrics,
                    and outcome tracking — ensuring real results, not reports.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container animate-in fade-in duration-700 delay-300">
          <h2 className="text-3xl font-sora font-bold mb-12 text-center text-gray-900">
            How We Compare
          </h2>
          <div className="overflow-x-auto max-w-5xl mx-auto bg-white rounded-3xl border border-gray-200 shadow-xl">
            <table className="w-full text-sm">
              <thead className="bg-blue-50">
                <tr className="border-b border-gray-200">
                  <th className="text-left p-4 font-semibold text-gray-900 w-1/4">
                    Factor
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-500 w-3/8">
                    The Old Way (Fragmented Vendors)
                  </th>
                  <th className="text-left p-4 font-semibold text-indigo-700 w-3/8">
                    The MAVYN Way (Our Promise)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 font-medium align-top">Expertise</td>
                  <td className="p-4 text-gray-600 align-top">
                    Generalist consultants or siloed BPO/Tech managers. Limited
                    bank-side operational experience.
                  </td>
                  <td className="p-4 text-gray-900 align-top">
                    <strong>Led by Muna Salvi (Founder) & Vivek Tiwari (Co-Founder).</strong> 50+ years
                    combined as UAE bank-side Heads of Compliance, Digital, CX,
                    and Operations.
                  </td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 font-medium align-top">Integration</td>
                  <td className="p-4 text-gray-600 align-top">
                    Compliance team ≠ Digital team ≠ CX team. Silos,
                    miscommunication, and finger-pointing.
                  </td>
                  <td className="p-4 text-gray-900 align-top">
                    <strong>One unified team.</strong> Compliance, digital, and
                    CX work together seamlessly. No silos.
                  </td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 font-medium align-top">Speed</td>
                  <td className="p-4 text-gray-600 align-top">
                    Weeks to months. Coordination overhead. Slow
                    decision-making.
                  </td>
                  <td className="p-4 text-gray-900 align-top">
                    <strong>Days to weeks.</strong> We move fast because we
                    understand the full picture.
                  </td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 font-medium align-top">Cost</td>
                  <td className="p-4 text-gray-600 align-top">
                    Multiple vendors = multiple invoices. Hidden costs. Scope
                    creep.
                  </td>
                  <td className="p-4 text-gray-900 align-top">
                    <strong>Predictable pricing.</strong> One partner, one
                    invoice. No hidden surprises.
                  </td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 font-medium align-top">Accountability</td>
                  <td className="p-4 text-gray-600 align-top">
                    Blame-shifting between vendors. No single point of
                    accountability.
                  </td>
                  <td className="p-4 text-gray-900 align-top">
                    <strong>We own the outcome.</strong> Your success is our
                    success. Period.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-blue-700 flex-grow flex items-center">
        <div className="container w-full">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-sora font-bold mb-6">
              Ready to Experience the MAVYN Difference?
            </h2>
            <p className="text-lg text-indigo-100 mb-8">
              Let's discuss how our integrated approach can transform your
              banking operations.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 transform hover:-translate-y-0.5 active:translate-y-0 bg-white text-blue-600 hover:bg-gray-100 shadow-lg h-11 rounded-full px-8 text-base"
            >
              Contact Us Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
