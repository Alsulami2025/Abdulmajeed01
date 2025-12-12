import React, { useState } from 'react';
import HeroGraph from './components/HeroGraph';
import IntelligenceChart from './components/IntelligenceChart';
import RegistrationModal from './components/RegistrationModal';
import { SectionId } from './types';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed w-full z-40 top-0 left-0 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-white tracking-tighter">NEXUS</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#value" className="text-sm text-slate-400 hover:text-white transition">Approach</a>
              <a href="#intelligence" className="text-sm text-slate-400 hover:text-white transition">Intelligence</a>
              <a href="#platform" className="text-sm text-slate-400 hover:text-white transition">Platform</a>
            </div>
            <div>
               <button 
                onClick={openModal}
                className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium transition border border-white/10"
              >
                Join Early Access
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <HeroGraph />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="inline-block px-3 py-1 mb-6 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-widest">
            The Future of Connection
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            Engineered Connections for a <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-teal-400">More Impactful Life</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Relationships shouldn’t be accidental. They should be designed—intentionally, intelligently, and with purpose.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={openModal}
              className="w-full sm:w-auto px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-full font-semibold text-lg transition shadow-lg shadow-brand-900/50"
            >
              Join Early Access
            </button>
            <a href="#value" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-slate-600 hover:border-white text-slate-300 hover:text-white rounded-full font-semibold text-lg transition">
              See How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Pain Point Section */}
      <section className="py-24 bg-slate-950 relative border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                People Want Meaningful Relationships—But They’re Using <span className="text-red-400">Shallow Tools</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-red-500/10 flex items-center justify-center mt-1 border border-red-500/20">
                    <span className="text-red-500 text-xs">✕</span>
                  </div>
                  <p className="ml-4 text-slate-400">Social media amplifies noise.</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-red-500/10 flex items-center justify-center mt-1 border border-red-500/20">
                    <span className="text-red-500 text-xs">✕</span>
                  </div>
                  <p className="ml-4 text-slate-400">Professional platforms amplify quantity.</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-red-500/10 flex items-center justify-center mt-1 border border-red-500/20">
                     <span className="text-red-500 text-xs">✕</span>
                  </div>
                  <p className="ml-4 text-slate-400">Neither helps you build relationships that truly influence growth.</p>
                </div>
              </div>
            </div>
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 relative">
              <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-brand-500/20 blur-3xl rounded-full"></div>
              <p className="text-xl font-medium text-white mb-4">
                The gap has become structural.
              </p>
              <p className="text-slate-400 leading-relaxed mb-6">
                Your relationships are now an asset class—with no infrastructure supporting them. This is where Nexus steps in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section id="value" className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">We Build Better Networks—Not Bigger Ones</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">This isn’t networking—this is network design.</p>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Trust Engineered",
              desc: "Relationships deepen when people solve real problems together, not when they merely exchange messages.",
              icon: (
                <svg className="w-8 h-8 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              )
            },
            {
              title: "Network Intelligence",
              desc: "A visual dashboard that maps your brokers, blind spots, clusters, and untapped opportunity zones.",
              icon: (
                <svg className="w-8 h-8 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
              )
            },
            {
              title: "Purpose-Driven Matching",
              desc: "Curated introductions aligned with your goals, values, and skill gaps.",
              icon: (
                <svg className="w-8 h-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              )
            }
          ].map((card, idx) => (
            <div key={idx} className="glass-panel p-8 rounded-2xl hover:bg-white/5 transition duration-300">
              <div className="mb-6">{card.icon}</div>
              <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
              <p className="text-slate-400 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Network Intelligence Section */}
      <section id="intelligence" className="py-24 bg-slate-950 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl relative">
                 <div className="absolute top-4 right-6 flex items-center space-x-2">
                    <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Live Analysis</span>
                 </div>
                 <div className="mb-6">
                    <h4 className="text-slate-400 text-sm font-semibold uppercase tracking-widest mb-1">Network Health Score</h4>
                    <div className="text-4xl font-bold text-white">84<span className="text-lg text-slate-500 font-normal">/100</span></div>
                 </div>
                 <IntelligenceChart />
                 <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="bg-slate-800/50 p-4 rounded-xl">
                      <div className="text-xs text-slate-500">Strongest Cluster</div>
                      <div className="text-white font-medium">FinTech Innovators</div>
                    </div>
                    <div className="bg-slate-800/50 p-4 rounded-xl">
                      <div className="text-xs text-slate-500">Missing Link</div>
                      <div className="text-white font-medium">Policy Makers</div>
                    </div>
                 </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Your Network Is Social Capital. <br/>Start Managing It Like One.</h2>
              <p className="text-slate-400 text-lg mb-8">The platform reveals the structure of your relational ecosystem, giving you visibility into the one asset shaping your future.</p>
              
              <ul className="space-y-4 mb-8">
                {['Who your brokers and superconnectors are', 'Where you’re over-indexed in similarity', 'Which clusters you’ve ignored', 'Diversity scores for skills and perspectives'].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-300">
                    <div className="h-1.5 w-1.5 bg-brand-500 rounded-full mr-3"></div>
                    {item}
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={openModal}
                className="text-brand-400 hover:text-brand-300 font-semibold flex items-center group"
              >
                Explore Network Intelligence 
                <span className="ml-2 group-hover:translate-x-1 transition">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Shared Activities Engine */}
      <section id="activities" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Doing {'>'} Scrolling</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">High-impact relationships emerge from shared challenges, not social feeds.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Learning Cohorts", "Problem-Solving Labs", "Purpose-Driven Micro-Groups", "Co-Creation Sprints",
              "Skills Exchange", "Mission Circles", "Professional Retreats", "Strategic Workshops"
            ].map((activity, idx) => (
              <div key={idx} className="bg-slate-800/30 border border-slate-700/50 p-6 rounded-xl hover:bg-slate-800/60 transition group cursor-default">
                <div className="h-8 w-8 bg-brand-500/10 rounded-lg flex items-center justify-center mb-4 text-brand-400 group-hover:text-brand-300">
                   {idx + 1}
                </div>
                <h3 className="font-semibold text-white">{activity}</h3>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-lg font-medium text-white italic">Where others offer “connect buttons,” we offer experiences.</p>
          </div>
        </div>
      </section>

      {/* AI Architect */}
      <section className="py-24 bg-slate-950 relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="inline-block px-4 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-semibold mb-6">
            AI Relationship Architect
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Meet Your AI Partner for Strategic Relationship Building</h2>
          <p className="text-slate-400 text-lg mb-10">
            Think of it as a chief-of-staff for your relationship ecosystem. It surfaces high-value people, identifies dormant ties, and drafts intelligent introductions.
          </p>
          
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-left max-w-2xl mx-auto shadow-2xl">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
                AI
              </div>
              <div className="space-y-3 flex-1">
                <div className="bg-slate-800 p-4 rounded-tr-xl rounded-b-xl text-slate-300 text-sm">
                  Based on your recent project in <span className="text-white font-semibold">Renewable Energy</span>, you have a 85% compatibility with <span className="text-white font-semibold">Sarah Chen</span>, who just exited a solar venture. She is in your 2nd degree network.
                </div>
                <div className="bg-slate-800 p-4 rounded-tr-xl rounded-b-xl text-slate-300 text-sm">
                  <span className="text-purple-400 font-semibold block mb-1">Recommendation:</span>
                  Invite her to the "Green Tech Scaling" roundtable next Tuesday.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure Layer */}
      <section className="py-24 bg-white text-slate-900">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">This Platform Isn’t “Another Social Network.”<br/>It’s Relationship Infrastructure.</h2>
          <p className="text-xl text-slate-600 mb-12">
            Because your ability to innovate, lead, heal, and collaborate depends on the quality of your human connections—not the volume.
          </p>
          <div className="h-1 w-24 bg-slate-900 mx-auto"></div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Built for People Who Move With Purpose</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { role: "Founders", desc: "Find diverse thinking partners, not just investors." },
              { role: "Corporate Leaders", desc: "Break echo chambers. Build adaptive, cross-functional intelligence networks." },
              { role: "Clinicians", desc: "Access multidisciplinary peer circles that elevate patient care." },
              { role: "Students", desc: "Accelerate access to opportunities through trust-based connections." },
              { role: "Innovators", desc: "Collaborate with people who amplify your ideas and expand your reach." },
              { role: "Growth Seekers", desc: "Because strong networks lift every part of life." }
            ].map((useCase, idx) => (
              <div key={idx} className="border-l-2 border-brand-500 pl-6 py-2">
                <h3 className="text-xl font-bold text-white mb-2">{useCase.role}</h3>
                <p className="text-slate-400 text-sm">{useCase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          {[
            "Finally, a platform that makes my relationships intentional.",
            "My network map exposed blind spots I didn’t know existed.",
            "I built deeper connections in three weeks than in three years on LinkedIn."
          ].map((quote, idx) => (
            <div key={idx} className="text-center p-6">
              <div className="text-brand-500 text-4xl font-serif mb-4">"</div>
              <p className="text-slate-300 font-medium italic mb-4">{quote}</p>
              <div className="text-sm text-slate-500 font-semibold uppercase tracking-wider">Early Access Member</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-32 bg-slate-950 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-600/10 blur-[100px] rounded-full"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">Start Designing the Network<br/>That Designs Your Future</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button 
                onClick={openModal}
                className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-full font-semibold text-lg transition shadow-lg shadow-brand-900/50"
              >
                Join Early Access
              </button>
              <button className="px-8 py-4 bg-transparent border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-full font-semibold text-lg transition">
                Request a Demo
              </button>
          </div>
        </div>
      </section>

      {/* Footer Links */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0">
            <span className="text-2xl font-bold text-white tracking-tighter">NEXUS</span>
            <p className="text-slate-500 text-sm mt-2">Human Connections. Engineered for Impact.</p>
          </div>
          <div className="flex space-x-8 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition">About</a>
            <a href="#" className="hover:text-white transition">Research</a>
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Contact</a>
          </div>
        </div>
      </footer>

      <RegistrationModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

export default App;