function Landing({ onStart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-sage-green/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-water-blue/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-earth-brown/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-3xl text-center relative z-10 animate-fade-in-up">
        {/* Icon or illustration placeholder */}
        <div className="mb-8 text-8xl animate-pulse-soft">
          👕
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-dark-charcoal mb-6 leading-tight">
          What are you wearing right now?
        </h1>

        <p className="text-xl md:text-2xl text-warm-gray mb-4 leading-relaxed">
          Discover the hidden cost of your closet
        </p>

        <p className="text-base md:text-lg text-warm-gray/80 mb-12 max-w-xl mx-auto">
          Every piece of clothing has a significant impact, from water usage to worker wages.
          Build your outfit and see the real global impact.
        </p>

        <button
          onClick={onStart}
          className="btn-primary group"
        >
          <span className="flex items-center gap-2">
            Build Your Outfit
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </span>
        </button>

        {/* Statistics preview */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="animate-slide-in-left" style={{ animationDelay: '0.2s', opacity: 0 }}>
            <div className="text-3xl font-bold text-water-blue">1,000+</div>
            <div className="text-sm text-warm-gray mt-1">Gallons per Outfit</div>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: '0.4s', opacity: 0 }}>
            <div className="text-3xl font-bold text-ocean-teal">1M+</div>
            <div className="text-sm text-warm-gray mt-1">Microplastic Fibers</div>
          </div>
          <div className="animate-slide-in-right" style={{ animationDelay: '0.6s', opacity: 0 }}>
            <div className="text-3xl font-bold text-earth-brown">$.08+</div>
            <div className="text-sm text-warm-gray mt-1">Worker Wages</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landing;
