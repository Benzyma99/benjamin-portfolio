const projects = [
  {
    number: "01",
    title: "LLM-Powered Support Triage API",
    status: "Completed",
    description:
      "A Python and FastAPI service that uses a language model to classify customer-support messages by category and urgency. It validates structured model responses, attempts to repair invalid output, and records LLM call logs.",
    technologies: ["Python", "FastAPI", "LLM API", "Pydantic", "REST API"],
    github: "https://github.com/Benzyma99/flyrank-week7-llm-triage-api",
  },
  {
    number: "02",
    title: "AI Workflow System",
    status: "Completed",
    description:
      "A visual workflow builder where AI decision nodes evaluate prompts and return YES or NO to determine the next path. The system uses React Flow to visualise workflows and Inngest to manage execution, with workflow import and export features.",
    technologies: ["Next.js", "TypeScript", "React Flow", "Inngest", "OpenAI SDK"],
    github: "https://github.com/Benzyma99/ai-workflow-system",
  },
  {
    number: "03",
    title: "Machine Learning: Classification & Price Prediction",
    status: "Completed",
    description:
      "A collection of supervised machine learning projects covering Iris flower classification and California housing price prediction. Includes data preprocessing, model training, comparison and evaluation using classification and regression metrics.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Jupyter"],
    github: "https://github.com/Benzyma99/atheon-ml-internship",
  },
  {
    number: "04",
    title: "Usage Metering & Billing Engine",
    status: "In development",
    description:
      "A FastAPI service that records tenant API and AI-token usage, enforces subscription quotas, prevents duplicate usage records and calculates usage costs. The metering foundation is implemented; the full billing system remains in development.",
    technologies: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Alembic", "pytest"],
    github: "https://github.com/Benzyma99/flyrank-capstone-metering-billing",
  },
  {
    number: "05",
    title: "Authentication REST API",
    status: "Completed",
    description:
      "An authentication API built with Next.js and Supabase Auth. It supports user registration, login, logout, JWT-based access control, protected routes and interactive Swagger documentation.",
    technologies: ["Next.js", "TypeScript", "Supabase", "JWT", "Swagger"],
    github: "https://github.com/Benzyma99/BE-A3-Auth-Login",
  },
  {
    number: "07",
    title: "Abuja Idealist – Organisation Website & Volunteer Platform",
    status: "Completed",
    description:
      "A digital platform for Abuja Idealist featuring organisation information, programmes, projects, events, news and an online volunteer application system, with an admin area for reviewing applications and managing their status.",
    technologies: ["React", "JavaScript", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "JWT"],
    github: "https://github.com/Benzyma99/abujaidealist",
    website: "https://abujaidealist.vercel.app/",
  },
  {
    number: "06",
    title: "PDF Report Generator",
    status: "Completed",
    description:
      "A Node.js and Express application that retrieves bookstore data from SQLite, builds an HTML report, generates a PDF using Playwright, and provides report retrieval and download endpoints.",
    technologies: ["Node.js", "Express", "SQLite", "Playwright", "PDF Generation"],
    github: "https://github.com/Benzyma99/pdf-report-generator",
  },
];

const skills = [
  "Python",
  "FastAPI",
  "REST APIs",
  "Pydantic",
  "LLM API Integration",
  "Scikit-learn",
  "FastAI",
  "PostgreSQL",
  "SQLite",
  "Supabase",
  "Git",
  "GitHub",
  "Docker",
  "TypeScript",
  "Next.js",
  "Uvicorn",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Navigation */}
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="#" className="text-lg font-semibold tracking-tight">
          Benjamin<span className="text-zinc-500">.</span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          <a href="#about" className="transition hover:text-white">
            About
          </a>
          <a href="#experience" className="transition hover:text-white">
            Experience
          </a>
          <a href="#projects" className="transition hover:text-white">
            Projects
          </a>
          <a href="#skills" className="transition hover:text-white">
            Skills
          </a>
          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </div>

        <a
          href="https://github.com/Benzyma99"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-zinc-700 px-4 py-2 text-sm transition hover:border-zinc-400"
        >
          GitHub ↗
        </a>
      </nav>

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />

          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        </div>

        <div className="mx-auto flex min-h-[82vh] max-w-6xl items-center px-6 py-24">
          <div className="max-w-4xl">
            {/* Status */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-4 py-2 text-sm text-zinc-400 backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Open to opportunities
            </div>

            {/* Name */}
            <h1 className="text-5xl font-bold tracking-[-0.04em] sm:text-7xl lg:text-8xl">
              Benjamin
              <br />
              <span className="bg-gradient-to-r from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent">
                Emmanuel.
              </span>
            </h1>

            {/* Headline */}
            <h2 className="mt-8 max-w-3xl text-2xl font-semibold leading-tight text-zinc-200 sm:text-3xl">
              Backend Developer | AI & Machine Learning Engineer.
            </h2>

            {/* Introduction */}
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
              I build backend applications and explore AI and machine learning to create practical software solutions. My work includes API development, database integration and connecting applications to AI services.
            </p>

            {/* Hero Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:-translate-y-1 hover:bg-zinc-200"
              >
                View my work
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="https://github.com/Benzyma99"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-zinc-700 px-7 py-3.5 text-sm font-semibold text-zinc-200 transition hover:-translate-y-1 hover:border-zinc-500 hover:bg-zinc-900"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/benjamin-emmanuel-48603a25a"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-zinc-700 px-7 py-3.5 text-sm font-semibold text-zinc-200 transition hover:-translate-y-1 hover:border-zinc-500 hover:bg-zinc-900"
              >
                LinkedIn ↗
              </a>

              <a
                href="/Benjamin-Emmanuel-Back-end-AI-Engineer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-zinc-700 px-7 py-3.5 text-sm font-semibold text-zinc-200 transition hover:-translate-y-1 hover:border-zinc-500 hover:bg-zinc-900"
              >
                View CV ↗
              </a>

              <a
                href="https://calendly.com/benemmy2020/new-meeting-1"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-zinc-700 px-7 py-3.5 text-sm font-semibold text-zinc-200 transition hover:-translate-y-1 hover:border-zinc-500 hover:bg-zinc-900"
              >
                Let&apos;s Connect ↗
              </a>
            </div>

            {/* Technologies */}
            <div className="mt-16">
              <p className="mb-4 text-xs uppercase tracking-[0.25em] text-zinc-600">
                Currently working with
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  "Python",
                  "FastAPI",
                  "PostgreSQL",
                  "LLM API Integration",
                  "Scikit-learn",
                  "TypeScript",
                ].map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-2 text-sm text-zinc-400 transition hover:border-zinc-600 hover:text-zinc-200"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.25em] text-zinc-600">
            About me
          </p>

          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Building practical software with backend engineering and AI.
            </h2>

            <p className="leading-8 text-zinc-400">
              I am a Backend Developer and AI & Machine Learning Engineer focused on developing practical software solutions and intelligent applications.

              My technical interests include backend development, API design, database management, artificial intelligence and machine learning.

              I work with Python, FastAPI, PostgreSQL and modern development tools. Through hands-on projects, internships and continuous learning, I am strengthening my ability to build reliable backend systems and integrate AI capabilities into real-world applications.

              I am passionate about technology, continuous improvement and building solutions that make a meaningful difference.
            </p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="border-t border-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.25em] text-zinc-600">
            Professional experience
          </p>

          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Experience
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm text-emerald-400">Current</span>
                <span className="text-sm text-zinc-500">Internship</span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold">
                Machine Learning & Data Science Intern
              </h3>
              <p className="mt-2 text-zinc-400">Datheon</p>
              <p className="mt-5 leading-7 text-zinc-400">
                Working on practical machine learning tasks using Python, including data preparation, model training and evaluation. The work includes classification and regression projects, interpreting model performance and documenting project results.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Python", "Pandas", "Scikit-learn", "Jupyter", "Machine Learning"].map((technology) => (
                  <span key={technology} className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-400">
                    {technology}
                  </span>
                ))}
              </div>
            </article>

            <article className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm text-zinc-400">Completed — September 2026</span>
                <span className="text-sm text-zinc-500">Internship</span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold">
                Back-end AI Engineering Intern
              </h3>
              <p className="mt-2 text-zinc-400">FlyRank AI</p>
              <p className="mt-5 leading-7 text-zinc-400">
                Gained hands-on experience building backend services with Python and FastAPI. Worked on REST API development, authentication, database integration and AI-related workflows, including connecting applications to language model services.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Python", "FastAPI", "REST APIs", "Databases", "LLM Integration"].map((technology) => (
                  <span key={technology} className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-400">
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-t border-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.25em] text-zinc-600">
            Selected work
          </p>

          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Projects
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.number}
                className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8 transition duration-300 hover:-translate-y-1 hover:border-zinc-600"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-zinc-600">
                      {project.number}
                    </span>
                    <span className={`rounded-full border px-3 py-1 text-xs ${
                      project.status === "Completed"
                        ? "border-emerald-900/70 text-emerald-400"
                        : "border-amber-900/70 text-amber-400"
                    }`}>
                      {project.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    {"website" in project && project.website && (
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-zinc-400 transition hover:text-white"
                      >
                        Live website ↗
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-zinc-400 transition hover:text-white"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </div>

                <h3 className="mt-12 text-2xl font-semibold">
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-400"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="border-t border-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.25em] text-zinc-600">
            Technologies
          </p>

          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Tools and technologies I work with
          </h2>

          <div className="mt-10 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-xl border border-zinc-800 px-5 py-3 text-zinc-300 transition hover:border-zinc-600"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.25em] text-zinc-600">
            Contact
          </p>

          <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Let&apos;s build something useful.
          </h2>

          <p className="mt-6 max-w-xl leading-7 text-zinc-400">
            I am interested in backend development, AI and machine learning opportunities where I can contribute, keep learning and build useful software.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="mailto:benemmy2020@gmail.com"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-zinc-200"
            >
              Email me →
            </a>

            <a
              href="https://calendly.com/benemmy2020/new-meeting-1"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-medium transition hover:border-zinc-500"
            >
              Let&apos;s Connect ↗
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 px-6 py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between text-sm text-zinc-600">
          <span>© 2026 Benjamin Emmanuel</span>
          <span>Built with Next.js</span>
        </div>
      </footer>
    </main>
  );
}