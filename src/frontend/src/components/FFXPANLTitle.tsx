export function FFXPANLTitle() {
  return (
    <div className="relative w-full flex justify-center">
      <h1 className="title-3d text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-wider text-center">
        FFXPANL
      </h1>
      
      {/* Glowing underline */}
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-neon-red to-transparent glow-red-strong animate-pulse-glow" />
    </div>
  );
}
