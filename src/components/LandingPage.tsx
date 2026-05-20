"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import Lenis from "lenis";
import {
  ArrowRight,
  Bot,
  CalendarClock,
  ChartNoAxesCombined,
  Headphones,
  LineChart,
  PenLine,
  Search,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { motion, useInView, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { ComponentType, SVGProps } from "react";
import type * as THREE from "three";
import "./LandingPage.css";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const navItems = ["Agents", "Workflow", "Results", "About"];

const agents: Array<{
  title: string;
  description: string;
  icon: Icon;
  accent: string;
}> = [
  {
    title: "AI Customer Support Agent",
    description: "Resolves tickets, answers questions, and delights customers 24/7.",
    icon: Headphones,
    accent: "blue",
  },
  {
    title: "AI Sales Agent",
    description: "Qualifies leads, nurtures prospects, and closes deals on autopilot.",
    icon: LineChart,
    accent: "green",
  },
  {
    title: "AI Content Automation Agent",
    description: "Research, write, and publish high-quality content at scale.",
    icon: PenLine,
    accent: "violet",
  },
  {
    title: "AI Scheduling Agent",
    description: "Manage calendars, book meetings, and coordinate seamlessly.",
    icon: CalendarClock,
    accent: "blue",
  },
  {
    title: "AI Research Agent",
    description: "Find insights, analyze data, and deliver actionable intelligence.",
    icon: Search,
    accent: "green",
  },
];

const workflow = [
  {
    title: "Business Problem",
    description: "Repetitive tasks, manual work, and slow processes hold your business back.",
    icon: Zap,
  },
  {
    title: "AI Agent",
    description: "Autonomous AI agents understand, decide, and take action.",
    icon: Bot,
  },
  {
    title: "Automated Workflow",
    description: "AI agents integrate with your tools and run workflows end-to-end.",
    icon: Workflow,
  },
  {
    title: "Business Growth",
    description: "Save time, reduce costs, and scale your business with confidence.",
    icon: ChartNoAxesCombined,
  },
];

const metrics = [
  { label: "Reduced Workload", value: "68%", note: "Manual tasks automated", color: "cyan" },
  { label: "Increased Conversions", value: "42%", note: "More qualified leads", color: "green" },
  { label: "Time Saved", value: "1,250", note: "Hours per month saved", color: "violet" },
];

function OrbScene() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame(({ clock, mouse }) => {
    const t = clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = t * 0.14 + mouse.x * 0.24;
      group.current.rotation.x = -0.18 + mouse.y * 0.12;
    }
    if (core.current) {
      core.current.position.y = Math.sin(t * 0.8) * 0.08;
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 2, 4]} intensity={3} color="#70dfff" />
      <pointLight position={[-4, -2, 2]} intensity={2.4} color="#a66bff" />
      <group ref={group}>
        <mesh ref={core}>
          <sphereGeometry args={[1.45, 96, 96]} />
          <meshPhysicalMaterial
            color="#050712"
            emissive="#102348"
            emissiveIntensity={0.32}
            metalness={0.8}
            roughness={0.18}
            clearcoat={1}
            transmission={0.16}
          />
        </mesh>
        {[0, 1, 2].map((ring) => (
          <mesh key={ring} rotation={[1.15 + ring * 0.1, 0.2, ring * 0.58]}>
            <torusGeometry args={[2.05 + ring * 0.14, 0.012, 12, 220]} />
            <meshBasicMaterial color={ring === 1 ? "#a66bff" : "#70dfff"} transparent opacity={0.78 - ring * 0.16} />
          </mesh>
        ))}
        {Array.from({ length: 44 }).map((_, index) => {
          const angle = (index / 44) * Math.PI * 2;
          const radius = 2.05 + (index % 7) * 0.09;
          return (
            <mesh key={index} position={[Math.cos(angle) * radius, Math.sin(index) * 0.34, Math.sin(angle) * radius]}>
              <sphereGeometry args={[0.012 + (index % 4) * 0.003, 12, 12]} />
              <meshBasicMaterial color={index % 3 === 0 ? "#a66bff" : "#91e7ff"} transparent opacity={0.9} />
            </mesh>
          );
        })}
      </group>
    </>
  );
}

function CursorGlow() {
  const [point, setPoint] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => setPoint({ x: event.clientX, y: event.clientY });
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return <div className="cursor-glow" style={{ transform: `translate3d(${point.x - 180}px, ${point.y - 180}px, 0)` }} />;
}

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const numeric = Number(value.replace(/[^0-9.]/g, ""));
  const spring = useSpring(isInView ? numeric : 0, { stiffness: 42, damping: 18 });
  const [display, setDisplay] = useState(value.includes("$") ? "$0" : "0");

  useEffect(() => {
    return spring.on("change", (latest) => {
      if (value.includes("$")) setDisplay(`$${latest.toFixed(1)}M`);
      else if (value.includes(",")) setDisplay(Math.round(latest).toLocaleString("en-US"));
      else setDisplay(`${Math.round(latest)}%`);
    });
  }, [spring, value]);

  return <span ref={ref}>{display}</span>;
}

function ButtonLink({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "ghost" }) {
  return (
    <a className={`cta ${variant}`} href={href}>
      <span>{children}</span>
      <ArrowRight aria-hidden="true" />
    </a>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="elevatebyX home">
        elevateby<span>X</span>
      </a>
      <nav aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`}>
            {item}
          </a>
        ))}
      </nav>
      <a className="header-action" href="#cta">
        Book a Demo
      </a>
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);

  return (
    <section id="top" className="hero-section" ref={ref}>
      <motion.div className="hero-content" style={{ y, opacity }}>
        <motion.h1 initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: "easeOut" }}>
          AI Employees for Modern Businesses
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.12, ease: "easeOut" }}>
          We build autonomous AI agents that automate repetitive business operations.
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.24 }}>
          <ButtonLink href="#cta">Book a Demo</ButtonLink>
          <ButtonLink href="#agents" variant="ghost">
            See AI Agents
          </ButtonLink>
        </motion.div>
      </motion.div>

      <motion.div className="orb-stage" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.18 }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 42 }} dpr={[1, 1.75]}>
          <OrbScene />
        </Canvas>
      </motion.div>
      <div className="hero-horizon" />
      <a href="#agents" className="scroll-cue">
        Explore AI Agents
      </a>
    </section>
  );
}

function AgentsSection() {
  return (
    <section id="agents" className="agents-section page-band">
      <div className="section-shell">
        <div className="section-title compact">
          <h2>Specialized AI agents for every operating lane.</h2>
          <p>Deploy role-specific automation that plugs into support, sales, content, scheduling, and research systems.</p>
        </div>
        <div className="agent-orbit" aria-label="AI agent services">
          {agents.map(({ title, description, icon: Icon, accent }, index) => (
            <motion.article
              className={`agent-card ${accent}`}
              key={title}
              initial={{ opacity: 0, y: 42, rotateX: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              whileHover={{ y: -12, rotateX: 7, rotateY: index % 2 === 0 ? -7 : 7 }}
            >
              <div className="agent-icon">
                <Icon aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <ArrowRight aria-hidden="true" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkflowSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const [progress, setProgress] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const canScroll = max > 12;
      setScrollable(canScroll);
      setProgress(canScroll ? track.scrollLeft / max : 0);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, []);

  const onWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !scrollable) return;
    if (Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;

    const max = track.scrollWidth - track.clientWidth;
    if (max <= 0) return;

    const atStart = track.scrollLeft <= 0;
    const atEnd = track.scrollLeft >= max - 2;
    if ((event.deltaY > 0 && atEnd) || (event.deltaY < 0 && atStart)) return;

    event.preventDefault();
    track.scrollBy({ left: event.deltaY });
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !scrollable || event.button !== 0) return;
    dragRef.current = { active: true, startX: event.clientX, scrollLeft: track.scrollLeft };
    track.setPointerCapture(event.pointerId);
    track.classList.add("is-dragging");
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const drag = dragRef.current;
    if (!track || !drag.active) return;
    track.scrollLeft = drag.scrollLeft - (event.clientX - drag.startX) * 1.1;
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragRef.current.active) return;
    dragRef.current.active = false;
    track.classList.remove("is-dragging");
    if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
  };

  return (
    <section id="workflow" className="workflow-section page-band">
      <div className="section-shell">
        <div className={`workflow-scroll${scrollable ? " has-overflow" : ""}`} onWheel={onWheel}>
          <div
            className="workflow-track"
            ref={trackRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            {workflow.map(({ title, description, icon: Icon }, index) => (
              <motion.article
                className="workflow-card"
                key={title}
                initial={{ opacity: 0, x: 48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.58, delay: index * 0.08 }}
              >
                <div className="workflow-icon">
                  <Icon aria-hidden="true" />
                </div>
                <div>
                  <h2>{title}</h2>
                  <p>{description}</p>
                </div>
                {index < workflow.length - 1 ? <span className="flow-line" aria-hidden="true" /> : null}
              </motion.article>
            ))}
          </div>
          <div className="workflow-progress" aria-hidden={!scrollable}>
            <span className="workflow-progress-fill" style={{ transform: `scaleX(${progress})` }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Sparkline({ color }: { color: string }) {
  return (
    <svg className={`sparkline ${color}`} viewBox="0 0 180 58" aria-hidden="true">
      <path d="M4 49 L22 34 L38 41 L55 25 L72 31 L91 20 L110 29 L127 18 L146 24 L176 7" />
      <path className="spark-fill" d="M4 58 L4 49 L22 34 L38 41 L55 25 L72 31 L91 20 L110 29 L127 18 L146 24 L176 7 L176 58 Z" />
    </svg>
  );
}

function CaseStudySection() {
  return (
    <section id="results" className="case-section page-band">
      <div className="section-shell case-grid">
        <div className="case-intro glass-panel">
          <Sparkles aria-hidden="true" />
          <h2>Real Results. Measurable Impact.</h2>
          <p>See how our AI agents drive real business outcomes.</p>
        </div>
        {metrics.map((metric, index) => (
          <motion.article
            className="metric-card"
            key={metric.label}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.55 }}
            transition={{ duration: 0.55, delay: index * 0.05 }}
          >
            <span className="metric-label">{metric.label}</span>
            <strong>
              <Counter value={metric.value} />
            </strong>
            <p>{metric.note}</p>
            <Sparkline color={metric.color} />
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function AboutCtaSection() {
  return (
    <section id="about" className="about-cta-section">
      <div className="wave-field" aria-hidden="true" />
      <div className="about-copy">
        <p>elevatebyX builds AI systems that help businesses scale faster using intelligent automation.</p>
      </div>
      <div id="cta" className="final-cta">
        <h2>
          Your Next Employee <span>Isn&apos;t Human.</span>
        </h2>
        <ButtonLink href="mailto:hello@elevatebyx.com">Start Automating</ButtonLink>
      </div>
    </section>
  );
}

export function LandingPage() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.85 });
    let frame = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="landing-page">
      <CursorGlow />
      <Header />
      <main>
        <Hero />
        <AgentsSection />
        <WorkflowSection />
        <CaseStudySection />
        <AboutCtaSection />
      </main>
    </div>
  );
}
