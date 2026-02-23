interface DashboardButtonProps {
  label: string;
}

export function DashboardButton({ label }: DashboardButtonProps) {
  return (
    <button
      className="group relative px-8 py-4 bg-dark-black border-2 border-neon-red text-neon-red font-bold uppercase tracking-wider text-sm md:text-base transition-all duration-300 hover:scale-105 hover:border-glow-blue hover:text-glow-blue glow-red hover:glow-blue-strong clip-corners overflow-hidden"
      aria-disabled="true"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-neon-red/0 via-neon-red/20 to-neon-red/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
      
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-2 h-2 bg-glow-blue opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute top-0 right-0 w-2 h-2 bg-glow-blue opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-0 left-0 w-2 h-2 bg-glow-blue opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-0 right-0 w-2 h-2 bg-glow-blue opacity-0 group-hover:opacity-100 transition-opacity" />
      
      {/* Button text */}
      <span className="relative z-10 drop-shadow-glow">{label}</span>
      
      {/* Pulse animation */}
      <div className="absolute inset-0 border-2 border-neon-red opacity-0 group-hover:opacity-100 animate-ping-slow" />
    </button>
  );
}
