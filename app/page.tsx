"use client";

import { useState } from "react";

export default function Home() {
  // This controls whether the contact menu is open or closed
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <main 
      className="min-h-screen text-white flex flex-col items-center pt-24 p-6 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `linear-gradient(rgba(7, 7, 58, 0.85), rgba(1, 1, 5, 0.95)), url('/bgimg2.jpeg')` }}
    >
      
      {/* 1. HERO SECTION */}
      <div className="max-w-5xl flex flex-col-reverse md:flex-row items-center justify-between gap-12 w-full mt-12 mb-16">
        
        {/* Text Content (Left Side) */}
        <div className="text-center md:text-left space-y-8 md:w-1/2">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Hi, I&apos;m <span className="text-blue-500">Abdul Raheem</span>.
          </h1>
          <p className="text-zinc-300 text-lg md:text-xl leading-relaxed">
            I&apos;m a MERN Stack Developer focused on building scalable web applications using MongoDB, Express.js, React, and Node.js, with a strong emphasis on clean code and modern UI.
          </p>
          
          {/* Buttons & Popup Menu Area */}
          <div className="relative flex flex-col sm:flex-row justify-center md:justify-start gap-4 pt-4">
            <a 
              href="#work" 
              className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-zinc-200 transition-colors text-center"
            >
              View My Work
            </a>
            
            {/* The Toggle Button */}
            <button 
              onClick={() => setIsContactOpen(!isContactOpen)}
              className="border border-zinc-700 px-8 py-3 rounded-full font-semibold hover:bg-zinc-800 transition-colors hover:text-white text-center"
            >
              Contact Me
            </button>

            {/* The Popup Social Block */}
            {isContactOpen && (
              <div className="absolute top-full mt-4 left-0 sm:left-auto sm:right-0 md:left-[180px] md:right-auto bg-[#07073a]/90 backdrop-blur-md border border-blue-500/30 p-4 rounded-2xl shadow-[0_0_30px_rgba(59,130,246,0.2)] flex gap-4 z-50 animate-in fade-in slide-in-from-top-4 duration-200">
                
                {/* LinkedIn Icon */}
                <a href="https://linkedin.com/in/https://www.linkedin.com/in/abdul-raheem-qureshi-08319829b?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-blue-400 transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                
                {/* X Icon */}
                <a href="https://x.com/raheemisraheem" target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>

                {/* Instagram Icon */}
                <a href="https://instagram.com/zainiscoding" target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-pink-500 transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>

                {/* Phone Icon */}
                <a href="tel:+917093649911" className="text-zinc-300 hover:text-green-400 transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </a>

              </div>
            )}
          </div>
        </div>

        {/* Profile Image (Right Side) */}
        <div className="md:w-1/2 flex justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-[#07073a] shadow-[0_0_50px_rgba(59,130,246,0.3)] z-10">
            <img 
              src="/pfp.jpeg" 
              alt="Abdul Raheem" 
              className="object-cover w-full h-full object-[center_25%]"
            />
          </div>
        </div>
        
      </div>

      {/* 2. PROJECTS SECTION */}
      <div id="work" className="mt-32 w-full max-w-4xl">
        <h2 className="text-3xl font-bold mb-8 text-center">Featured Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:border-zinc-700 transition-colors flex flex-col justify-between z-10">
            <div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold">Fabric Fury</h3>
                <span className="bg-green-500/10 text-green-400 text-xs px-2 py-1 rounded-full border border-green-500/20 font-medium">
                  Live Project
                </span>
              </div>
              <p className="text-zinc-400 mb-4 text-sm leading-relaxed">
                A full-stack e-commerce platform for a custom clothing brand. Engineered with a secure backend to handle product inventory, shopping cart state, and seamless payment processing.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs text-zinc-300 bg-zinc-800 px-2 py-1 rounded-md">React</span>
                <span className="text-xs text-zinc-300 bg-zinc-800 px-2 py-1 rounded-md">Node.js</span>
                <span className="text-xs text-zinc-300 bg-zinc-800 px-2 py-1 rounded-md">MongoDB</span>
                <span className="text-xs text-zinc-300 bg-zinc-800 px-2 py-1 rounded-md">Razorpay</span>
              </div>
            </div>
            <a href="https://fabricfury.in" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-400 text-sm font-semibold inline-flex items-center gap-1">
              Visit Website <span>↗</span>
            </a>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:border-zinc-700 transition-colors flex flex-col justify-between z-10">
            <div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold">House Price Predictor</h3>
                <span className="bg-blue-500/10 text-blue-400 text-xs px-2 py-1 rounded-full border border-blue-500/20 font-medium">
                  Machine Learning
                </span>
              </div>
              <p className="text-zinc-400 mb-4 text-sm leading-relaxed">
                A machine learning model trained to predict real estate prices based on various housing features. Built to analyze datasets, recognize patterns, and deliver accurate valuations.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs text-zinc-300 bg-zinc-800 px-2 py-1 rounded-md">Python</span>
                <span className="text-xs text-zinc-300 bg-zinc-800 px-2 py-1 rounded-md">Scikit-Learn</span>
                <span className="text-xs text-zinc-300 bg-zinc-800 px-2 py-1 rounded-md">Pandas</span>
                <span className="text-xs text-zinc-300 bg-zinc-800 px-2 py-1 rounded-md">Jupyter</span>
              </div>
            </div>
            <a href="https://github.com/raheemisraheem/House-Price-Prediction" target="_blank" rel="noopener noreferrer" className="text-white hover:text-zinc-300 text-sm font-semibold inline-flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
              </svg>
              View Repository ↗
            </a>
          </div>

        </div>
      </div>

      {/* 3. SKILLS SECTION */}
      <div className="mt-32 w-full max-w-4xl mb-24 z-10 relative">
        <h2 className="text-3xl font-bold mb-8 text-center">About Me</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 p-6 rounded-2xl hover:border-zinc-700 transition-colors">
            <h3 className="text-xl font-bold mb-4 text-blue-400">Technical Skills</h3>
            <div className="flex flex-wrap gap-2">
              <span className="bg-zinc-800 px-3 py-1 rounded-full text-sm border border-zinc-700">React</span>
              <span className="bg-zinc-800 px-3 py-1 rounded-full text-sm border border-zinc-700">Next.js</span>
              <span className="bg-zinc-800 px-3 py-1 rounded-full text-sm border border-zinc-700">Node.js</span>
              <span className="bg-zinc-800 px-3 py-1 rounded-full text-sm border border-zinc-700">Express.js</span>
              <span className="bg-zinc-800 px-3 py-1 rounded-full text-sm border border-zinc-700">MongoDB</span>
              <span className="bg-zinc-800 px-3 py-1 rounded-full text-sm border border-zinc-700">Tailwind CSS</span>
              <span className="bg-zinc-800 px-3 py-1 rounded-full text-sm border border-zinc-700">Python</span>
              <span className="bg-zinc-800 px-3 py-1 rounded-full text-sm border border-zinc-700">JavaScript</span>
            </div>
          </div>

          <div className="bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 p-6 rounded-2xl hover:border-zinc-700 transition-colors">
            <h3 className="text-xl font-bold mb-4 text-green-400">Soft Skills</h3>
            <ul className="space-y-3 text-zinc-300">
              <li className="flex items-center gap-3"><span className="text-green-500">▹</span> Strong communication</li>
              <li className="flex items-center gap-3"><span className="text-green-500">▹</span> Flexibility</li>
              <li className="flex items-center gap-3"><span className="text-green-500">▹</span> Problem Solving</li>
              <li className="flex items-center gap-3"><span className="text-green-500">▹</span> Leadership</li>
            </ul>
          </div>

        </div>
      </div>

      {/* 4. COMMUNITY & LEADERSHIP SECTION */}
      <div 
        className="mt-24 mb-24 w-full max-w-5xl rounded-3xl overflow-hidden relative shadow-2xl z-10"
        style={{ 
          backgroundImage: `linear-gradient(rgba(9, 9, 11, 0.85), rgba(9, 9, 11, 0.95)), url('/community-bg.jpg')`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="p-10 md:p-16 relative z-10">
          <h2 className="text-3xl font-bold mb-10 text-center text-white">Community & Leadership</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
              <h3 className="text-xl font-bold mb-3 text-purple-400">HackPrix</h3>
              <p className="text-zinc-300 text-sm leading-relaxed">
                HackPrix is India's most vibrant hacker communities where developers, designers, and innovators come together to build impactful solutions, learn from each other, and grow in a supportive ecosystem.moreover iam an Active contributor and community member, collaborating on high-energy hackathons and technical problem-solving events.
              </p>
              <a href="https://hackprix.tech" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 text-sm font-semibold inline-flex items-center gap-1 mt-4">
                Visit Website <span>↗</span>
              </a>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
              <h3 className="text-xl font-bold mb-3 text-blue-400">IEEE LIET</h3>
              <p className="text-zinc-300 text-sm leading-relaxed">
                Engaged in technical workshops and networking, fostering engineering excellence and leadership within the student branch.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
              <h3 className="text-xl font-bold mb-3 text-green-400">CodeWaveHub</h3>
              <p className="text-zinc-300 text-sm leading-relaxed">
                CodeWaveHub is a student-driven open-source tech community focused on learning, collaboration, and innovation. It brings together passionate developers, designers, and tech enthusiasts to work on real-world projects, participate in hackathons, and grow through mentorship, workshops, and knowledge sharing
              </p>
              <a href="https://codewavehub.in" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 text-sm font-semibold inline-flex items-center gap-1 mt-4">
                Visit Website <span>↗</span>
              </a>
            </div>

          </div>
        </div>
      </div>

      {/* 5. FOOTER */}
      <footer className="w-full max-w-5xl border-t border-zinc-800/50 pt-8 pb-12 flex flex-col md:flex-row justify-between items-center gap-6 text-sm relative z-10">
        <div className="text-zinc-500">
          © {new Date().getFullYear()} Abdul Raheem. All rights reserved.
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 font-medium">
          <a href="https://linkedin.com/in/https://www.linkedin.com/in/abdul-raheem-qureshi-08319829b?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-blue-400 transition-colors">LinkedIn</a>
          <a href="https://x.com/raheemisraheem" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors">X</a>
          <a href="https://instagram.com/zainiscoding" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-pink-500 transition-colors">Instagram</a>
          <a href="tel:+917093649911" className="text-zinc-400 hover:text-green-400 transition-colors">+91 70936 49911</a>
        </div>
      </footer>

    </main>
  );
}