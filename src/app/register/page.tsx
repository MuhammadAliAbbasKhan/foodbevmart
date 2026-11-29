import Link from "next/link";
import { FaGoogle, FaLinkedinIn, FaEnvelope, FaBuilding, FaUser } from "react-icons/fa";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Marketing/Visual */}
      <div className="hidden lg:flex lg:w-[45%] bg-[#E3F0FF] text-[#060A5D] p-12 flex-col justify-between relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-white rounded-full blur-[100px] opacity-80"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#A7C4FF] rounded-full blur-[120px] opacity-40"></div>
        
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative flex h-8 w-8 items-center justify-center">
              <div className="absolute left-0 top-0 h-4 w-8 bg-[#0166FF]"></div>
              <div className="absolute left-0 top-4 h-4 w-4 bg-[#0011FF]"></div>
            </div>
            <span className="text-[28px] font-bold tracking-tight text-[#060A5D] ml-1">Foodbevmart</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-lg mt-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Start sourcing <br/><span className="text-[#0166FF]">smarter today.</span>
          </h1>
          
          <ul className="space-y-6 mt-12">
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white border border-[#A7C4FF] flex items-center justify-center text-[#0166FF] shadow-sm">
                <FaBuilding className="text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Verified Network</h3>
                <p className="text-[#060A5D]/70 text-sm leading-relaxed">Connect with thousands of vetted manufacturers and bulk buyers worldwide.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white border border-[#A7C4FF] flex items-center justify-center text-[#0166FF] shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Better Pricing</h3>
                <p className="text-[#060A5D]/70 text-sm leading-relaxed">Negotiate directly to secure the best wholesale deals and margins.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white border border-[#A7C4FF] flex items-center justify-center text-[#0166FF] shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">AI-Powered Matching</h3>
                <p className="text-[#060A5D]/70 text-sm leading-relaxed">Our AI assistant Sofia finds exact matches for your sourcing requests instantly.</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="relative z-10 text-sm text-[#060A5D]/50 mt-10">
          © 2024 Foodbevmart. All rights reserved.
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="w-full lg:w-[55%] flex items-center justify-center p-8 bg-white relative overflow-y-auto">
        {/* Mobile Logo */}
        <div className="absolute top-8 left-8 lg:hidden">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative flex h-8 w-8 items-center justify-center">
              <div className="absolute left-0 top-0 h-4 w-8 bg-[#0166FF]"></div>
              <div className="absolute left-0 top-4 h-4 w-4 bg-[#060A5D]"></div>
            </div>
            <span className="text-[24px] font-bold tracking-tight text-[#060A5D]">Foodbevmart</span>
          </Link>
        </div>

        <div className="w-full max-w-lg mt-16 lg:mt-0 py-10">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-[#060A5D] mb-3">Create your account</h2>
            <p className="text-gray-500">Join the leading B2B food and beverage marketplace.</p>
          </div>

          <div className="flex gap-4 mb-8">
            <label className="flex-1 relative cursor-pointer group">
              <input type="radio" name="account_type" className="peer sr-only" defaultChecked />
              <div className="h-full px-4 py-4 rounded-xl border-2 border-gray-200 peer-checked:border-[#0166FF] peer-checked:bg-[#E3F0FF] hover:border-[#0166FF]/50 transition-all text-center">
                <div className="font-bold text-[#060A5D] mb-1">I'm a Buyer</div>
                <p className="text-xs text-gray-500 peer-checked:text-[#0166FF]/80">I want to source products</p>
              </div>
              <div className="absolute top-3 right-3 w-4 h-4 rounded-full border-2 border-gray-300 peer-checked:border-[#0166FF] peer-checked:bg-[#0166FF] transition-all flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-white rounded-full opacity-0 peer-checked:opacity-100"></div>
              </div>
            </label>

            <label className="flex-1 relative cursor-pointer group">
              <input type="radio" name="account_type" className="peer sr-only" />
              <div className="h-full px-4 py-4 rounded-xl border-2 border-gray-200 peer-checked:border-[#0166FF] peer-checked:bg-[#E3F0FF] hover:border-[#0166FF]/50 transition-all text-center">
                <div className="font-bold text-[#060A5D] mb-1">I'm a Supplier</div>
                <p className="text-xs text-gray-500 peer-checked:text-[#0166FF]/80">I want to sell products</p>
              </div>
              <div className="absolute top-3 right-3 w-4 h-4 rounded-full border-2 border-gray-300 peer-checked:border-[#0166FF] peer-checked:bg-[#0166FF] transition-all flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-white rounded-full opacity-0 peer-checked:opacity-100"></div>
              </div>
            </label>
          </div>

          <div className="space-y-4">
            <button className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium text-gray-700">
              <FaGoogle className="text-red-500 text-lg" />
              Sign up with Google
            </button>
            <button className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium text-gray-700">
              <FaLinkedinIn className="text-blue-600 text-lg" />
              Sign up with LinkedIn
            </button>
            
            <div className="flex items-center my-6">
              <div className="flex-1 border-t border-gray-200"></div>
              <span className="px-4 text-sm text-gray-400">or register with email</span>
              <div className="flex-1 border-t border-gray-200"></div>
            </div>

            <form className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaUser className="text-gray-400" />
                    </div>
                    <input type="text" placeholder="John" className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
                  <input type="text" placeholder="Doe" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Work Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaEnvelope className="text-gray-400" />
                  </div>
                  <input type="email" placeholder="john@company.com" className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaBuilding className="text-gray-400" />
                  </div>
                  <input type="text" placeholder="Company Ltd." className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                <input type="password" placeholder="Create a strong password" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all" />
              </div>

              <div className="flex items-start mt-4">
                <div className="flex items-center h-5">
                  <input id="terms" type="checkbox" className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-[#0166FF]/30 accent-[#0166FF]" required />
                </div>
                <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                  By signing up, you agree to our <a href="#" className="text-[#0166FF] hover:underline">Terms of Service</a> and <a href="#" className="text-[#0166FF] hover:underline">Privacy Policy</a>.
                </label>
              </div>

              <button type="button" className="w-full py-3.5 mt-2 bg-[#0166FF] text-white rounded-xl font-bold shadow-lg shadow-[#0166FF]/30 hover:bg-[#0052cc] hover:-translate-y-0.5 transition-all duration-200">
                Create Account
              </button>
            </form>

            <p className="text-center text-sm text-gray-600 mt-8">
              Already have an account? <Link href="/login" className="text-[#0166FF] font-bold hover:underline">Log in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
