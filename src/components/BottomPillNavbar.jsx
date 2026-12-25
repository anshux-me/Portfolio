import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  AtSign,
  FileText,
  Github,
  Home,
  Linkedin,
  Mail,
  Menu,
  Twitter,
} from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolio';

const NAV_SECTIONS = [
  { num: '1', label: 'Home', id: 'home' },
  { num: '2', label: 'About', id: 'about' },
  { num: '3', label: 'Projects', id: 'projects' },
  { num: '4', label: 'Library', id: 'library' },
  { num: '5', label: 'Travel', to: '/travel' },
  { num: '6', label: 'Contact', id: 'contact' },
];

const SOCIAL_ICONS = {
  x: Twitter,
  github: Github,
  linkedin: Linkedin,
  resume: FileText,
  email: Mail,
};

export default function BottomPillNavbar({ onNavigate }) {
  const [mode, setMode] = useState('pill'); // 'pill' | 'menu' | 'socials'
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMode('pill');
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMode('pill');
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSectionClick = (id) => {
    setMode('pill');
    onNavigate(id);
  };

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
    >
      {mode === 'pill' && (
        <div className="flex items-center gap-1.5 px-2.5 py-2 rounded-full bg-[#0B0B0A] border border-white/10 shadow-[0_14px_35px_rgba(11,11,10,0.35)]">
          <button
            type="button"
            onClick={() => handleSectionClick('home')}
            aria-label="Go to Home"
            className="w-10 h-10 rounded-full text-[#EDE6DA] hover:bg-white/10 hover:text-[#C86442] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMode('menu')}
            aria-label="Open section menu"
            className="w-10 h-10 rounded-full text-[#EDE6DA] hover:bg-white/10 hover:text-[#C86442] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMode('socials')}
            aria-label="Open social links"
            className="w-10 h-10 rounded-full text-[#EDE6DA] hover:bg-white/10 hover:text-[#C86442] flex items-center justify-center transition-colors cursor-pointer"
          >
            <AtSign className="w-4 h-4" />
          </button>
        </div>
      )}

      {mode === 'menu' && (
        <div className="w-60 rounded-[26px] bg-[#080807] border border-white/10 p-3 shadow-[0_20px_45px_rgba(8,8,7,0.45)]">
          <div className="space-y-1 mb-3">
            {NAV_SECTIONS.map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMode('pill')}
                  className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-left text-[#EDE6DA] hover:bg-white/10 hover:text-[#C86442] transition-colors"
                >
                  <span className="font-mono-tech text-xs text-[#9FA89E]">
                    {item.num}
                  </span>
                  <span className="font-editorial text-xl tracking-wide">
                    {item.label}
                  </span>
                </Link>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionClick(item.id)}
                  className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-left text-[#EDE6DA] hover:bg-white/10 hover:text-[#C86442] transition-colors cursor-pointer"
                >
                  <span className="font-mono-tech text-xs text-[#9FA89E]">
                    {item.num}
                  </span>
                  <span className="font-editorial text-xl tracking-wide">
                    {item.label}
                  </span>
                </button>
              ),
            )}
          </div>

          <button
            type="button"
            onClick={() => setMode('pill')}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-full bg-white/10 hover:bg-white/15 text-[#EDE6DA] font-editorial text-lg tracking-wide transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>
        </div>
      )}

      {mode === 'socials' && (
        <div className="w-60 rounded-[26px] bg-[#080807] border border-white/10 p-3 shadow-[0_20px_45px_rgba(8,8,7,0.45)]">
          <div className="space-y-1 mb-3">
            {SOCIAL_LINKS.map((item) => {
              const Icon = SOCIAL_ICONS[item.key] || AtSign;
              const isExternal = item.href.startsWith('http') || item.href.endsWith('.pdf');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  onClick={() => setMode('pill')}
                  className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-[#EDE6DA] hover:bg-white/10 hover:text-[#C86442] transition-colors"
                >
                  <Icon className="w-4 h-4 text-[#9FA89E]" />
                  <span className="font-editorial text-xl tracking-wide">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMode('pill')}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-full bg-white/10 hover:bg-white/15 text-[#EDE6DA] font-editorial text-lg tracking-wide transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>
        </div>
      )}
    </nav>
  );
}
