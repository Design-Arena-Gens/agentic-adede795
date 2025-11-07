"use client";
import { Navigation } from "@/components/navigation";
import {
  ArrowUpRight,
  Cable,
  Cpu,
  Globe2,
  LineChart,
  LucideIcon,
  PanelsTopLeft,
  Sparkles,
  Workflow
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

type Capability = {
  title: string;
  description: string;
  points: string[];
  icon: LucideIcon;
};

type Project = {
  title: string;
  subtitle: string;
  description: string;
  impact: string[];
  links: { href: string; label: string }[];
};

const capabilities: Capability[] = [
  {
    title: "Network Architecture & Security",
    description:
      "Designing resilient enterprise networks with zero-trust policies, SD-WAN optimization, and seamless cross-site connectivity.",
    points: [
      "Layered security, segmentation & observability",
      "Cloud-native infrastructure with IaC baselines",
      "High-availability rollout across hybrid environments"
    ],
    icon: Cable
  },
  {
    title: "Full-Stack Product Engineering",
    description:
      "Building modern web platforms and internal tools with composable architectures, progressive enhancement, and premium UX.",
    points: [
      "TypeScript, Next.js, and edge-ready serverless APIs",
      "Modular design systems with accessibility at core",
      "Data-rich dashboards and streaming insights"
    ],
    icon: PanelsTopLeft
  },
  {
    title: "Automation & Intelligent Operations",
    description:
      "Automating workflows and business logic through orchestrated pipelines, event-driven services, and AI co-pilots.",
    points: [
      "Robotic process automation & low-latency workers",
      "System observability with proactive alerting",
      "Human-in-the-loop AI for critical decision flows"
    ],
    icon: Workflow
  },
  {
    title: "AI Integration On Demand",
    description:
      "Infusing intelligent capabilities by unifying data sources, vector pipelines, and custom LLM solutions to extend products.",
    points: [
      "Fine-tuned assistants for support & ops",
      "Realtime embeddings with privacy-first design",
      "AI readiness playbooks and capability roadmaps"
    ],
    icon: Sparkles
  }
];

const projects: Project[] = [
  {
    title: "Unified Operations Nerve Center",
    subtitle: "Multi-site infrastructure, telemetry & automation",
    description:
      "Architected a command center for a logistics network consolidating fleet telemetry, site operations, and predictive maintenance dashboards.",
    impact: [
      "Reduced incident response by 43% with AI-assisted alerts",
      "Automated provisioning across 18 regional hubs",
      "Delivered real-time visibility with digital twins"
    ],
    links: [
      { href: "#contact", label: "Schedule deep dive" },
      { href: "#", label: "Case study (PDF)" }
    ]
  },
  {
    title: "Customer 360 Web Platform",
    subtitle: "Experience layer bridging legacy ERPs & modern SaaS",
    description:
      "Led a multi-phase modernization program producing a unified customer portal with configurable modules, knowledge AI, and secure data pipelines.",
    impact: [
      "Served 150k active users with <150ms global latency",
      "Launched AI concierge handling 62% support queries",
      "Established CI/CD with automated compliance gates"
    ],
    links: [
      { href: "#contact", label: "Discuss transformation" },
      { href: "#", label: "Platform overview" }
    ]
  },
  {
    title: "Intelligent Field Automation",
    subtitle: "Edge computing, IoT orchestration & predictive insights",
    description:
      "Created an automation fabric for industrial assets, combining edge device governance, workflow scripting, and insight-driven optimization.",
    impact: [
      "Orchestrated 12k devices with zero-touch onboarding",
      "Cut manual interventions by 55% via event-driven bots",
      "Implemented adaptive AI models retraining nightly"
    ],
    links: [
      { href: "#contact", label: "See automation in action" }
    ]
  }
];

const stats = [
  { label: "Years in Integrated IT", value: "12+" },
  { label: "Enterprise Launches", value: "40+" },
  { label: "Automation Uptimes", value: "99.98%" },
  { label: "AI Engagement Lift", value: "3.4×" }
];

const process = [
  {
    title: "Discover & Architect",
    details:
      "Immersive workshops, capability audits, and system mapping to translate objectives into a resilient blueprint.",
    icon: Globe2
  },
  {
    title: "Engineer & Automate",
    details:
      "Full-stack delivery with infrastructure as code, modular UX patterns, and automation-first pipelines.",
    icon: Cpu
  },
  {
    title: "Integrate Intelligence",
    details:
      "Embed AI copilots, predictive analytics, and adaptive workflows that align with governance requirements.",
    icon: Sparkles
  },
  {
    title: "Operationalize & Scale",
    details:
      "Continuous optimization, observability suites, and enablement programs to keep teams shipping confidently.",
    icon: LineChart
  }
];

const stack = [
  "Next.js & Edge Runtimes",
  "TypeScript & Node.js",
  "Python Automation",
  "Kubernetes & Docker",
  "Azure & AWS",
  "Cisco & Fortinet",
  "Terraform & Pulumi",
  "Kafka & Event Mesh",
  "OpenAI & LangChain",
  "Supabase & Postgres",
  "Power Platform",
  "Grafana & Prometheus"
];

const motionVariants = {
  fadeUp: {
    hidden: { opacity: 0, y: 40 },
    show: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.12,
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  }
};

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <div className="hero-grid pointer-events-none fixed inset-0 opacity-80" />
      <div className="light-beam animate-pulseGlow" />
      <Navigation />
      <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-6 pb-32 pt-40 md:px-12 lg:px-16">
        <motion.section
          id="home"
          initial="hidden"
          animate="show"
          variants={motionVariants.fadeUp}
          className="relative overflow-hidden rounded-3xl border border-slate-800/70 bg-surface-alt/80 p-10 pt-16 shadow-2xl shadow-blue-900/40 backdrop-blur-lg md:p-14"
        >
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gradient-to-br from-[#39f3ff]/40 to-[#3b82f6]/30 blur-3xl" />
          <div className="absolute -bottom-10 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#3b82f6]/30 to-transparent blur-3xl" />
          <div className="grid gap-10 lg:grid-cols-[3fr,2fr] lg:items-end">
            <div className="space-y-8">
              <motion.span
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-950/40 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-300"
                variants={motionVariants.fadeUp}
                custom={0.2}
              >
                Karachi • Global Engagement
              </motion.span>
              <motion.h1
                className="font-display text-4xl leading-tight text-white md:text-5xl lg:text-6xl"
                variants={motionVariants.fadeUp}
                custom={0.4}
              >
                Murad Khan — Building Smarter Systems for the Digital Age.
              </motion.h1>
              <motion.p
                className="max-w-2xl text-lg text-slate-300 md:text-xl"
                variants={motionVariants.fadeUp}
                custom={0.6}
              >
                IT solutions expert, full-stack developer, and automation
                engineer crafting dependable infrastructure, premium digital
                products, and intelligent workflows for organizations that need
                to move faster without compromising on security.
              </motion.p>
              <motion.div
                className="flex flex-col gap-4 md:flex-row"
                variants={motionVariants.fadeUp}
                custom={0.8}
              >
                <Link
                  href="#contact"
                  className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#39f3ff] to-[#3b82f6] px-6 py-3 font-semibold text-slate-950 transition hover:shadow-glow"
                >
                  Start a project
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
                <Link
                  href="#projects"
                  className="hover-outline inline-flex items-center justify-center gap-3 rounded-full bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:text-white"
                >
                  View signature builds
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </div>
            <motion.div
              className="glass-panel relative rounded-3xl border border-slate-700/40 p-6"
              variants={motionVariants.fadeUp}
              custom={1}
            >
              <div className="absolute inset-0 rounded-3xl border border-[#39f3ff]/20" />
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={stat.label} className="space-y-2">
                    <motion.span
                      className="block text-3xl font-semibold text-white md:text-4xl"
                      variants={motionVariants.fadeUp}
                      custom={1 + index * 0.1}
                    >
                      {stat.value}
                    </motion.span>
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.section>

        <section
          id="about"
          className="grid gap-12 lg:grid-cols-[1.2fr,1fr] lg:items-start"
        >
          <div className="space-y-8">
            <motion.h2
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={motionVariants.fadeUp}
              className="font-display text-3xl text-white md:text-4xl"
            >
              Trusted to ship complex transformations that balance stability,
              security, and speed.
            </motion.h2>
            <motion.p
              className="text-lg text-slate-300"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={motionVariants.fadeUp}
              custom={0.3}
            >
              From Karachi to global delivery, Murad partners with leadership
              teams to modernize infrastructure, reimagine digital products, and
              embed automation that empowers people. He specializes in blending
              networking depth with full-stack craftsmanship and AI strategy,
              making complex systems feel accessible and scalable.
            </motion.p>
            <motion.div
              className="glass-panel grid gap-4 rounded-3xl border border-slate-800/60 p-6 md:grid-cols-2"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={motionVariants.fadeUp}
              custom={0.5}
            >
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  On-call strengths
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-200">
                  <li>• Architecture advisory for modern IT estates</li>
                  <li>• Full-stack delivery pods ready for execution</li>
                  <li>• Automation squads tuned for high-impact outcomes</li>
                </ul>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  Collaboration modes
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-200">
                  <li>• Fractional tech leadership engagements</li>
                  <li>• Project-based delivery & accelerators</li>
                  <li>• Technical mentorship for in-house teams</li>
                </ul>
              </div>
            </motion.div>
          </div>
          <motion.div
            className="relative overflow-hidden rounded-3xl border border-slate-800/60 bg-surface-alt/60 p-8"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            variants={motionVariants.fadeUp}
            custom={0.6}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#39f3ff]/20 via-transparent to-[#3b82f6]/20 opacity-70" />
            <div className="relative space-y-6">
              <h3 className="font-display text-2xl text-white">
                What partners say
              </h3>
              <p className="text-sm text-slate-300">
                “Murad architected our entire automation stack — from resilient
                networking foundations to AI-aligned workflows. He translated
                vision into reality with clarity, speed, and bulletproof
                execution.”
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#39f3ff] to-[#3b82f6] opacity-80" />
                <div>
                  <p className="font-semibold text-white">
                    Farah Siddiqui · COO, Horizon Logistics
                  </p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Enterprise automation engagement
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section
          id="capabilities"
          className="grid gap-10 rounded-3xl border border-slate-800/60 bg-surface-alt/60 p-10 backdrop-blur-lg"
        >
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-3xl text-white md:text-4xl">
                Core Capabilities
              </h2>
              <p className="mt-3 max-w-2xl text-slate-400">
                Modular services designed to blueprint, launch, and evolve
                digital ecosystems that stay resilient and intelligent.
              </p>
            </div>
            <Link
              href="#contact"
              className="hover-outline hidden items-center gap-3 rounded-full bg-slate-900/70 px-5 py-2 text-sm font-semibold text-slate-200 transition hover:text-white md:flex"
            >
              Build with Murad
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {capabilities.map((capability, index) => (
              <motion.article
                key={capability.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                variants={motionVariants.fadeUp}
                custom={index * 0.2}
                className="group relative overflow-hidden rounded-3xl border border-slate-800/60 bg-slate-950/50 p-8 transition hover:-translate-y-1 hover:border-[#39f3ff]/40 hover:shadow-glow"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#39f3ff]/15 via-transparent to-[#3b82f6]/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative space-y-6">
                  <capability.icon className="h-12 w-12 text-[#39f3ff]" />
                  <div className="space-y-3">
                    <h3 className="font-display text-2xl text-white">
                      {capability.title}
                    </h3>
                    <p className="text-sm text-slate-300">
                      {capability.description}
                    </p>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-200">
                    {capability.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1 h-2 w-2 rounded-full bg-[#39f3ff]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-3xl text-white md:text-4xl">
                Signature Work
              </h2>
              <p className="max-w-2xl text-slate-400">
                Selected transformations highlighting end-to-end delivery with
                measurable impact across infrastructure, software, and
                automation.
              </p>
            </div>
            <Link
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#39f3ff]/20 to-[#3b82f6]/20 px-5 py-2 text-sm font-semibold text-[#39f3ff] transition hover:from-[#39f3ff]/40 hover:to-[#3b82f6]/40"
            >
              Request portfolio briefing
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-10">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                variants={motionVariants.fadeUp}
                custom={index * 0.2}
                className="group relative overflow-hidden rounded-3xl border border-slate-800/60 bg-surface-alt/70 p-10 transition duration-500 hover:-translate-y-1 hover:border-[#39f3ff]/40 hover:shadow-glow"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-[#39f3ff]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative grid gap-8 lg:grid-cols-[1.6fr,1fr]">
                  <div className="space-y-6">
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
                      {project.subtitle}
                    </p>
                    <h3 className="font-display text-2xl text-white md:text-3xl">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-300">{project.description}</p>
                    <ul className="space-y-2 text-sm text-slate-200">
                      {project.impact.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1 h-2 w-2 rounded-full bg-[#3b82f6]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col justify-between gap-6 lg:items-end">
                    <div className="flex flex-wrap gap-3">
                      {project.links.map((link) => (
                        <Link
                          key={link.label}
                          href={link.href}
                          className="hover-outline inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200 transition hover:text-white"
                        >
                          {link.label}
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      ))}
                    </div>
                    <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-950/60">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(57,243,255,0.3),transparent_60%)] opacity-80" />
                      <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                      <p className="relative px-5 py-4 text-xs uppercase tracking-[0.3em] text-slate-400">
                        Systems topology preview
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section
          id="process"
          className="grid gap-12 rounded-3xl border border-slate-800/60 bg-surface-alt/60 p-10"
        >
          <div className="space-y-4">
            <h2 className="font-display text-3xl text-white md:text-4xl">
              Operating Model
            </h2>
            <p className="max-w-3xl text-slate-400">
              A strategy-to-delivery operating system engineered for clarity,
              velocity, and measurable outcomes — aligned with leadership and
              grounded in technical excellence.
            </p>
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            {process.map((step, index) => (
              <motion.div
                key={step.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                variants={motionVariants.fadeUp}
                custom={index * 0.2}
                className="relative overflow-hidden rounded-3xl border border-slate-800/60 bg-slate-950/50 p-8"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#39f3ff]/15 via-transparent to-[#3b82f6]/20 opacity-0 transition duration-500 hover:opacity-100" />
                <div className="relative space-y-4">
                  <step.icon className="h-10 w-10 text-[#3b82f6]" />
                  <h3 className="font-display text-xl text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-300">{step.details}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="grid gap-10 rounded-3xl border border-slate-800/60 bg-slate-950/50 p-10">
          <div className="space-y-4">
            <h2 className="font-display text-3xl text-white md:text-4xl">
              Tooling & Preferred Stack
            </h2>
            <p className="max-w-3xl text-slate-400">
              Future-ready solutions demand a balanced stack. Murad blends
              powerful open-source foundations, enterprise platforms, and
              AI-ready services — selecting the right tool for the mission.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {stack.map((item, index) => (
              <motion.div
                key={item}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                variants={motionVariants.fadeUp}
                custom={index * 0.05}
                className="hover-outline rounded-2xl border border-slate-800/60 bg-slate-900/60 px-5 py-4 text-sm text-slate-200 transition hover:-translate-y-1"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="relative overflow-hidden rounded-3xl border border-slate-800/60 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-10"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(57,243,255,0.35),transparent_60%)] opacity-80" />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr,1fr] lg:items-center">
            <div className="space-y-6">
              <h2 className="font-display text-3xl text-white md:text-4xl">
                Ready to architect what&apos;s next?
              </h2>
              <p className="max-w-2xl text-slate-300">
                Share your objectives, challenges, or ideas. Murad responds
                within 48 hours with an initial perspective, potential
                engagement models, and next steps.
              </p>
              <div className="flex flex-col gap-4 text-sm text-slate-200">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-[#39f3ff]">Email</span>
                  <Link
                    href="mailto:connect@muradkhan.dev"
                    className="hover-outline rounded-full border border-slate-800/60 px-4 py-2 transition hover:text-white"
                  >
                    connect@muradkhan.dev
                  </Link>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-[#39f3ff]">LinkedIn</span>
                  <Link
                    href="https://www.linkedin.com/in/muradk"
                    className="hover-outline rounded-full border border-slate-800/60 px-4 py-2 transition hover:text-white"
                    target="_blank"
                    rel="noreferrer"
                  >
                    linkedin.com/in/muradk
                  </Link>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-[#39f3ff]">Location</span>
                  <span className="rounded-full border border-slate-800/60 px-4 py-2 text-slate-300">
                    Karachi, Pakistan • Available globally
                  </span>
                </div>
              </div>
            </div>
            <div className="glass-panel relative rounded-3xl border border-[#39f3ff]/20 p-8">
              <div className="absolute inset-0 -skew-y-3 bg-gradient-to-br from-[#39f3ff]/20 to-[#3b82f6]/20 opacity-70 blur-xl" />
              <div className="relative space-y-6">
                <h3 className="font-display text-xl text-white">
                  Weekly Advisory Slots
                </h3>
                <p className="text-sm text-slate-300">
                  Reserve a focused strategy session to evaluate current systems
                  and scope targeted outcomes. Tailored for executives seeking
                  clarity before committing to delivery.
                </p>
                <Link
                  href="https://cal.com/muradk/strategy"
                  className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#39f3ff] to-[#3b82f6] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:shadow-glow"
                  target="_blank"
                  rel="noreferrer"
                >
                  Reserve a strategy call
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <footer className="flex flex-col gap-4 border-t border-slate-800/60 py-10 text-xs uppercase tracking-[0.3em] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>Murad Khan · Building smarter systems</span>
          <span>© {new Date().getFullYear()} Karachi · Operating worldwide</span>
        </footer>
      </main>
    </div>
  );
}
