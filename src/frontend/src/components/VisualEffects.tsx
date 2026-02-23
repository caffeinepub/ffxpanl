export function VisualEffects() {
  return (
    <div className="absolute inset-0 pointer-events-none z-[5] overflow-hidden">
      {/* Fire flames - bottom left */}
      <img
        src="/assets/generated/fire-flames.dim_512x512.png"
        alt=""
        className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 opacity-60 mix-blend-screen animate-flicker"
        style={{ transform: 'scaleX(-1)' }}
      />
      
      {/* Fire flames - bottom right */}
      <img
        src="/assets/generated/fire-flames.dim_512x512.png"
        alt=""
        className="absolute bottom-0 right-0 w-64 h-64 md:w-96 md:h-96 opacity-60 mix-blend-screen animate-flicker"
      />
      
      {/* Lightning effects - top left */}
      <img
        src="/assets/generated/lightning-effects.dim_512x512.png"
        alt=""
        className="absolute top-0 left-1/4 w-48 h-48 md:w-72 md:h-72 opacity-70 mix-blend-screen animate-lightning"
      />
      
      {/* Lightning effects - top right */}
      <img
        src="/assets/generated/lightning-effects.dim_512x512.png"
        alt=""
        className="absolute top-0 right-1/4 w-48 h-48 md:w-72 md:h-72 opacity-70 mix-blend-screen animate-lightning"
        style={{ animationDelay: '0.5s' }}
      />
      
      {/* Smoke particles - left side */}
      <img
        src="/assets/generated/smoke-particles.dim_512x512.png"
        alt=""
        className="absolute top-1/4 left-0 w-80 h-80 md:w-[32rem] md:h-[32rem] opacity-30 mix-blend-screen animate-float"
      />
      
      {/* Smoke particles - right side */}
      <img
        src="/assets/generated/smoke-particles.dim_512x512.png"
        alt=""
        className="absolute top-1/3 right-0 w-80 h-80 md:w-[32rem] md:h-[32rem] opacity-30 mix-blend-screen animate-float"
        style={{ animationDelay: '2s' }}
      />
      
      {/* Sparks - top center */}
      <img
        src="/assets/generated/sparks-effects.dim_512x512.png"
        alt=""
        className="absolute top-10 left-1/2 -translate-x-1/2 w-40 h-40 md:w-56 md:h-56 opacity-80 mix-blend-screen animate-sparkle"
      />
      
      {/* Sparks - bottom center */}
      <img
        src="/assets/generated/sparks-effects.dim_512x512.png"
        alt=""
        className="absolute bottom-20 left-1/2 -translate-x-1/2 w-32 h-32 md:w-48 md:h-48 opacity-70 mix-blend-screen animate-sparkle"
        style={{ animationDelay: '1s' }}
      />
    </div>
  );
}
