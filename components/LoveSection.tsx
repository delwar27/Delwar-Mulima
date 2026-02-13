
import React, { useState } from 'react';
import { generateValentineMessage } from '../services/geminiService';
// Added Quote to imports to resolve line 86 error
import { Heart, Sparkles, MessageCircleHeart, Quote } from 'lucide-react';

interface LoveSectionProps {
  husbandName: string;
  wifeName: string;
}

const LoveSection: React.FC<LoveSectionProps> = ({ husbandName, wifeName }) => {
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState("রোমান্টিক");

  const themes = [
    { label: "রোমান্টিক", value: "Romantic" },
    { label: "কাব্যিক", value: "Poetic" },
    { label: "গভীর", value: "Deep" },
    { label: "মিষ্টি", value: "Sweet" }
  ];

  const generateLetter = async () => {
    setLoading(true);
    const activeTheme = themes.find(t => t.label === theme)?.value || "Romantic";
    const msg = await generateValentineMessage(husbandName, wifeName, activeTheme);
    setMessage(msg);
    setLoading(false);
  };

  return (
    <section className="py-32 px-4 max-w-5xl mx-auto relative z-10">
      <div className="bg-white rounded-[3.5rem] p-10 md:p-20 shadow-[0_50px_100px_rgba(0,0,0,0.05)] border border-gray-50 relative overflow-hidden">
        {/* Subtle decorative background elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-50/30 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-50/30 rounded-full blur-3xl -ml-32 -mb-32"></div>

        <div className="relative z-10">
          <div className="flex flex-col items-center justify-center gap-4 mb-12">
            <div className="p-4 bg-pink-50 rounded-2xl">
              <MessageCircleHeart className="text-pink-500 w-10 h-10" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 text-center leading-tight">
              তোমার জন্য মনের গহীন থেকে...
            </h2>
            <div className="w-20 h-1 bg-pink-100 rounded-full mt-4"></div>
          </div>

          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {themes.map((t) => (
              <button
                key={t.label}
                onClick={() => setTheme(t.label)}
                className={`px-8 py-3 rounded-2xl transition-all duration-500 font-bold text-sm tracking-wide ${
                  theme === t.label 
                    ? "bg-gray-900 text-white shadow-xl scale-105" 
                    : "bg-gray-50 text-gray-500 hover:bg-pink-50 hover:text-pink-600"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex justify-center mb-16">
            <button
              onClick={generateLetter}
              disabled={loading}
              className="group relative flex items-center gap-3 bg-pink-500 text-white px-12 py-5 rounded-[2rem] font-black text-lg shadow-[0_20px_40px_rgba(236,72,153,0.3)] hover:shadow-[0_25px_50px_rgba(236,72,153,0.4)] hover:-translate-y-1 transition-all disabled:opacity-50 overflow-hidden"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
              {loading ? (
                <span className="animate-spin h-6 w-6 border-3 border-white border-t-transparent rounded-full"></span>
              ) : (
                <>
                  <Sparkles className="w-6 h-6 animate-pulse" />
                  প্রেমপত্রটি তৈরি করুন
                </>
              )}
            </button>
          </div>

          {message && (
            <div className="animate-fade-in bg-gradient-to-b from-gray-50 to-white p-12 md:p-20 rounded-[3rem] border border-gray-100 shadow-inner relative">
              <div className="absolute top-10 left-10 opacity-5">
                <Quote className="w-24 h-24 rotate-180" />
              </div>
              
              <div className="relative z-10">
                <div className="font-cursive text-4xl text-pink-600 mb-10 italic">প্রিয় {wifeName},</div>
                <div className="text-gray-700 leading-loose text-xl md:text-2xl whitespace-pre-wrap font-serif italic">
                  {message}
                </div>
                <div className="mt-16 text-right">
                  <p className="text-gray-400 text-sm mb-2 uppercase tracking-widest">সবটুকু ভালোবাসা নিয়ে,</p>
                  <p className="font-cursive text-4xl text-gray-900">{husbandName}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default LoveSection;
