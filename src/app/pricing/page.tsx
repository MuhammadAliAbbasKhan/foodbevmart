import Link from "next/link";
import { FaCheck } from "react-icons/fa";

export default function PricingPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-[#060A5D] text-white py-24 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Simple, transparent pricing</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Whether you&apos;re sourcing products or selling them globally, our platform is designed to scale with your business.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 -mt-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Buyer Card */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col h-full relative group hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute top-0 left-0 w-full h-2 bg-[#0166FF]"></div>
              <div className="p-10">
                <div className="inline-block px-4 py-1.5 rounded-full bg-[#E3F0FF] text-[#0166FF] font-bold text-sm tracking-wide mb-6">FOR BUYERS</div>
                <h2 className="text-4xl font-extrabold text-[#060A5D] mb-2">Free Forever</h2>
                <p className="text-gray-500 mb-8">Access the world&apos;s largest verified supplier network.</p>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-5xl font-black text-[#060A5D]">€0</span>
                  <span className="text-gray-500 font-medium">/ month</span>
                </div>
                
                <ul className="space-y-4 mb-10">
                  {["Unlimited supplier searches", "Access to 5000+ categories", "AI-powered matching with Sofia", "Direct messaging and negotiations", "Quote and sample requests"].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700">
                      <FaCheck className="text-[#0166FF] mt-1 flex-shrink-0" />
                      <span className="font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-10 bg-gray-50 mt-auto border-t border-gray-100">
                <Link href="/register?type=buyer" className="block w-full py-4 text-center rounded-xl bg-[#060A5D] text-white font-bold hover:bg-[#0011FF] transition-colors">
                  Create Free Buyer Account
                </Link>
              </div>
            </div>

            {/* Supplier Card */}
            <div className="bg-[#060A5D] text-white rounded-3xl shadow-xl overflow-hidden flex flex-col h-full relative group hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#0166FF] to-blue-300"></div>
              <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#0166FF] rounded-full blur-[80px] opacity-20 pointer-events-none"></div>
              
              <div className="p-10 relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white border border-white/20 font-bold text-sm tracking-wide">FOR SUPPLIERS</div>
                  <span className="text-sm font-bold text-[#0166FF] bg-white px-3 py-1 rounded-full shadow-sm">POPULAR</span>
                </div>
                
                <h2 className="text-4xl font-extrabold mb-2">Pro Supplier</h2>
                <p className="text-blue-200 mb-8">Get guaranteed visibility and unlimited leads.</p>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-5xl font-black text-white">€199</span>
                  <span className="text-blue-200 font-medium">/ month</span>
                </div>
                
                <ul className="space-y-4 mb-10">
                  {["Guaranteed top-3 search ranking", "Unlimited response to buyer RFQs", "Advanced market analytics dashboard", "Priority AI-matching", "0% commission on orders"].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/90">
                      <FaCheck className="text-[#0166FF] mt-1 flex-shrink-0" />
                      <span className="font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-10 bg-black/20 mt-auto border-t border-white/10 relative z-10">
                <Link href="/register?type=supplier" className="block w-full py-4 text-center rounded-xl bg-[#0166FF] text-white font-bold shadow-lg hover:bg-[#0052cc] transition-colors">
                  Start 14-Day Free Trial
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ placeholder */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-[#060A5D] mb-12">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="p-6 bg-gray-50 rounded-2xl">
              <h4 className="font-bold text-[#060A5D] mb-2">Are there any hidden fees for buyers?</h4>
              <p className="text-gray-600 text-sm">No. The platform is completely free for buyers. You negotiate directly with suppliers, and we don&apos;t take any commission on your orders.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-2xl">
              <h4 className="font-bold text-[#060A5D] mb-2">Can I cancel my supplier subscription?</h4>
              <p className="text-gray-600 text-sm">Yes, you can cancel your Pro Supplier subscription at any time from your account dashboard. There are no long-term contracts.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
