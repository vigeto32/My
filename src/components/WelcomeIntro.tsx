import { useEffect, useState } from 'react';
import { Terminal, Shield, Zap } from 'lucide-react';

interface WelcomeIntroProps {
  onComplete: () => void;
}

export default function WelcomeIntro({ onComplete }: WelcomeIntroProps) {
  const [step, setStep] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const stepTimings = [2000, 2000, 2000, 1500];

    if (step < stepTimings.length) {
      const timer = setTimeout(() => {
        setStep(step + 1);
      }, stepTimings[step]);

      return () => clearTimeout(timer);
    } else {
      const finalTimer = setTimeout(onComplete, 1000);
      return () => clearTimeout(finalTimer);
    }
  }, [step, onComplete]);

  useEffect(() => {
    const typingTimer = setInterval(() => {
      setIsTyping(prev => !prev);
    }, 530);

    return () => clearInterval(typingTimer);
  }, []);

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-40">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-black to-slate-900" />

      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan" />
        <div className="absolute inset-0 grid-lines" />
      </div>

      <div className="relative z-10 max-w-4xl px-8">
        <div className="bg-slate-900/80 border-2 border-cyan-400/30 p-8 rounded-lg shadow-2xl shadow-cyan-400/20 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-6 border-b border-cyan-400/30 pb-4">
            <Terminal className="text-cyan-400" size={28} />
            <div>
              <div className="text-cyan-400 text-xl font-bold tracking-wider">RIDER TERMINAL</div>
              <div className="text-cyan-400/60 text-xs font-mono">HENSHIN ACCESS GRANTED</div>
            </div>
          </div>

          <div className="space-y-4 font-mono text-sm">
            {step >= 0 && (
              <div className="flex items-start gap-3 animate-slideIn">
                <Shield className="text-cyan-400 mt-1 flex-shrink-0" size={20} />
                <div>
                  <div className="text-green-400">[AUTHENTICATION SUCCESSFUL]</div>
                  <div className="text-slate-300 mt-1">
                    Welcome, Rider. Authorization: <span className="text-cyan-400">ZERO-THREE</span>
                  </div>
                </div>
              </div>
            )}

            {step >= 1 && (
              <div className="flex items-start gap-3 animate-slideIn">
                <Zap className="text-cyan-400 mt-1 flex-shrink-0" size={20} />
                <div>
                  <div className="text-blue-400">[IDENTITY CONFIRMED]</div>
                  <div className="text-slate-300 mt-1">
                    Rider: <span className="text-cyan-400 font-bold">RYAN CHRISTOPHER G. CO</span>
                  </div>
                  <div className="text-slate-400 text-xs mt-1">
                    Designation: Full-Stack Developer | Technology Specialist
                  </div>
                </div>
              </div>
            )}

            {step >= 2 && (
              <div className="flex items-start gap-3 animate-slideIn">
                <Terminal className="text-cyan-400 mt-1 flex-shrink-0" size={20} />
                <div>
                  <div className="text-purple-400">[SYSTEM BRIEFING]</div>
                  <div className="text-slate-300 mt-1">
                    You are now accessing the Zero-Three rider portfolio interface.
                  </div>
                  <div className="text-slate-400 text-xs mt-1">
                    Mission: Explore projects and technological innovations.
                  </div>
                </div>
              </div>
            )}

            {step >= 3 && (
              <div className="mt-6 p-4 bg-cyan-400/10 border border-cyan-400/30 rounded animate-slideIn">
                <div className="text-cyan-400 text-center font-bold tracking-wider">
                  HENSHIN: PORTFOLIO SYSTEM ONLINE
                  {isTyping && <span className="animate-pulse">_</span>}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex justify-between items-center text-xs font-mono text-cyan-400/40">
            <div>SESSION ID: {Math.random().toString(36).substring(2, 15).toUpperCase()}</div>
            <div>ENCRYPTION: ZAIA-512</div>
          </div>
        </div>

        <div className="text-center mt-4 text-cyan-400/60 text-xs font-mono animate-pulse">
          DEPLOYING RIDER INTERFACE...
        </div>
      </div>
    </div>
  );
}
