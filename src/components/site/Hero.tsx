import heroImg from "@/assets/hero-himachal.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <img
        src={heroImg}
        alt="Snowy Himachal mountain road with pine trees"
        width={1920}
        height={900}
        className="h-[520px] w-full object-cover md:h-[620px]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-deep/40 via-transparent to-transparent" />
      <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 md:block">
        <div className="relative flex h-[360px] w-[360px] items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-accent shadow-elevated" />
          <div className="absolute -top-4 left-10 h-6 w-6 rounded-full bg-teal" />
          <div className="absolute right-0 top-6 h-14 w-14 rounded-full bg-primary" />
          <svg className="absolute inset-0" viewBox="0 0 360 360" fill="none">
            <circle cx="180" cy="180" r="160" stroke="oklch(0.72 0.16 90)" strokeWidth="3" strokeDasharray="6 10" />
          </svg>
          <div className="relative z-10 text-center text-white">
            <div className="font-display italic text-2xl">Explore</div>
            <div className="font-display text-6xl font-black tracking-wider text-yellow-300 drop-shadow-lg">HIMACHAL</div>
            <div className="mx-auto mt-3 inline-block rounded-md bg-white/95 px-3 py-1 text-xs font-bold text-primary">
              Price On Request
            </div>
            <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-bold text-white shadow-card transition hover:bg-primary-deep">
              Know More →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
