
import React, { useState, useEffect } from 'react';
import FloatingHearts from './components/FloatingHearts';
import LoveSection from './components/LoveSection';
import { Heart, Stars, ScrollText, Sparkles, Quote, Crown } from 'lucide-react';

const HUSBAND_NAME = "দেলোয়ার হোসেন";
const WIFE_NAME = "মুসলিমা আক্তার রিজিয়া";

const App: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#fffcfd] selection:bg-pink-200 selection:text-pink-900 overflow-x-hidden">
      <FloatingHearts />

      {/* Hero Section - Ultra Premium Look */}
      <header className="relative h-screen flex flex-col items-center justify-center overflow-hidden px-4 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-pink-50 to-white opacity-60"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-pink-100/40 via-transparent to-transparent"></div>
        
        <div className="relative z-10 animate-fade-up px-6 max-w-5xl">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-pink-400 blur-2xl opacity-20 animate-pulse"></div>
              <div className="relative bg-white/80 backdrop-blur-md p-6 rounded-full shadow-2xl border border-white">
                <Crown className="w-12 h-12 text-pink-500 fill-pink-100 animate-bounce" />
              </div>
            </div>
          </div>
          
          <h2 className="text-pink-500 uppercase tracking-[0.5em] text-sm md:text-base font-bold mb-6 animate-pulse">
            হৃদয় হতে হৃদয়ে
          </h2>
          
          <h1 className="text-6xl md:text-9xl font-serif font-black text-gray-900 mb-6 tracking-tight leading-tight">
            শুভ ভালোবাসা দিবস
          </h1>
          
          <div className="flex items-center justify-center gap-6 mb-10">
            <div className="h-[2px] w-12 md:w-24 bg-gradient-to-r from-transparent to-pink-500"></div>
            <p className="text-4xl md:text-7xl font-cursive text-pink-600 drop-shadow-sm">
              {WIFE_NAME}
            </p>
            <div className="h-[2px] w-12 md:w-24 bg-gradient-to-l from-transparent to-pink-500"></div>
          </div>
          
          <p className="text-xl md:text-3xl text-gray-600 font-serif italic max-w-3xl mx-auto leading-relaxed">
            "আমার পৃথিবীটা তোমার আসাতে বদলে গেছে। তুমি শুধু আমার জীবনসঙ্গিনী নও, তুমি আমার জীবনের শ্রেষ্ঠ প্রাপ্তি।"
          </p>
          
          <div className="mt-16 flex flex-col items-center justify-center gap-2">
            <span className="text-gray-400 text-xs uppercase tracking-[0.3em]">সবটুকু ভালোবাসা নিয়ে</span>
            <div className="flex items-center gap-3">
               <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
               <span className="font-bold text-gray-800 text-2xl font-serif">{HUSBAND_NAME}</span>
               <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40">
           <span className="text-[10px] uppercase tracking-widest text-gray-500">নিচে স্ক্রল করুন</span>
           <div className="w-[1px] h-12 bg-gradient-to-b from-pink-500 to-transparent"></div>
        </div>
      </header>

      {/* Quote Section - Instead of Image */}
      <section className="py-32 px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
           <div className="relative p-12 bg-white rounded-[3rem] shadow-[0_40px_100px_rgba(244,114,182,0.1)] border border-pink-50 overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-pink-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
             <div className="absolute bottom-0 left-0 w-24 h-24 bg-pink-50 rounded-full -ml-12 -mb-12 opacity-50"></div>
             
             <Quote className="text-pink-200 w-20 h-20 mb-8 mx-auto" />
             <p className="text-2xl md:text-4xl font-serif text-gray-800 leading-snug mb-8 relative z-10 italic">
               "ভালোবাসা কোনো দিবস মানে না, তবে আজকের দিনটি আমাদের ভালোবাসার গভীরতা নতুন করে মনে করিয়ে দেয়।"
             </p>
             <div className="flex justify-center gap-2">
               {[1,2,3].map(i => <div key={i} className="w-2 h-2 bg-pink-200 rounded-full"></div>)}
             </div>
           </div>
        </div>
      </section>

      {/* Reasons Section - Enhanced Cards */}
      <section className="py-32 px-4 bg-white/40 backdrop-blur-sm relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4 inline-block relative">
              কেন তুমি অনন্য
              <div className="absolute -bottom-4 left-0 w-full h-1 bg-pink-500/20 rounded-full"></div>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                icon: Stars, 
                title: "তোমার উজ্জ্বলতা", 
                text: "তোমার এক টুকরো হাসি আমার পুরো জগতকে আলোকিত করে দেয়। তোমার উপস্থিতিতেই আমার শান্তি।" 
              },
              { 
                icon: Heart, 
                title: "তোমার মমতা", 
                text: "সবার প্রতি তোমার যে ভালোবাসা এবং মমতা, তা আমাকে প্রতিদিন নতুন করে তোমার প্রেমে ফেলে।" 
              },
              { 
                icon: ScrollText, 
                title: "আমাদের ভবিষ্যৎ", 
                text: "আমাদের জীবনের প্রতিটি দিন আমি তোমার সাথে কাটাতে চাই। তুমি আমার শেষ বিকেলের আলো।" 
              }
            ].map((card, idx) => (
              <div key={idx} className="group bg-white/80 p-12 rounded-[3rem] shadow-xl border border-white hover:border-pink-200 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">
                <div className="w-20 h-20 bg-pink-50 rounded-3xl flex items-center justify-center mb-10 text-pink-500 group-hover:bg-pink-500 group-hover:text-white transition-colors duration-500 shadow-inner">
                  <card.icon className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-gray-800 mb-6">{card.title}</h3>
                <p className="text-gray-500 leading-relaxed text-xl font-light">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Love Letter Section */}
      <LoveSection husbandName={HUSBAND_NAME} wifeName={WIFE_NAME} />

      {/* Final Message / CTA */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto bg-gradient-to-br from-gray-900 to-gray-800 p-16 rounded-[4rem] text-white shadow-2xl relative overflow-hidden">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
           <Sparkles className="w-12 h-12 text-pink-400 mx-auto mb-8 animate-pulse" />
           <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">আমাদের ভালোবাসা অমর হোক</h2>
           <p className="text-gray-400 text-lg mb-8 italic">"যেখানে শেষ নেই, সেখান থেকেই আমাদের শুরু।"</p>
           <div className="h-1 w-16 bg-pink-500 mx-auto rounded-full"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 bg-white text-center border-t border-gray-100">
        <div className="relative inline-block mb-10">
           <div className="flex justify-center gap-6 text-pink-400">
            <Heart className="fill-current w-6 h-6 animate-[bounce_1s_infinite]" />
            <Heart className="fill-current w-10 h-10 animate-[pulse_1.5s_infinite]" />
            <Heart className="fill-current w-6 h-6 animate-[bounce_1s_infinite_0.5s]" />
          </div>
        </div>
        
        <p className="text-5xl font-cursive text-gray-900 mb-4">{WIFE_NAME} & {HUSBAND_NAME}</p>
        <p className="text-gray-400 text-sm tracking-[0.5em] uppercase font-medium">Forever & Always | 2026</p>
        
        <div className="mt-12 text-gray-300 text-[10px] tracking-widest font-mono">
           BUILT WITH LOVE BY DELWAR FOR MUSLIMA
        </div>
      </footer>
    </div>
  );
};

export default App;
