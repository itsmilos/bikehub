import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col items-center justify-center px-6 py-16 text-center lg:px-12">
        <div className="absolute h-[380px] w-[380px] rounded-full bg-[#eeeeeb] sm:h-[560px] sm:w-[560px] lg:h-[680px] lg:w-[680px]" />

        <div className="absolute bottom-[18%] h-16 w-[280px] rounded-full bg-black/10 blur-2xl sm:w-[380px] lg:w-[440px]" />

        <p className="relative z-10 text-xs font-bold uppercase tracking-[0.25em] text-black/40">
          Ride without compromise
        </p>

        <img
          src="/bike.png"
          alt="Premium mountain bike"
          className="relative z-10 mt-4 w-full max-w-[420px] object-contain sm:max-w-[560px] lg:max-w-[680px]"
        />

        <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
          <div className="absolute right-[6%] top-[20%] flex items-center gap-3">
            <div className="h-px w-16 bg-black/30" />
            <div className="text-left">
              <p className="text-xs font-bold">ROCKSHOX</p>
              <p className="text-[10px] text-black/40">Factory Suspension</p>
            </div>
          </div>

          <div className="absolute left-[6%] bottom-[50%] flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs font-bold">SHIMANO XT</p>
              <p className="text-[10px] text-black/40">Drivetrain</p>
            </div>
            <div className="h-px w-16 bg-black/30" />
          </div>
        </div>

        <h1 className="relative z-10 mt-20 text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
          Built for the ride.
        </h1>

        <p className="relative z-10 mt-6 max-w-md text-base leading-7 text-black/50 sm:text-lg">
          Premium bikes and components engineered for riders who expect more
          from every ride.
        </p>

        <div className="relative z-10 mt-9 flex items-center gap-4">
          <Link
            href="/shop"
            className="rounded-xl bg-black px-7 py-4 text-sm font-bold text-white transition hover:bg-black/80"
          >
            Shop collection
          </Link>

          <Link
            href="/shop/bikes"
            className="rounded-xl border border-black/10 bg-white px-7 py-4 text-sm font-bold transition hover:border-black"
          >
            Explore bikes
          </Link>
        </div>

        <div className="relative z-10 mt-12 grid w-full max-w-lg grid-cols-3 border-t border-black/10 pt-6">
          <div>
            <p className="text-sm font-bold">Premium</p>
            <p className="mt-1 text-xs text-black/40">Components</p>
          </div>
          <div className="border-l border-black/10 pl-5">
            <p className="text-sm font-bold">Expert</p>
            <p className="mt-1 text-xs text-black/40">Selection</p>
          </div>
          <div className="border-l border-black/10 pl-5">
            <p className="text-sm font-bold">Fast</p>
            <p className="mt-1 text-xs text-black/40">Shipping</p>
          </div>
        </div>
      </div>
    </section>
  );
}
