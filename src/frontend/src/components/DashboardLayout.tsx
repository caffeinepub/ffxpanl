import { type ReactNode } from 'react';

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-7xl relative">
        {/* Top corner brackets */}
        <div className="absolute -top-4 -left-4 w-16 h-16 border-t-4 border-l-4 border-neon-red glow-red-strong" />
        <div className="absolute -top-4 -right-4 w-16 h-16 border-t-4 border-r-4 border-neon-red glow-red-strong" />
        
        {/* Bottom corner brackets */}
        <div className="absolute -bottom-4 -left-4 w-16 h-16 border-b-4 border-l-4 border-neon-red glow-red-strong" />
        <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-4 border-r-4 border-neon-red glow-red-strong" />
        
        {/* Main content container */}
        <div className="relative bg-dark-black/80 backdrop-blur-sm border-2 border-neon-red glow-red p-8 md:p-12 lg:p-16">
          {/* Scan lines effect */}
          <div className="absolute inset-0 pointer-events-none scan-lines opacity-10" />
          
          {/* Diagonal accent lines */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-glow-blue to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-glow-blue to-transparent" />
          
          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-12 md:gap-16">
            {children}
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="relative z-10 mt-8 text-center text-glow-blue/60 text-sm">
        <p>
          Built with love using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neon-red hover:text-glow-blue transition-colors glow-text"
          >
            caffeine.ai
          </a>
        </p>
        <p className="mt-2 text-xs opacity-50">© {new Date().getFullYear()} FFXPANL - Gaming Control Panel</p>
      </footer>
    </div>
  );
}
