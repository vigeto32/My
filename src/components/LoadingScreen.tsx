import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('INITIALIZING SYSTEM');

  useEffect(() => {
    const messages = [
      'INITIALIZING ZERO-THREE SYSTEM',
      'LOADING HUMAGEAR PROTOCOLS',
      'ESTABLISHING SATELLITE CONNECTION',
      'ACCESSING ZAIA DATABASE',
      'SYNCING RIDER DATA',
      'HENSHIN SEQUENCE COMPLETE'
    ];

    let messageIndex = 0;
    const messageInterval = setInterval(() => {
      if (messageIndex < messages.length) {
        setLoadingText(messages[messageIndex]);
        messageIndex++;
      }
    }, 500);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(messageInterval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-black to-slate-900 opacity-90" />

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(6, 182, 212, 0.05) 0%, transparent 50%),
                           radial-gradient(circle at 80% 80%, rgba(6, 182, 212, 0.05) 0%, transparent 50%),
                           radial-gradient(circle at 40% 20%, rgba(34, 211, 238, 0.05) 0%, transparent 50%)`
        }} />
      </div>

      <div className="relative z-10 text-center px-8">
        <div className="mb-8 animate-pulse">
          <div className="text-cyan-400 text-6xl font-bold tracking-wider mb-4 glitch-text">
            ZERO-THREE
          </div>
          <div className="text-cyan-300 text-2xl font-light tracking-widest">
            RIDER SYSTEM PORTFOLIO
          </div>
        </div>

        <div className="w-96 h-2 bg-slate-800 rounded-full overflow-hidden mb-4 border border-cyan-400/30">
          <div
            className="h-full bg-gradient-to-r from-cyan-600 via-cyan-400 to-cyan-600 transition-all duration-300 shadow-lg shadow-cyan-400/50"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="text-cyan-400 text-sm font-mono tracking-wider animate-pulse">
          {loadingText}
          <span className="animate-pulse">...</span>
        </div>

        <div className="text-cyan-400/60 text-xs font-mono mt-2">
          {progress}%
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-8 text-cyan-400/40 text-xs font-mono">
        ZAIA ENTERPRISE // RIDER AUTHORIZATION REQUIRED
      </div>

      <div className="absolute bottom-8 right-8 text-cyan-400/40 text-xs font-mono">
        {new Date().toISOString().split('T')[0]} // {new Date().toLocaleTimeString()}
      </div>
    </div>
  );
}
