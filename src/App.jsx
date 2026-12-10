import React from "react";

const SECTION_IDS = ["about", "experience", "portfolio", "contact"];
const RESUME_HREF = "/AmanBhullarResume2026.pdf";

// Each project's slug is its deep link: https://aman-bhullar.com/#<slug>
// previewImage: optional card/overview image path (e.g. "/screenshots/global-sourcing.png").
// Leave null until a real screenshot is added to public/screenshots.
const projects = [
  {
    slug: "options-flow-analyzer",
    title: "Institutional Options Flow Analyzer",
    tag: "Python · Options Flow · Signal Engine",
    text: "Built an analysis engine that aggregates sweeps, block trades, and sentiment inputs.",
    details: "Engineered a system to track institutional options activity including sweeps, blocks, and repeat trades. Designed scoring logic based on premium concentration, call/put imbalance, and positioning signals to identify high-conviction setups.",
    liveLink: { label: "Visit Live Platform (Login Required)", href: "https://optiondrift.net" },
    files: [],
    screenshots: [
      {
        src: "/screenshots/Screenshot 2026-12-08 165010.png",
        title: "Flow Trade (Sweep Flow)",
        description: "The page users land on after logging in. It groups each day's institutional sweeps by stock and grades each one from A+ to D. Each card shows the contract, the premium, how strong the conviction looks, and a one-line read of the setup, such as whether the trade goes with or against the stock's current momentum. Filter buttons narrow the board to clean, caution or contrarian setups.\n\nMy role: Co-designed and helped set up the page."
      },
      {
        sources: [
          "/screenshots/Screenshot 2026-12-08 165200.png",
          "/screenshots/Screenshot 2026-12-08 165213.png"
        ],
        title: "Ticker Filter",
        description: "A screening tool for digging into one stock or the whole market. Users filter a day's institutional orders by ticker, minimum premium, calls or puts, order type, buyer or seller, days to expiration, and whether the trade looks like a new position. Results come back sorted by premium. A summary bar flags when one contract makes up an unusual share of the buying.\n\nMy role: Came up with the idea for the page."
      },
      {
        src: "/screenshots/Screenshot 2026-12-08 164848.png",
        title: "iPhone & iPad app",
        description: "A mobile version of the platform. The left panel lists the day's biggest net buyers and sellers of options premium. The ticker view plots dark-pool price levels on an intraday chart and tags each level as accumulation or distribution. A gamma panel shows the call wall, put wall, and flip level.\n\nMy role: Built the first beta in React Native (Expo). The founder finished it into the production app shown here.\n\nDisclaimer: Not financial advice."
      }
    ]
  },
  {
    slug: "global-sourcing-optimization",
    title: "Global Sourcing Optimization",
    tag: "Excel · Optimization · Supply Chain",
    text: "Modeled cost-optimal supplier allocation using constraints on pricing, freight, exchange rates, and capacity.",
    details: `Problem: Identify the lowest-cost supplier mix to fulfill a 10M lb contract under changing pricing conditions and supply constraints.

Approach: Developed an Excel optimization model evaluating four scenarios including pre/post pandemic pricing and international sourcing. Incorporated constraints such as mix percentages, supplier capacity, freight costs, and currency exchange rates.

Key Insight: Introducing international suppliers and optimizing mix constraints significantly reduced total cost compared to US-only sourcing strategies.

Conclusion: Demonstrated that global diversification and constraint-based optimization can materially improve margins under volatile pricing environments.`,
    previewImage: null,
    files: [
      { name: "View Assignment", href: "/files/global-sourcing-assignment.pdf" },
      { name: "View Model", href: "/files/global-sourcing-model.xlsx" },
      { name: "View Write-Up", href: "/files/global-sourcing-memorandum.docx" }
    ]
  },
  {
    slug: "retail-operations-simulation",
    title: "Retail Operations Simulation",
    tag: "Excel · Simulation · Operations",
    text: "Designed a queue simulation to evaluate staffing, throughput, and profitability across scenarios.",
    details: `Problem: Evaluate how staffing configurations impact profitability and customer wait times in a retail setting.

Approach: Built a line queue simulation model using Excel to simulate 30 days of operations, incorporating variables such as arrival rates, product mix, pricing, and costs. Tested multiple scenarios including 2 stations, 2 + 1 hybrid station, and 3 full-service stations.

Key Insight: Adding a third full-service station increased average profit from ~$11K to ~$16K while reducing wait times from ~80 minutes to ~7 minutes.

Conclusion: Recommended implementing a third full-service station to maximize throughput, minimize wait times, and drive the highest profitability.`,
    previewImage: null,
    files: [
      { name: "View Assignment", href: "/files/retail-operations-assignment.pdf" },
      { name: "View Model", href: "/files/retail-operations-model.xlsx" },
      { name: "View Write-Up", href: "/files/retail-operations-memorandum.docx" }
    ]
  }
];

const getCardImage = (project) =>
  project.previewImage || project.screenshots?.[0]?.sources?.[0] || project.screenshots?.[0]?.src || null;

const scrollToSection = (id, behavior) => {
  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
};

export default function AmanLandingPage() {
  const stats = [
    { label: "Years researching markets", value: "6+" },
    { label: "Equities & ETFs analyzed", value: "30+" },
    { label: "Signals ranked weekly", value: "50–100+" },
    { label: "False signals reduced", value: "~25%" },
  ];

  const focusAreas = [
    {
      title: "Equity Research",
      text: "Fundamental, technical, and multi-timeframe analysis focused on valuation gaps, trend quality, and investable opportunities."
    },
    {
      title: "Quantitative Systems",
      text: "Rule-based models and ranking frameworks designed to turn noisy market inputs into more disciplined decisions."
    },
    {
      title: "Options & Positioning",
      text: "Institutional sweep, block, and sentiment analysis to interpret conviction, positioning, and short-term trade intent."
    },
    {
      title: "AI-Enhanced Research",
      text: "Using Python and AI-assisted workflows to speed up analysis, translate strategy logic, and build practical financial tools."
    },
  ];

  const [activeSlug, setActiveSlug] = React.useState(null);
  const [activeProjectTab, setActiveProjectTab] = React.useState("Overview");
  const activeProject = projects.find((project) => project.slug === activeSlug) || null;
  const activeSlugRef = React.useRef(null);

  // Keep the open modal in step with the URL hash: direct links, refreshes,
  // new tabs, and back/forward all go through here.
  React.useEffect(() => {
    const syncWithHash = (isInitialLoad) => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const behavior = isInitialLoad ? "instant" : "smooth";
      const project = projects.find((item) => item.slug === hash);

      if (project) {
        if (activeSlugRef.current !== project.slug) setActiveProjectTab("Overview");
        activeSlugRef.current = project.slug;
        setActiveSlug(project.slug);
        scrollToSection("portfolio", behavior);
        return;
      }

      const wasModalOpen = activeSlugRef.current !== null;
      activeSlugRef.current = null;
      setActiveSlug(null);
      // Closing a modal (e.g. with Back) should leave the visitor where they were.
      if (!wasModalOpen && SECTION_IDS.includes(hash)) scrollToSection(hash, behavior);
    };

    syncWithHash(true);
    const onNavigate = () => syncWithHash(false);
    window.addEventListener("hashchange", onNavigate);
    window.addEventListener("popstate", onNavigate);
    return () => {
      window.removeEventListener("hashchange", onNavigate);
      window.removeEventListener("popstate", onNavigate);
    };
  }, []);

  const openProject = (slug) => {
    if (window.location.hash !== `#${slug}`) {
      window.history.pushState({ projectModal: true }, "", `#${slug}`);
    }
    activeSlugRef.current = slug;
    setActiveSlug(slug);
    setActiveProjectTab("Overview");
  };

  // For links to a project (cards, "View Project"): open the modal in place,
  // but let modified clicks (new tab/window) follow the real #slug link.
  const handleProjectLinkClick = (event, slug) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    openProject(slug);
  };

  const closeProject = React.useCallback(() => {
    // Opened from a card on this page: step back so Back/Forward stay intuitive.
    if (window.history.state?.projectModal) {
      window.history.back();
      return;
    }
    // Arrived via a direct link: swap the URL to the portfolio section without leaving the site.
    window.history.replaceState(null, "", "#portfolio");
    activeSlugRef.current = null;
    setActiveSlug(null);
  }, []);

  // While a modal is open: Escape closes it and the page behind it stops scrolling.
  React.useEffect(() => {
    if (!activeSlug) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeProject();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeSlug, closeProject]);

  const experience = [
    {
      role: "Product & App Development Contributor — Option Drift",
      period: "2025 – Present",
      projectSlug: "options-flow-analyzer",
      bullets: [
        "Co-designed Flow Trade, an institutional options analytics dashboard that grades options sweeps from A+ to D and pairs them with trade plans based on gamma exposure, dark-pool activity, and volatility levels.",
        "Conceptualized Ticker Filter, a screening tool for institutional sweeps, blocks, and splits based on ticker, premium, order type, and aggressor side, now one of the platform’s four primary features.",
        "Developed the initial iOS and iPadOS application prototype using React Native (Expo), establishing the foundation for the production application.",
        "Collaborated with the founder to translate real-time options market data into a commercial subscription-based analytics platform for active traders."
      ]
    },
    {
      role: "Investment Analyst — Independent Research",
      period: "2019 – Present",
      bullets: [
        "Designed and maintained multi-factor investment models evaluating 30+ equities and ETFs across 3–5 timeframes to improve signal consistency and decision discipline.",
        "Built a proprietary scoring framework ranking 50–100+ trade signals per week to improve risk-reward selectivity and reduce low-conviction trades.",
        "Developed and validated systematic trading strategies across multiple market regimes, reducing false signals by approximately 25% through rule refinement and quantitative filtering.",
        "Converted a 1,000+ line ThinkScript trading system into Pine Script using AI-assisted translation, reducing manual analysis time by approximately 35%."
      ]
    },
    {
      role: "Sales Associate — BevMo",
      period: "December 2022 – January 2025",
      bullets: [
        "Delivered tailored product recommendations to 30–50 customers per shift, supporting customer satisfaction and repeat purchases.",
        "Collaborated with vendors on promotional campaigns to improve product sell-through.",
        "Conducted inventory audits across hundreds of SKUs to support inventory accuracy and reduce shrink."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <section id="about" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.25),transparent_30%),radial-gradient(circle_at_left,rgba(16,185,129,0.18),transparent_28%),linear-gradient(to_bottom,rgba(255,255,255,0.02),rgba(255,255,255,0))]" />
        <div className="relative mx-auto max-w-7xl px-6 py-8 md:px-10">
          <header className="flex items-center py-4">
            <nav className="flex gap-6 text-sm text-white/70">
              <a href="#about" className="transition hover:text-white">About</a>
              <a href="#experience" className="transition hover:text-white">Experience</a>
              <a href="#portfolio" className="transition hover:text-white">Portfolio</a>
              <a href="#contact" className="transition hover:text-white">Let’s Connect</a>
            </nav>
          </header>

          <div className="flex flex-col items-center justify-center gap-8 pb-10 pt-20 text-center md:pb-16 md:pt-28">
            <picture>
              <source srcSet="/aman-headshot-2026.webp" type="image/webp" />
              <img
                src="/aman-headshot-2026.jpg"
                alt="Portrait of Aman Bhullar in a gray suit and burgundy tie, smiling outdoors"
                width="480"
                height="480"
                decoding="async"
                fetchPriority="high"
                className="h-[150px] w-[150px] rounded-full border border-emerald-200/25 object-cover object-center shadow-[0_0_0_4px_rgba(255,255,255,0.03),0_12px_40px_-12px_rgba(16,185,129,0.22)] md:h-48 md:w-48"
              />
            </picture>

            <div className="max-w-2xl">
              <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
                Hi, I’m Aman.
              </h1>
              <p className="mt-4 text-lg text-white/70">
                Investment Research · Quantitative Finance · Financial Technology
              </p>
              <p className="mt-6 text-base leading-8 text-white/70">
                I’m an Economics graduate focused on investment research, quantitative finance, and systematic trading. I combine financial analysis, Python, and quantitative modeling to build tools that turn complex market data into actionable insights.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#portfolio"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-medium text-neutral-950 transition hover:bg-white/85 sm:w-auto"
                >
                  View Portfolio <span aria-hidden="true">→</span>
                </a>
                <a
                  href={RESUME_HREF}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-white/15 px-6 py-3 text-sm font-medium text-white/80 transition hover:bg-white/5 hover:text-white sm:w-auto"
                >
                  View Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid gap-8 md:grid-cols-[0.75fr_1.25fr]">
          <div>
            <div className="text-sm uppercase tracking-[0.28em] text-white/40">Experience</div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">Background</h2>
          </div>
          <div className="space-y-5">
            {experience.map((item) => (
              <div key={item.role} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                  <h3 className="text-xl font-medium">{item.role}</h3>
                  <div className="shrink-0 text-sm text-white/45 md:pt-1">{item.period}</div>
                </div>
                <ul className="mt-5 space-y-3 text-sm leading-7 text-white/65">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                {item.projectSlug && (
                  <a
                    href={`#${item.projectSlug}`}
                    onClick={(event) => handleProjectLinkClick(event, item.projectSlug)}
                    className="group mt-6 inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-emerald-200"
                  >
                    View Project
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-12">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="text-sm uppercase tracking-[0.28em] text-white/40">Portfolio</div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">Selected work across markets, models, and AI-enabled finance.</h2>
          </div>
          
        </div>

        <div className="grid items-stretch gap-5 md:grid-cols-3">
          {projects.map((project) => {
            const cardImage = getCardImage(project);
            return (
              <a
                key={project.slug}
                href={`#${project.slug}`}
                onClick={(event) => handleProjectLinkClick(event, project.slug)}
                aria-label={`View project: ${project.title}`}
                className="group flex h-full flex-col rounded-[28px] border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 transition hover:-translate-y-1 hover:border-emerald-300/30 hover:shadow-[0_12px_40px_-12px_rgba(16,185,129,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/50"
              >
                <div className="text-xs uppercase tracking-[0.22em] text-emerald-200/80">{project.tag}</div>
                <h3 className="mt-4 text-xl font-medium leading-8">{project.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-white/65">{project.text}</p>
                <div className="mt-5 h-44 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                  {cardImage ? (
                    <img
                      src={cardImage}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center">
                      <div className="text-xs uppercase tracking-[0.22em] text-white/35">Includes</div>
                      <div className="flex flex-wrap justify-center gap-2">
                        {project.files.map((file) => (
                          <span
                            key={file.href}
                            className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/55"
                          >
                            {file.name.replace(/^View\s+/i, "")}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 pt-6 text-sm text-white/55 transition group-hover:text-emerald-200">
                  View project
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </a>
            );
          })}
        </div>

        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6" onClick={closeProject}>
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="max-h-[94vh] w-[96vw] max-w-6xl overflow-y-auto rounded-2xl border border-white/10 bg-neutral-900 p-5 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 id="project-modal-title" className="text-2xl font-semibold sm:text-3xl">{activeProject.title}</h3>
                <button
                  className="shrink-0 rounded-lg border border-white/20 px-3 py-1.5 text-sm text-white/70 transition hover:bg-white/10"
                  onClick={closeProject}
                  aria-label="Close project details"
                >
                  Close
                </button>
              </div>

              {activeProject.liveLink && (
                <a
                  href={activeProject.liveLink.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl border border-emerald-300/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200 transition hover:bg-emerald-400/15"
                >
                  {activeProject.liveLink.label}
                  <span aria-hidden="true">↗</span>
                </a>
              )}

              {activeProject.files.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2 border-b border-white/10 pb-4">
                  {["Overview", "Excel Model", "Write-Up"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveProjectTab(tab)}
                      className={`rounded-lg px-4 py-2 text-sm transition ${
                        activeProjectTab === tab
                          ? "bg-emerald-400/15 text-emerald-200 border border-emerald-300/20"
                          : "border border-white/10 text-white/65 hover:bg-white/5"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              )}

              {activeProject.files.length === 0 || activeProjectTab === "Overview" ? (
                <>
                  {activeProject.previewImage && (
                    <img
                      src={activeProject.previewImage}
                      alt={`${activeProject.title} preview`}
                      className="mt-6 max-h-[60vh] w-full rounded-xl border border-white/10 bg-black/30 object-contain"
                    />
                  )}
                  <p className="mt-5 whitespace-pre-line leading-7 text-white/70">{activeProject.details}</p>
                </>
              ) : activeProjectTab === "Excel Model" ? (
                <div className="mt-6">
                  {activeProject.files
                    .filter((file) => file.name.toLowerCase() === "view model")
                    .map((file) => (
                      <a
                        key={file.href}
                        href={file.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex rounded-xl border border-white/10 px-5 py-3 text-sm text-white/75 transition hover:bg-white/5"
                      >
                        Open Excel Model
                      </a>
                    ))}
                </div>
              ) : (
                <div className="mt-6">
                  {activeProject.files
                    .filter((file) => file.name.toLowerCase() === "view write-up")
                    .map((file) => (
                      <a
                        key={file.href}
                        href={file.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex rounded-xl border border-white/10 px-5 py-3 text-sm text-white/75 transition hover:bg-white/5"
                      >
                        Open Write-Up
                      </a>
                    ))}
                </div>
              )}

              {activeProject.screenshots?.length > 0 && (
                <div className="mt-8 space-y-10">
                  {activeProject.screenshots.map((screenshot) => (
                    <figure key={screenshot.sources?.join("|") || screenshot.src}>
                      {screenshot.sources ? (
                        <div className="grid gap-4 md:grid-cols-2">
                          {screenshot.sources.map((source) => (
                            <img
                              key={source}
                              src={source}
                              alt={`${screenshot.title} screenshot`}
                              className="max-h-[72vh] w-full rounded-xl border border-white/10 bg-black/30 object-contain"
                            />
                          ))}
                        </div>
                      ) : (
                        <img
                          src={screenshot.src}
                          alt={screenshot.title}
                          className="max-h-[72vh] w-full rounded-xl border border-white/10 bg-black/30 object-contain"
                        />
                      )}
                      <p className="mt-3 text-center text-sm italic text-white/50">
                        Historical market data as of December 8, 2026. Displayed for demonstration purposes only.
                      </p>
                      <figcaption className="mt-5">
                        <h4 className="text-xl font-medium">{screenshot.title}</h4>
                        <p className="mt-3 whitespace-pre-line text-base leading-8 text-white/65">
                          {screenshot.description}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="text-sm uppercase tracking-[0.28em] text-white/40">Let’s Connect</div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">Open to meaningful collaborations or good conversations—let’s connect.</h2>
          </div>
          
        </div>

        <div className="flex flex-col gap-4 text-sm text-white/70">
          <a className="rounded-2xl border border-white/10 px-5 py-3 transition hover:bg-white/5 w-fit" href="mailto:abhullar97@gmail.com">abhullar97@gmail.com</a>
          <a className="rounded-2xl border border-white/10 px-5 py-3 transition hover:bg-white/5 w-fit" href="https://www.linkedin.com/in/aman-bhullar-50100b164" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="rounded-2xl border border-white/10 px-5 py-3 transition hover:bg-white/5 w-fit" href={RESUME_HREF} target="_blank" rel="noreferrer">View Resume</a>
        </div>
      </section>
    </div>
  );
}
