import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  Baby,
  CalendarCheck,
  Car,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Facebook,
  HeartHandshake,
  Instagram,
  MapPin,
  Menu,
  Moon,
  Phone,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Users,
  Wand2,
  X
} from "lucide-react";
import "./styles.css";

const address =
  "Shop 34, Sripuram Colony, Nagarjuna Sagar Rd, Sagar Complex Signal, B.N Reddy Nagar, Hyderabad - 500079";
const phone = "+917093410545";
const displayPhone = "+91 70934 10545";

const salonImages = [
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1200&q=80"
];

const services = [
  { title: "Hair Cut", icon: Scissors, desc: "Sharp everyday cuts and polished executive looks.", price: "Starts at Rs. ___" },
  { title: "Beard Styling", icon: Wand2, desc: "Clean shaping, fades, trims, and modern beard lines.", price: "Starts at Rs. ___" },
  { title: "Hair Styling", icon: Sparkles, desc: "Event-ready styling with a refined salon finish.", price: "Starts at Rs. ___" },
  { title: "Kids Haircuts", icon: Baby, desc: "Patient, neat, and comfortable grooming for children.", price: "Starts at Rs. ___" },
  { title: "Family Grooming", icon: Users, desc: "Convenient grooming appointments for the whole family.", price: "Starts at Rs. ___" },
  { title: "Trendy Hairstyles", icon: Star, desc: "Fresh fades, textured looks, and style-led updates.", price: "Starts at Rs. ___" }
];

const features = [
  { title: "Hygienic & Professional", icon: ShieldCheck, text: "Clean tools, organized stations, and a careful salon routine." },
  { title: "Family & Kid Friendly", icon: HeartHandshake, text: "A calm environment designed for adults, kids, and families." },
  { title: "Affordable Pricing", icon: Star, text: "Premium grooming energy with accessible local pricing." },
  { title: "Skilled Stylists", icon: Scissors, text: "Experienced specialists for cuts, styling, and beard care." },
  { title: "NFC Mobile Payments", icon: CreditCard, text: "Fast tap-to-pay support for smooth checkout." },
  { title: "Convenient Location", icon: Car, text: "Easy access near Sagar Complex Signal with nearby parking." }
];

const testimonials = [
  { name: "Akhil R.", text: "Clean salon, skilled haircut, and the beard styling was exactly what I wanted." },
  { name: "Priya S.", text: "Very comfortable for families. My son's haircut was quick and neat." },
  { name: "Naveen K.", text: "Premium feel without heavy pricing. Rashid understands styles very well." }
];

function SectionTitle({ title, text, align = "center" }) {
  return (
    <div className={`mx-auto mb-8 md:mb-12 max-w-3xl ${align === "left" ? "text-left" : "text-center"}`}>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="font-display text-2xl text-white sm:text-4xl md:text-6xl"
      >
        {title}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ delay: 0.08 }}
        className="mt-3 text-sm leading-7 text-smoke sm:text-base sm:leading-8 md:text-lg"
      >
        {text}
      </motion.p>
    </div>
  );
}

function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false);
  const links = ["About", "Services", "Stylists", "Gallery", "Contact"];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/75 backdrop-blur-2xl">
      <nav className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center border border-champagne/60 bg-gold/10 font-display text-xl text-gold">B</span>
          <span>
            <span className="block font-display text-xl leading-5 text-white">The Bob</span>
            <span className="block text-[11px] uppercase tracking-[0.34em] text-champagne">Family Saloon</span>
          </span>
        </a>
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium text-white/72 transition hover:text-gold">
              {link}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="icon-btn" aria-label="Toggle theme">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="#booking" className="gold-btn">Book Appointment</a>
        </div>
        <button className="icon-btn lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu size={21} />
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-ink/95 p-6 backdrop-blur-xl lg:hidden">
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl text-white">The Bob Family Saloon</span>
              <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close menu"><X size={20} /></button>
            </div>
            <div className="mt-12 grid gap-6">
              {links.map((link) => (
                <a key={link} onClick={() => setOpen(false)} href={`#${link.toLowerCase()}`} className="border-b border-white/10 pb-4 font-display text-4xl text-white">
                  {link}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-20">
      <div className="absolute inset-0">
        <img src={salonImages[0]} alt="Premium salon interior" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/82 to-ink/30" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
      </div>
      <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-6 sm:gap-10 px-4 py-10 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <motion.div initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
          <p className="mb-3 sm:mb-5 text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.48em] text-champagne">Style. Grooming. Confidence.</p>
          <h1 className="font-display text-3xl leading-[1.05] text-white sm:text-5xl md:text-7xl xl:text-8xl sm:leading-[0.98]">
            Premium Grooming Experience for the Whole Family
          </h1>
          <p className="mt-4 sm:mt-7 max-w-2xl text-sm leading-7 text-white/76 sm:text-lg sm:leading-8 md:text-xl">
            Professional Haircuts, Beard Styling & Family Grooming in B.N Reddy Nagar.
          </p>
          <div className="mt-6 sm:mt-9 flex flex-col gap-3 sm:gap-4 sm:flex-row">
            <a href="#booking" className="gold-btn justify-center"><CalendarCheck size={18} />Book Appointment</a>
            <a href={`tel:${phone}`} className="dark-btn justify-center"><Phone size={18} />Call Now</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.9 }} className="hidden lg:block">
          <div className="glass-panel relative ml-auto max-w-md p-5">
            <img src={salonImages[1]} alt="Barber styling a client" className="h-[520px] w-full object-cover" />
            <div className="absolute -bottom-6 -left-8 border border-champagne/30 bg-ink/88 p-6 shadow-glow backdrop-blur-xl">
              <p className="font-display text-4xl text-gold">5★</p>
              <p className="mt-1 text-sm text-white/72">Customer Satisfaction</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const stats = ["5★ Customer Satisfaction", "Professional Stylists", "Family Friendly", "Modern Grooming"];
  return (
    <section id="about" className="section-pad bg-ink">
      <div className="mx-auto grid max-w-7xl gap-8 sm:gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <motion.div key={stat} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="glass-panel p-5">
              <div className="mb-6 h-px w-12 bg-gold" />
              <p className="font-display text-lg sm:text-2xl text-white">{stat}</p>
            </motion.div>
          ))}
        </div>
        <div>
          <SectionTitle align="left" title="A Polished Salon for Every Generation" text="The Bob Family Saloon blends professional grooming standards with a warm family-friendly atmosphere. From precise cuts and beard lines to comfortable kids appointments, the experience is stylish, hygienic, and accessible." />
          <p className="max-w-2xl leading-8 text-white/68">
            Located near Sagar Complex Signal in B.N Reddy Nagar, the salon is built around skilled service, clean stations, modern looks, and affordable premium grooming for everyday confidence.
          </p>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section-pad bg-night">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle title="Signature Grooming Services" text="Elegant essentials for men, kids, and families, delivered with detail and polish." />
        <div className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, icon: Icon, desc, price }, index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} whileHover={{ y: -8 }} className="service-card">
              <Icon className="text-gold" size={30} />
              <h3 className="mt-4 sm:mt-7 font-display text-lg sm:text-3xl text-white">{title}</h3>
              <p className="mt-2 sm:mt-3 min-h-0 sm:min-h-16 text-xs sm:text-sm leading-5 sm:leading-7 text-smoke hidden sm:block">{desc}</p>
              <div className="mt-4 sm:mt-7 flex items-center justify-between gap-2 sm:gap-4">
                <span className="text-xs sm:text-sm text-champagne hidden sm:inline">{price}</span>
                <a href="#booking" className="small-btn text-[10px] sm:text-xs">Book Now</a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stylists() {
  const stylists = [
    { name: "Rashid Khan", role: "Expert in Hair & Beard Styling", img: salonImages[4], exp: "Hair & Beard Specialist" },
    { name: "Sammer", role: "Precision Haircut Specialist", img: salonImages[2], exp: "Precision Cut Specialist" }
  ];
  return (
    <section id="stylists" className="section-pad bg-ink">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle title="Expert Stylists" text="Specialists who bring technical grooming, calm consultation, and trend-aware finishing to every appointment." />
        <div className="grid gap-8 md:grid-cols-2">
          {stylists.map((stylist) => (
            <motion.article key={stylist.name} whileHover={{ y: -8 }} className="glass-panel grid overflow-hidden md:grid-cols-[0.9fr_1fr]">
              <img src={stylist.img} alt={`${stylist.name} stylist profile`} className="h-80 w-full object-cover md:h-full" />
              <div className="p-8">
                <span className="text-xs uppercase tracking-[0.3em] text-gold">{stylist.exp}</span>
                <h3 className="mt-3 sm:mt-5 font-display text-3xl sm:text-5xl text-white">{stylist.name}</h3>
                <p className="mt-2 sm:mt-4 text-sm sm:text-lg text-smoke">{stylist.role}</p>
                <div className="mt-8 flex gap-3">
                  <button className="icon-btn" aria-label={`${stylist.name} Instagram`}><Instagram size={18} /></button>
                  <button className="icon-btn" aria-label={`${stylist.name} Facebook`}><Facebook size={18} /></button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="section-pad bg-night">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle title="Gallery" text="A premium hairstyle showcase with salon details, texture, finishing, and before-after inspiration." />
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {salonImages.map((img, index) => (
            <motion.div key={img} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="group mb-5 overflow-hidden border border-white/10 bg-white/5">
              <img src={img} alt={`Salon grooming showcase ${index + 1}`} className={`w-full object-cover transition duration-700 group-hover:scale-105 ${index % 3 === 0 ? "h-96" : "h-72"}`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="section-pad bg-ink">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle title="Why Choose Us" text="Professional grooming with the practical details families care about." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, text, icon: Icon }, index) => (
            <motion.div key={title} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="feature-card">
              <Icon size={26} className="text-gold" />
              <h3 className="mt-5 font-display text-2xl text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-smoke">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const next = () => setActive((active + 1) % testimonials.length);
  const prev = () => setActive((active - 1 + testimonials.length) % testimonials.length);
  return (
    <section className="section-pad bg-night">
      <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
        <SectionTitle title="Customer Reviews" text="Local clients trust the team for clean work, calm service, and reliable style." />
        <div className="glass-panel relative p-8 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35 }}>
              <div className="mb-6 flex justify-center gap-1 text-gold">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={20} fill="currentColor" />)}</div>
              <p className="font-display text-xl leading-tight text-white sm:text-3xl md:text-5xl">"{testimonials[active].text}"</p>
              <p className="mt-7 text-sm uppercase tracking-[0.28em] text-champagne">{testimonials[active].name}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-9 flex justify-center gap-3">
            <button onClick={prev} className="icon-btn" aria-label="Previous review"><ChevronLeft size={18} /></button>
            <button onClick={next} className="icon-btn" aria-label="Next review"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-pad bg-ink">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <SectionTitle title="Visit The Bob Family Saloon" text="Call directly or message on WhatsApp for a quick appointment." />
        <div className="glass-panel overflow-hidden">
          <iframe
            title="The Bob Family Saloon map"
            src="https://www.google.com/maps?q=Shop%2034%2C%20Sripuram%20Colony%2C%20Nagarjuna%20Sagar%20Rd%2C%20B.N%20Reddy%20Nagar%2C%20Hyderabad%20500079&output=embed"
            className="h-72 sm:h-96 w-full border-0 grayscale"
            loading="lazy"
          />
          <div className="grid gap-4 p-5 sm:p-6 text-sm text-white/75 md:grid-cols-2">
            <p className="flex gap-3"><MapPin className="mt-1 shrink-0 text-gold" size={18} />{address}</p>
            <p className="flex gap-3"><Clock className="mt-1 shrink-0 text-gold" size={18} />Open daily: 9:00 AM - 10:00 PM</p>
          </div>
          <div id="booking" className="grid gap-3 px-5 pb-5 sm:px-6 sm:pb-6 sm:grid-cols-2">
            <a className="gold-btn justify-center" href={`tel:${phone}`}><Phone size={18} />Call {displayPhone}</a>
            <a className="dark-btn justify-center" href={`https://wa.me/${phone.replace("+", "")}`}><Phone size={18} />WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night px-4 pb-28 pt-8 sm:pt-12 lg:px-8 lg:pb-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl text-white">The Bob Family Saloon</h2>
          <p className="mt-3 max-w-md text-sm leading-7 text-smoke">Style. Grooming. Confidence. Premium family grooming in B.N Reddy Nagar, Hyderabad.</p>
        </div>
        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.28em] text-champagne">Quick Links</p>
          <div className="grid gap-2 text-sm text-smoke">
            {["About", "Services", "Stylists", "Gallery", "Contact"].map((link) => <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-gold">{link}</a>)}
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.28em] text-champagne">Connect</p>
          <div className="flex gap-3"><button className="icon-btn"><Instagram size={18} /></button><button className="icon-btn"><Facebook size={18} /></button></div>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-xs text-white/42">© 2026 The Bob Family Saloon. All rights reserved.</p>
    </footer>
  );
}

function MobileNav() {
  return (
    <div className="fixed inset-x-4 bottom-4 z-40 grid grid-cols-4 border border-white/10 bg-ink/88 p-2 shadow-glass backdrop-blur-2xl lg:hidden">
      {[["Home", "#home", Scissors], ["Book", "#booking", CalendarCheck], ["Call", `tel:${phone}`, Phone], ["Map", "#contact", MapPin]].map(([label, href, Icon]) => (
        <a key={label} href={href} className="flex flex-col items-center gap-1 py-2 text-[11px] text-white/70">
          <Icon size={18} className="text-gold" />
          {label}
        </a>
      ))}
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState("dark");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);

  const schema = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: "The Bob Family Saloon",
    telephone: displayPhone,
    address,
    areaServed: "B.N Reddy Nagar, Hyderabad",
    slogan: "Style. Grooming. Confidence."
  }), []);

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <motion.div className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gold" style={{ scaleX }} />
      <Navbar theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <About />
        <Services />
        <Stylists />
        <Gallery />
        <WhyChoose />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <a href={`https://wa.me/${phone.replace("+", "")}`} className="fixed bottom-24 right-5 z-40 hidden items-center gap-2 bg-[#25D366] px-5 py-3 text-sm font-bold text-ink shadow-glow lg:flex">
        <Phone size={18} /> WhatsApp
      </a>
      <MobileNav />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
