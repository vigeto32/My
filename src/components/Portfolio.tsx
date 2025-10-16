import { useState } from 'react';
import {
  Briefcase,
  Award,
  Mail,
  Github,
  Linkedin,
  Terminal,
  FileCode,
  Layers,
  Zap,
  Shield,
  Target
} from 'lucide-react';

export default function Portfolio() {
  const [activeFile, setActiveFile] = useState('profile.tsx');

  const files = [
    { name: 'profile.tsx', icon: FileCode, color: 'text-cyan-400' },
    { name: 'projects.tsx', icon: Layers, color: 'text-teal-400' },
    { name: 'contact.tsx', icon: Mail, color: 'text-cyan-300' }
  ];

  const projects = [
    {
      name: 'HumaGear System',
      classification: 'ZAIA TECH',
      description: 'Advanced e-commerce platform with real-time inventory management and AI-powered recommendations',
      tech: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
      status: 'ONLINE'
    },
    {
      name: 'Satellite Authentication',
      classification: 'RIDER TECH',
      description: 'Secure authentication system with multi-factor verification and biometric integration',
      tech: ['TypeScript', 'Express', 'JWT', 'OAuth2'],
      status: 'DEPLOYED'
    },
    {
      name: 'ArcNet Collaboration',
      classification: 'ZAIA SPEC',
      description: 'Real-time collaboration platform with end-to-end encryption and WebSocket architecture',
      tech: ['React', 'WebSockets', 'MongoDB', 'AWS'],
      status: 'ONLINE'
    }
  ];


  const getContent = () => {
    switch (activeFile) {
      case 'profile.tsx':
        return (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
              <div className="w-48 h-48 rounded-lg overflow-hidden border-4 border-cyan-400/50 shadow-2xl shadow-cyan-400/30">
                <img
                  src="/524308793_1269317001437733_8702633133015114336_n.jpg"
                  alt="Ryan Christopher G. Co"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-4xl font-bold text-cyan-400 tracking-wider">RYAN CHRISTOPHER G. CO</h1>
                <p className="text-slate-300 text-xl mt-2">Full-Stack Developer | Technology Specialist</p>
                <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                    ONLINE
                  </span>
                  <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs rounded-full border border-cyan-500/30">
                    ZERO-THREE RIDER
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 border border-cyan-400/20 p-6 rounded-lg">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="text-cyan-400" size={20} />
                <h2 className="text-xl font-bold text-cyan-400">RIDER PROFILE</h2>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Elite software engineer specializing in cutting-edge web development technology.
                Expertise in full-stack development, securing databases, and deploying
                innovative applications. Known for technical problem-solving and futuristic
                code architecture with advanced AI integration.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-800/50 border border-cyan-400/20 p-4 rounded-lg text-center">
                <Target className="text-cyan-400 mx-auto mb-2" size={32} />
                <div className="text-2xl font-bold text-cyan-400">50+</div>
                <div className="text-slate-400 text-sm">Projects Complete</div>
              </div>
              <div className="bg-slate-800/50 border border-teal-400/20 p-4 rounded-lg text-center">
                <Zap className="text-teal-400 mx-auto mb-2" size={32} />
                <div className="text-2xl font-bold text-teal-400">5+</div>
                <div className="text-slate-400 text-sm">Years Experience</div>
              </div>
              <div className="bg-slate-800/50 border border-cyan-300/20 p-4 rounded-lg text-center">
                <Award className="text-cyan-300 mx-auto mb-2" size={32} />
                <div className="text-2xl font-bold text-cyan-300">100%</div>
                <div className="text-slate-400 text-sm">Innovation Rate</div>
              </div>
            </div>
          </div>
        );

      case 'projects.tsx':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-6">
              <Briefcase className="text-cyan-400" size={24} />
              <h2 className="text-2xl font-bold text-cyan-400">RIDER PROJECTS</h2>
            </div>
            {projects.map((project, idx) => (
              <div key={idx} className="bg-slate-800/50 border border-cyan-400/20 p-6 rounded-lg hover:border-cyan-400/40 transition-all">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-cyan-400">{project.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded ${
                      project.classification === 'ZAIA TECH' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' :
                      project.classification === 'RIDER TECH' ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30' :
                      'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    }`}>
                      {project.classification}
                    </span>
                  </div>
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                    {project.status}
                  </span>
                </div>
                <p className="text-slate-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIdx) => (
                    <span key={techIdx} className="px-3 py-1 bg-slate-700/50 text-slate-300 text-sm rounded border border-slate-600">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case 'contact.tsx':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-6">
              <Mail className="text-cyan-400" size={24} />
              <h2 className="text-2xl font-bold text-cyan-400">SATELLITE COMMUNICATIONS</h2>
            </div>

            <div className="bg-slate-800/50 border border-cyan-400/20 p-6 rounded-lg">
              <p className="text-slate-300 mb-6">
                For project inquiries, collaboration requests, or encrypted transmissions,
                establish contact through one of the following satellite channels:
              </p>

              <div className="space-y-4">
                <a href="mailto:ryan.co@example.com" className="flex items-center gap-4 p-4 bg-slate-700/50 rounded-lg border border-slate-600 hover:border-cyan-400/50 transition-all group">
                  <Mail className="text-cyan-400 group-hover:scale-110 transition-transform" size={24} />
                  <div>
                    <div className="text-cyan-400 font-bold">Email</div>
                    <div className="text-slate-400 text-sm">ryan.co@example.com</div>
                  </div>
                </a>

                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-slate-700/50 rounded-lg border border-slate-600 hover:border-cyan-400/50 transition-all group">
                  <Github className="text-cyan-400 group-hover:scale-110 transition-transform" size={24} />
                  <div>
                    <div className="text-cyan-400 font-bold">GitHub</div>
                    <div className="text-slate-400 text-sm">github.com/ryanc</div>
                  </div>
                </a>

                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-slate-700/50 rounded-lg border border-slate-600 hover:border-cyan-400/50 transition-all group">
                  <Linkedin className="text-cyan-400 group-hover:scale-110 transition-transform" size={24} />
                  <div>
                    <div className="text-cyan-400 font-bold">LinkedIn</div>
                    <div className="text-slate-400 text-sm">linkedin.com/in/ryan-co</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-cyan-500/10 border border-cyan-400/30 p-4 rounded-lg">
              <div className="text-cyan-400 font-bold mb-2">TRANSMISSION NOTICE</div>
              <p className="text-slate-300 text-sm">
                All communications are satellite-encrypted. Response time: 24-48 hours.
                For urgent matters, mark transmission as HIGH PRIORITY.
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black text-slate-100">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-black to-slate-900" />

      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="absolute inset-0 grid-lines" />
      </div>

      <div className="relative z-10">
        <header className="border-b border-cyan-400/30 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-20">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Terminal className="text-cyan-400" size={28} />
                <div>
                  <div className="text-cyan-400 text-xl font-bold tracking-wider">ZERO-THREE PORTFOLIO</div>
                  <div className="text-cyan-400/60 text-xs font-mono">RIDER SYSTEM v3.0</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-cyan-400/60 text-xs font-mono hidden md:block">
                  {new Date().toLocaleDateString()} // {new Date().toLocaleTimeString()}
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                  <span className="text-cyan-400 text-sm font-mono">HENSHIN</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-3">
              <div className="bg-slate-900/80 border border-cyan-400/30 rounded-lg p-4 backdrop-blur-sm sticky top-24">
                <div className="text-cyan-400 text-sm font-bold mb-4 flex items-center gap-2">
                  <FileCode size={16} />
                  SYSTEM NAVIGATOR
                </div>
                <div className="space-y-2">
                  {files.map((file) => (
                    <button
                      key={file.name}
                      onClick={() => setActiveFile(file.name)}
                      className={`w-full flex items-center gap-3 p-3 rounded transition-all ${
                        activeFile === file.name
                          ? 'bg-cyan-400/20 border border-cyan-400/40'
                          : 'bg-slate-800/50 border border-slate-700 hover:border-cyan-400/30'
                      }`}
                    >
                      <file.icon className={file.color} size={18} />
                      <span className="text-slate-300 text-sm font-mono">{file.name}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-cyan-400/20">
                  <div className="text-cyan-400/60 text-xs font-mono mb-2">STATUS</div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-slate-400">
                      <span>Authorization:</span>
                      <span className="text-cyan-400">ZERO-THREE</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Connection:</span>
                      <span className="text-green-400">SATELLITE</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Access:</span>
                      <span className="text-green-400">GRANTED</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-9">
              <div className="bg-slate-900/80 border border-cyan-400/30 rounded-lg backdrop-blur-sm overflow-hidden">
                <div className="bg-slate-800/80 border-b border-cyan-400/30 px-6 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-cyan-500" />
                      <div className="w-3 h-3 rounded-full bg-teal-500" />
                      <div className="w-3 h-3 rounded-full bg-cyan-300" />
                    </div>
                    <span className="text-slate-300 text-sm font-mono">{activeFile}</span>
                  </div>
                  <div className="text-cyan-400/60 text-xs font-mono">READ ONLY</div>
                </div>

                <div className="p-8">
                  {getContent()}
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="border-t border-cyan-400/30 bg-slate-900/80 backdrop-blur-sm mt-12">
          <div className="container mx-auto px-6 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-slate-400 text-sm">
                © 2025 Ryan Christopher G. Co. All rights reserved.
              </div>
              <div className="text-cyan-400/60 text-xs font-mono">
                ZAIA ENTERPRISE // ZERO-THREE RIDER SYSTEM
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
