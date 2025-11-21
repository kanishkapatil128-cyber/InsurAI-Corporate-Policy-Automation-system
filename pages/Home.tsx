import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, HeartPulse, IndianRupee, Users, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { Button } from '../components/Button';

export const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-500/30 px-3 py-1 rounded-full border border-blue-400/50 text-sm backdrop-blur-sm">
                <Star className="h-3 w-3 text-yellow-300" fill="currentColor" />
                <span>Trusted by 1M+ Families</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Protecting Your Health with <span className="text-green-400">Smarter Insurance</span>
              </h1>
              <p className="text-lg text-blue-100 max-w-lg">
                Compare plans, save on premiums, and get claims settled fast. Experience the future of health insurance with MediSure.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/flow/step1">
                  <Button size="lg" className="bg-green-500 hover:bg-green-600 shadow-lg shadow-green-500/30 border-0 ring-0">
                    Get Instant Quote <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/analyze">
                  <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-md">
                    Try AI Analysis
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-6 pt-4 text-sm text-blue-200">
                <div className="flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4" /> 100% Secure
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4" /> 24/7 Support
                </div>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                 <img 
                   src="https://picsum.photos/600/400" 
                   alt="Happy Family" 
                   className="rounded-lg shadow-md w-full object-cover h-64"
                 />
                 <div className="mt-4 grid grid-cols-3 gap-4">
                    <div className="bg-white/20 rounded p-3 text-center">
                       <p className="text-2xl font-bold">98%</p>
                       <p className="text-xs opacity-80">Claim Ratio</p>
                    </div>
                    <div className="bg-white/20 rounded p-3 text-center">
                       <p className="text-2xl font-bold">50+</p>
                       <p className="text-xs opacity-80">Insurers</p>
                    </div>
                    <div className="bg-white/20 rounded p-3 text-center">
                       <p className="text-2xl font-bold">5 Min</p>
                       <p className="text-xs opacity-80">Issuance</p>
                    </div>
                 </div>
              </div>
              {/* Decor elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose MediSure?</h2>
            <p className="text-slate-600">We simplify insurance with technology, transparency, and trust.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: IndianRupee, title: 'Cashless Treatment', desc: 'Access 10,000+ network hospitals across India.' },
              { icon: Users, title: 'Family Protection', desc: 'Comprehensive plans covering spouse, kids, and parents.' },
              { icon: ShieldCheck, title: 'Tax Benefits', desc: 'Save up to ₹75,000 under Section 80D.' },
              { icon: HeartPulse, title: 'Wellness Rewards', desc: 'Get discounts for staying healthy and active.' },
            ].map((feature, index) => (
              <div key={index} className="bg-slate-50 p-6 rounded-xl hover:shadow-xl transition-all duration-300 border border-slate-100 group">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

       {/* Testimonials Section */}
       <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Trusted by People Like You</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-slate-600 italic mb-6">"The claim process was incredibly smooth. The AI assistant helped me upload my documents and I got approval in 2 hours!"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-200 rounded-full overflow-hidden">
                    <img src={`https://picsum.photos/100/100?random=${i}`} alt="User" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">User Name</p>
                    <p className="text-xs text-slate-500">Software Engineer, Bangalore</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};