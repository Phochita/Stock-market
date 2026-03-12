import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  PackageSearch, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  PlayCircle, 
  Sparkles,
  UserPlus,
  Database,
  LineChart,
  Menu,
  X
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
              <PackageSearch className="w-5 h-5 text-slate-950" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">SmartStock</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#" className="hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Features</a>
              <a href="#" className="hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Pricing</a>
              <a href="#" className="hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">About</a>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium hover:text-white transition-colors px-4 py-2 border border-slate-700 hover:border-slate-500 rounded-lg">
              Log in
            </Link>
            <Link to="/signup" className="text-sm font-medium bg-emerald-400 hover:bg-emerald-300 text-slate-950 px-4 py-2 rounded-lg transition-colors shadow-[0_0_15px_rgba(52,211,153,0.3)]">
              Get started for free
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-300 hover:text-white">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-slate-800 hover:text-white">Features</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-slate-800 hover:text-white">Pricing</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-slate-800 hover:text-white">About</a>
            <div className="mt-4 flex flex-col gap-2 px-3">
              <Link to="/login" className="w-full text-center text-sm font-medium hover:text-white transition-colors px-4 py-2 border border-slate-700 rounded-lg">
                Log in
              </Link>
              <Link to="/signup" className="w-full text-center text-sm font-medium bg-emerald-400 hover:bg-emerald-300 text-slate-950 px-4 py-2 rounded-lg transition-colors">
                Get started for free
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Concentric circles background */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-40">
        <div className="absolute w-[600px] h-[600px] rounded-full border border-slate-800/60"></div>
        <div className="absolute w-[1000px] h-[1000px] rounded-full border border-slate-800/40"></div>
        <div className="absolute w-[1400px] h-[1400px] rounded-full border border-slate-800/20"></div>
        <div className="absolute w-[1800px] h-[1800px] rounded-full border border-slate-800/10"></div>
        {/* Vertical and horizontal subtle lines */}
        <div className="absolute w-full h-[1px] bg-slate-800/30"></div>
        <div className="absolute h-full w-[1px] bg-slate-800/30"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 mb-8 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-medium text-slate-300">Powered by Gemini AI</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
          Predict stockouts <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">before they happen.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Let AI forecast exactly when you'll run out of inventory. Reorder on time, keep customers happy, and increase revenue.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <Link to="/signup" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 px-8 py-4 rounded-xl font-semibold transition-all shadow-[0_0_30px_rgba(52,211,153,0.25)] hover:shadow-[0_0_40px_rgba(52,211,153,0.4)] hover:-translate-y-0.5">
            Start Free Trial <ArrowRight className="w-5 h-5" />
          </Link>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-white hover:bg-slate-800/50 border border-transparent hover:border-slate-700 transition-all">
            <PlayCircle className="w-5 h-5 text-slate-400" /> Watch Demo
          </button>
        </div>

        {/* Bento Grid Visual */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto text-left">
          {/* Card 1 */}
          <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-slate-700 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
            <div>
              <h3 className="text-white font-medium mb-1">AI Stock Forecast</h3>
              <p className="text-xs text-slate-400 mb-6">Predicts exactly when you'll run out</p>
            </div>
            <div className="space-y-3">
              <div className="flex items-end gap-2 h-24">
                <div className="w-1/5 bg-slate-800 rounded-t-sm h-full"></div>
                <div className="w-1/5 bg-slate-800 rounded-t-sm h-4/5"></div>
                <div className="w-1/5 bg-emerald-500/20 border border-emerald-500/50 rounded-t-sm h-3/5 relative">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] bg-emerald-500 text-slate-950 px-1.5 py-0.5 rounded font-bold">Reorder</div>
                </div>
                <div className="w-1/5 bg-slate-800 rounded-t-sm h-2/5"></div>
                <div className="w-1/5 bg-red-500/20 border border-red-500/50 rounded-t-sm h-1/5 relative">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded font-bold">Empty</div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-2xl lg:col-span-2 relative overflow-hidden group hover:border-slate-700 transition-colors">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-32 bg-cyan-500/5 rounded-full blur-3xl"></div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-white font-medium mb-1">Revenue Protection</h3>
                <p className="text-xs text-slate-400">Sales saved by timely reordering</p>
              </div>
              <div className="flex items-center gap-1 text-emerald-400 text-sm font-medium bg-emerald-400/10 px-2 py-1 rounded-md">
                <TrendingUp className="w-3 h-3" /> +24%
              </div>
            </div>
            <div className="flex items-end justify-between gap-2 h-24 mt-auto">
              {[30, 45, 35, 60, 50, 80, 70, 95].map((height, i) => (
                <div key={i} className="w-full bg-gradient-to-t from-cyan-500/20 to-cyan-400/80 rounded-t-sm" style={{ height: `${height}%` }}></div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 mt-2 font-mono">
              <span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-slate-700 transition-colors">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl"></div>
            <div>
              <h3 className="text-white font-medium mb-1">Prediction Accuracy</h3>
              <p className="text-xs text-slate-400 mb-4">Powered by Gemini</p>
            </div>
            <div className="flex flex-col gap-4 mt-auto">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path className="text-slate-800" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="text-emerald-400" strokeDasharray="94, 100" strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <span className="absolute text-[10px] font-bold text-white">94%</span>
                </div>
                <div className="text-xs text-slate-300">Stockout<br/>Prevention</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path className="text-slate-800" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="text-cyan-400" strokeDasharray="88, 100" strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <span className="absolute text-[10px] font-bold text-white">88%</span>
                </div>
                <div className="text-xs text-slate-300">Demand<br/>Forecast</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section className="py-10 border-y border-slate-800/50 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-medium text-slate-400 mb-6 uppercase tracking-wider">Trusted by 500+ small businesses</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {['LocalMart', 'CafeDelight', 'BikeShop', 'TechHaven', 'FreshBites'].map((brand) => (
            <div key={brand} className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-slate-700 flex items-center justify-center">
                <div className="w-3 h-3 bg-slate-400 rounded-sm"></div>
              </div>
              <span className="text-lg font-bold text-slate-300">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6 text-emerald-400" />,
      title: "AI Predictions",
      description: "Gemini-powered forecasts analyze your sales history to tell you the exact day you'll run out of stock."
    },
    {
      icon: <PackageSearch className="w-6 h-6 text-cyan-400" />,
      title: "Easy Inventory Tracking",
      description: "Add products, record sales, and see low-stock alerts instantly in one unified dashboard."
    },
    {
      icon: <LineChart className="w-6 h-6 text-purple-400" />,
      title: "Smart Analytics",
      description: "Visualise sales trends, identify your best-selling items, and optimize your purchasing strategy."
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-400" />,
      title: "Affordable Plans",
      description: "Start free, upgrade for unlimited AI insights – just $15/month. Designed specifically for small shops."
    }
  ];

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why choose Smart Stock Predictor?</h2>
          <p className="text-slate-400 text-lg">Everything you need to manage inventory efficiently, powered by state-of-the-art AI.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-slate-900/50 border border-slate-800 hover:border-slate-700 p-8 rounded-2xl transition-all group">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: <UserPlus className="w-6 h-6 text-white" />,
      title: "Sign up",
      description: "Create your free account in less than 2 minutes."
    },
    {
      icon: <Database className="w-6 h-6 text-white" />,
      title: "Add your inventory",
      description: "Import your products and past sales data easily."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-white" />,
      title: "Let AI predict",
      description: "Get instant alerts on when to reorder each item."
    }
  ];

  return (
    <section className="py-24 bg-slate-900/30 border-y border-slate-800/50 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get started in minutes</h2>
          <p className="text-slate-400 text-lg">No complex setup. Just connect your data and let the AI do the heavy lifting.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-8 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-slate-800 via-emerald-500/30 to-slate-800"></div>
          
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-6 relative z-10 shadow-xl">
                {step.icon}
                <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-emerald-500 text-slate-950 text-xs font-bold flex items-center justify-center border-2 border-slate-900">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-slate-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple, transparent pricing</h2>
          <p className="text-slate-400 text-lg mb-8">Start for free, upgrade when you need more power.</p>
          
          <div className="inline-flex items-center p-1 bg-slate-900 border border-slate-800 rounded-xl">
            <button 
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${!isAnnual ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${isAnnual ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              Yearly <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">Save 2 mos</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 flex flex-col">
            <h3 className="text-2xl font-semibold text-white mb-2">Free</h3>
            <p className="text-slate-400 mb-6">Perfect for very small shops getting started.</p>
            <div className="mb-8">
              <span className="text-5xl font-extrabold text-white">$0</span>
              <span className="text-slate-400">/month</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {['Up to 50 products', 'Basic inventory tracking', 'Low-stock alerts', 'Email support'].map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className="w-full py-3 px-4 rounded-xl font-semibold text-white bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700">
              Start Free
            </button>
          </div>

          {/* Pro Plan */}
          <div className="bg-gradient-to-b from-slate-800 to-slate-900 border border-emerald-500/30 rounded-3xl p-8 flex flex-col relative shadow-[0_0_40px_rgba(52,211,153,0.1)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-400 text-slate-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              Most Popular
            </div>
            <h3 className="text-2xl font-semibold text-white mb-2">Pro</h3>
            <p className="text-slate-400 mb-6">For growing shops that need AI insights.</p>
            <div className="mb-8">
              <span className="text-5xl font-extrabold text-white">${isAnnual ? '150' : '15'}</span>
              <span className="text-slate-400">{isAnnual ? '/year' : '/month'}</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {[
                'Unlimited products', 
                <span key="ai">AI stockout predictions <span className="text-xs bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded ml-1">Gemini</span></span>, 
                'Advanced analytics', 
                'Priority support'
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className="w-full py-3 px-4 rounded-xl font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-[0_0_20px_rgba(52,211,153,0.3)]">
              Start Pro Trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-24 bg-slate-900/30 border-y border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl relative">
            <div className="text-4xl text-emerald-500/20 absolute top-4 left-4 font-serif">"</div>
            <p className="text-lg text-slate-300 mb-6 relative z-10">
              "Since using Smart Stock Predictor, we haven't run out of our best-selling coffee beans once. The AI predictions are scarily accurate. It's saved us thousands in lost sales."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 font-bold">SJ</div>
              <div>
                <h4 className="text-white font-medium">Sarah Jenkins</h4>
                <p className="text-sm text-slate-400">Owner, CafeDelight</p>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl relative">
            <div className="text-4xl text-emerald-500/20 absolute top-4 left-4 font-serif">"</div>
            <p className="text-lg text-slate-300 mb-6 relative z-10">
              "I used to spend hours every week trying to figure out what to order. Now, I just look at the dashboard and it tells me exactly what I need and when. Best $15 I spend every month."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 font-bold">MR</div>
              <div>
                <h4 className="text-white font-medium">Mike Reynolds</h4>
                <p className="text-sm text-slate-400">Manager, LocalMart</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-emerald-500/5"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Start saving money today.</h2>
        <p className="text-xl text-slate-400 mb-10">Join hundreds of shop owners who never run out of stock.</p>
        <Link to="/signup" className="inline-block bg-emerald-400 hover:bg-emerald-300 text-slate-950 px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-[0_0_30px_rgba(52,211,153,0.3)] hover:shadow-[0_0_40px_rgba(52,211,153,0.5)] hover:-translate-y-0.5 mb-4">
          Get Started – It's Free
        </Link>
        <p className="text-sm text-slate-500">No credit card required for free plan.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded bg-emerald-500 flex items-center justify-center">
                <PackageSearch className="w-4 h-4 text-slate-950" />
              </div>
              <span className="text-lg font-bold text-white">SmartStock</span>
            </div>
            <p className="text-slate-400 text-sm">AI-powered inventory predictions for small businesses.</p>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Changelog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Smart Stock Predictor. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-500 text-sm">
            <span>Powered by Gemini AI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
