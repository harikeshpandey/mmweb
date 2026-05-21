import {
  ShoppingCart,
  Store,
  Truck,
  Smartphone,
  ArrowRight,
  Star,
  Clock,
  MapPin,
} from "lucide-react";

import logo from "./assets/logo.png";

export default function App() {
  return (
    <div className="min-h-screen bg-yellow-400 text-green-950 overflow-hidden">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-6 md:px-16 py-5">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Mohalla Mart"
            className="w-12 h-12 rounded-2xl shadow-lg"
          />
          <div>
            <h1 className="text-2xl font-black">Mohalla Mart</h1>
            <p className="text-sm font-medium opacity-80">
              Hyperlocal Shopping App
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 font-semibold">
          <a href="#features" className="hover:opacity-70 transition">
            Features
          </a>
          <a href="#about" className="hover:opacity-70 transition">
            About
          </a>
          <a href="#download" className="hover:opacity-70 transition">
            Download
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="px-6 md:px-16 pt-10 pb-20">
        <div className="grid md:grid-cols-2 items-center gap-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-green-900 text-yellow-300 px-4 py-2 rounded-full text-sm font-bold shadow-lg mb-6">
              <Star size={16} />
              Fast • Local • Reliable
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              Your <span className="text-white">Neighbourhood</span> Grocery
              Store in One App
            </h1>

            <p className="mt-6 text-lg md:text-xl font-medium opacity-90 leading-relaxed max-w-xl">
              Mohalla Mart is a hyperlocal shopping platform that connects
              customers with nearby grocery stores for fast delivery, real-time
              shopping, and a seamless local buying experience.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <button className="bg-green-950 text-yellow-300 px-7 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:scale-105 transition flex items-center gap-2">
                Download App
                <ArrowRight size={20} />
              </button>

              <button className="border-2 border-green-950 px-7 py-4 rounded-2xl font-bold text-lg hover:bg-green-950 hover:text-yellow-300 transition">
                Learn More
              </button>
            </div>

            <div className="flex flex-wrap gap-8 mt-10">
              <div>
                <h2 className="text-3xl font-black">10K+</h2>
                <p className="font-semibold">Orders Delivered</p>
              </div>

              <div>
                <h2 className="text-3xl font-black">500+</h2>
                <p className="font-semibold">Local Stores</p>
              </div>

              <div>
                <h2 className="text-3xl font-black">24/7</h2>
                <p className="font-semibold">Customer Support</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative flex justify-center">
            <div className="absolute w-[350px] h-[350px] bg-yellow-300 blur-3xl rounded-full opacity-60"></div>

            <div className="relative bg-white/20 backdrop-blur-xl border border-white/30 rounded-[40px] p-8 shadow-2xl">
              <img
                src={logo}
                alt="Mohalla Mart Logo"
                className="w-[300px] rounded-[30px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="bg-green-950 text-yellow-200 rounded-t-[50px] px-6 md:px-16 py-24"
      >
        <div className="text-center">
          <h2 className="text-5xl font-black">Why Mohalla Mart?</h2>
          <p className="mt-4 text-lg opacity-80">
            Everything you need for smart hyperlocal shopping.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mt-16">
          <FeatureCard
            icon={<Store size={40} />}
            title="Local Stores"
            desc="Connect directly with trusted neighbourhood shops."
          />

          <FeatureCard
            icon={<Truck size={40} />}
            title="Fast Delivery"
            desc="Get groceries and essentials delivered quickly."
          />

          <FeatureCard
            icon={<Clock size={40} />}
            title="Real-Time Orders"
            desc="Track orders and delivery status live."
          />

          <FeatureCard
            icon={<ShoppingCart size={40} />}
            title="Easy Shopping"
            desc="Smooth shopping experience with smart UI."
          />
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="px-6 md:px-16 py-24 bg-yellow-300 text-green-950"
      >
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-5xl font-black leading-tight">
              Built for Local Communities
            </h2>

            <p className="mt-6 text-lg leading-relaxed font-medium">
              Mohalla Mart empowers local shopkeepers by helping them reach
              nearby customers digitally while providing users with a fast and
              convenient shopping experience.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-4">
                <MapPin className="text-green-900" />
                <p className="font-bold">
                  Discover stores around your locality
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Smartphone className="text-green-900" />
                <p className="font-bold">
                  Mobile-first shopping experience
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Truck className="text-green-900" />
                <p className="font-bold">
                  Quick doorstep delivery support
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-950 rounded-[40px] p-10 shadow-2xl">
            <img
              src={logo}
              alt="Mohalla Mart"
              className="w-full rounded-[30px]"
            />
          </div>
        </div>
      </section>

      {/* DOWNLOAD */}
<section
  id="download"
  className="px-6 md:px-16 py-24 bg-green-950 text-yellow-300 text-center"
>
  <h2 className="text-5xl font-black">
    Download Mohalla Mart
  </h2>

  <p className="mt-5 text-lg opacity-80 max-w-2xl mx-auto">
    Install the Mohalla Mart Android application directly from our website and
    experience fast hyperlocal shopping from nearby stores.
  </p>

  <div className="mt-12">
    <a
      href="/MohallaMart.apk"
      download
      className="inline-flex items-center gap-3 bg-yellow-300 text-green-950 px-10 py-5 rounded-3xl font-black text-xl shadow-2xl hover:scale-105 transition"
    >
      <Smartphone size={28} />
      Download APK
    </a>

    <p className="mt-5 text-sm opacity-70">
      Android APK • Secure Direct Download
    </p>
  </div>
</section>

      {/* FOOTER */}
      <footer className="bg-yellow-400 text-green-950 px-6 md:px-16 py-8 text-center font-bold">
        © 2026 Mohalla Mart • Hyperlocal Shopping Platform
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-yellow-300 text-green-950 rounded-[30px] p-8 shadow-2xl hover:-translate-y-2 transition">
      <div className="mb-5">{icon}</div>

      <h3 className="text-2xl font-black">{title}</h3>

      <p className="mt-3 font-medium opacity-80">{desc}</p>
    </div>
  );
}