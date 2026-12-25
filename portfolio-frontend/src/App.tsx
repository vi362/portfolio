
import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
} from 'react';

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Boxes,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleHelp,
  Cloud,
  Code2,
  Coffee,
  Copy,
  Database,
  Download,
  Eye,
  FileText,
  GitBranch,
  Github,
  GraduationCap,
  Layers3,
  Leaf,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Moon,
  Network,
  Phone,
  Search,
  Send,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Terminal,
  TestTube,
  UserRound,
  Workflow,
  X,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';

import {
  achievements,
  certifications,
  education,
  experience,
  navigation,
  personal,
  projectFilters,
  projects,
  resume,
  skillGroups,
  softSkills,
} from './data';

import {
  button,
  Disclosure,
  External,
  Filters,
  iconButton,
  mono,
  panel,
  primary,
  Section,
  Tags,
  wrap,
} from './ui';

import GitHubActivity from './GitHubActivity';

const Engineering = lazy(() => import('./Engineering'));

/* =========================================================
   CORE TECHNOLOGY STACK
   ========================================================= */

const core = [
  {
    name: 'Java',
    icon: Coffee,
    color: 'text-[#e7926e]',
  },
  {
    name: 'Spring Boot',
    icon: Leaf,
    color: 'text-[#72c682]',
  },
  {
    name: 'REST APIs',
    icon: Network,
    color: 'text-accent',
  },
  {
    name: 'MySQL',
    icon: Database,
    color: 'text-[#28a1cb]',
  },
  {
    name: 'Redis',
    icon: Layers3,
    color: 'text-[#ee827e]',
  },
  {
    name: 'Docker',
    icon: Boxes,
    color: 'text-[#489ce9]',
  },
];

/* =========================================================
   SKILL ICON MAPPING
   ========================================================= */

const stackIcons: Record<string, React.ComponentType<LucideProps>> = {
  ...Object.fromEntries(
    core.map(item => [item.name, item.icon])
  ),

  // Programming languages
  Java: Coffee,
  Python: Code2,
  SQL: Database,

  // Programming fundamentals
  'Object-Oriented Programming': Code2,
  'Data Structures & Algorithms': Workflow,
  'Java Collections Framework': Layers3,
  'Collections Framework': Layers3,
  'Exception Handling': ShieldCheck,
  'Multithreading & Concurrency': Workflow,
  'Java 8+ Features': Coffee,
  'JVM Architecture': Server,
  'Operating Systems': Terminal,
  'Computer Networks': Network,
  'Database Management Systems': Database,
  'SOLID Principles': Boxes,
  'Design Patterns': Layers3,

  // Java and Spring
  'Core Java': Coffee,
  'Spring Core': Leaf,
  'Spring Boot': Leaf,
  'Spring Annotations': Code2,
  'Spring Bean Lifecycle': Workflow,
  'Dependency Injection': Boxes,
  'Spring AOP': Layers3,
  'Spring Boot Auto Configuration': SlidersHorizontal,
  'Spring MVC': Network,
  'Spring Validation': ShieldCheck,
  'Spring Data JPA': Database,
  'Spring Security': ShieldCheck,
  'Spring Cloud': Cloud,

  // Backend development
  'REST APIs': Network,
  'RESTful Web Services': Network,
  JDBC: Database,
  JPA: Database,
  Hibernate: Database,
  JPQL: Code2,
  'Criteria API': Database,
  Microservices: Boxes,
  'Microservices Architecture': Boxes,
  'Monolithic Architecture': Server,
  'API Versioning': Workflow,
  'Request Validation': ShieldCheck,

  // Spring AI and generative AI
  'Spring AI': BrainCircuit,
  'Generative AI': Sparkles,
  'Large Language Models (LLMs)': BrainCircuit,
  'OpenAI API': BotIcon,
  'ChatClient API': MessageSquare,
  'Prompt Engineering': MessageSquare,
  'Retrieval-Augmented Generation (RAG)': Search,
  'LLM Integration': BrainCircuit,
  'Embeddings': Layers3,
  'Vector Databases': Database,
  'Semantic Search': Search,
  'AI Function Calling': Workflow,
  'Structured AI Output': Code2,
  

  // Machine learning
  'Machine Learning': BrainCircuit,
  'Supervised Learning': Activity,
  'Unsupervised Learning': Workflow,
  'Regression': Activity,
  'Classification': SlidersHorizontal,
  'Clustering': Network,
  'Feature Engineering': Layers3,
  'Model Evaluation': Activity,
  'Hyperparameter Tuning': SlidersHorizontal,
  'Predictive Modeling': BrainCircuit,
  'Scikit-learn': BrainCircuit,
  NumPy: Code2,
  Pandas: Database,

  // Deep learning and computer vision
  'Deep Learning': BrainCircuit,
  'Artificial Neural Networks (ANN)': Network,
  'Convolutional Neural Networks (CNN)': BrainCircuit,
  'Computer Vision': Eye,
  'Natural Language Processing (NLP)': MessageSquare,
  'Transfer Learning': BrainCircuit,
  TensorFlow: BrainCircuit,
  PyTorch: BrainCircuit,
  OpenCV: Eye,
  'Model Training & Evaluation': Activity,
  Matplotlib: Activity,

  // Persistence and databases
  MySQL: Database,
  PostgreSQL: Database,
  MongoDB: Database,
  Redis: Layers3,
  'Database Normalization': Database,
  'Database Indexing': Layers3,
  'Query Optimization': Activity,
  'ACID Properties': ShieldCheck,
  'Database Transactions': Database,
  'Connection Pooling': Workflow,

  // API development
  'REST API Design': Network,
  'Swagger / OpenAPI': BookOpen,
  Postman: Send,
  JSON: Code2,
  'HTTP & HTTPS': Network,
  'API Documentation': BookOpen,
  'API Integration': Workflow,

  // Security
  'JWT Authentication': ShieldCheck,
  'OAuth 2.0': ShieldCheck,
  'Role-Based Access Control (RBAC)': ShieldCheck,
  'Password Hashing': ShieldCheck,
  'API Security': ShieldCheck,
  'OWASP Top 10': ShieldCheck,
  'Secure Coding Practices': ShieldCheck,

  // Messaging
  'Apache Kafka': Workflow,
  RabbitMQ: MessageSquare,
  'Event-Driven Architecture': Workflow,
  'Asynchronous Processing': Workflow,

  // Testing
  'JUnit 5': TestTube,
  Mockito: TestTube,
  'Unit Testing': Check,
  'Integration Testing': TestTube,
  'Test-Driven Development': Check,
  Testcontainers: Boxes,

  // Architecture and system design
  'System Design': Network,
  'Low-Level Design (LLD)': Layers3,
  'High-Level Design (HLD)': Boxes,
  'Layered Architecture': Layers3,
  'Clean Architecture': Layers3,
  'Distributed Systems': Network,
  'Scalability & Reliability': Activity,

  // Cloud and DevOps
  AWS: Cloud,
  'AWS EC2': Server,
  'AWS S3': Database,
  Docker: Boxes,
  'Docker Compose': Boxes,
  Kubernetes: Boxes,
  Jenkins: Workflow,
  'GitHub Actions': Github,
  'CI/CD': Workflow,
  Linux: Terminal,
  Nginx: Server,
  Containerization: Boxes,

  // Tools
  Git: GitBranch,
  GitHub: Github,
  Eclipse: Code2,
  'IntelliJ IDEA': Code2,
  Maven: Boxes,
  'Git Bash': Terminal,
  'Linux CLI': Terminal,
  pgAdmin: Database,
  'Redis CLI': Terminal,
  SonarQube: ShieldCheck,
  JMeter: Activity,
};

/* =========================================================
   BOT ICON
   ========================================================= */

function BotIcon(props: LucideProps) {
  return <BrainCircuit {...props} />;
}

/* =========================================================
   SOCIAL LINKS
   ========================================================= */

function Socials() {
  const socialLinks: {
    label: string;
    href: string;
    Icon: LucideIcon;
  }[] = [
    {
      label: 'GitHub',
      href: personal.github,
      Icon: Github,
    },
    {
      label: 'LinkedIn',
      href: personal.linkedin,
      Icon: Linkedin,
    },
  ];

  return (
    <div className="flex items-center gap-2">
      {socialLinks.map(({ label, href, Icon }) => (
        <a
          key={label}
          aria-label={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={iconButton}
        >
          <Icon size={17} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

/* =========================================================
   LOGO
   ========================================================= */

function Logo() {
  return (
    <a
      href="#home"
      aria-label={`${personal.name}, home`}
      className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-md font-display text-[21px] font-bold tracking-tight"
    >
      <span className="grid size-9 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
        <Terminal size={19} aria-hidden="true" />
      </span>

      Vinay
      <span className="-ml-1.5 text-muted">
        Kumar<span className="text-accent">.</span>
      </span>
    </a>
  );
}

/* =========================================================
   HEADER
   ========================================================= */

function Header() {
  const [theme, setTheme] = useState(
    document.documentElement.dataset.theme ?? 'dark'
  );

  const [active, setActive] = useState('home');

  const menu = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const destination = useRef<string | null>(null);

  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const update = () => {
      const next = [...navigation].reverse().find(
        label =>
          (
            document
              .getElementById(label.toLowerCase())
              ?.getBoundingClientRect().top ?? Infinity
          ) <= 155
      );

      setActive(next?.toLowerCase() ?? 'home');
    };

    update();

    window.addEventListener('scroll', update, {
      passive: true,
    });

    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const original = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const wide = matchMedia('(min-width: 1200px)');

    const close = () => {
      if (wide.matches) menu.current?.close();
    };

    wide.addEventListener('change', close);

    return () => {
      document.body.style.overflow = original;
      wide.removeEventListener('change', close);
    };
  }, [open]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';

    document.documentElement.dataset.theme = next;

    setTheme(next);

    try {
      localStorage.setItem('vinay-theme', next);
    } catch {
      // Theme still works in memory.
    }
  }

  function links(mobile = false) {
    return navigation.map((text, index) => {
      const id = text.toLowerCase();

      return (
        <a
          key={text}
          href={`#${id}`}
          aria-current={
            active === id ? 'location' : undefined
          }
          onClick={() => {
            setActive(id);

            if (mobile) {
              destination.current = id;
              menu.current?.close();
            }
          }}
          style={
            mobile
              ? { animationDelay: `${index * 16}ms` }
              : undefined
          }
          className={`relative flex min-h-11 items-center rounded-md px-2 text-sm font-medium transition hover:text-accent ${
            mobile ? 'animate-arrive px-3' : ''
          } ${
            active === id
              ? 'bg-accent/10 text-accent'
              : 'text-muted'
          }`}
        >
          {text}
        </a>
      );
    });
  }

  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-page/95 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-md focus:bg-panel focus:p-3"
      >
        Skip to content
      </a>

      <div
        className={`${wrap} flex min-h-[73px] items-center justify-between gap-3 min-[1200px]:max-w-[1424px] min-[1200px]:px-6 min-[1410px]:px-12`}
      >
        <Logo />

        <nav
          aria-label="Main navigation"
          className="hidden min-[1200px]:flex"
        >
          {links()}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden min-[1350px]:block">
            <Socials />
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className={iconButton}
            aria-label={`Switch to ${
              theme === 'dark' ? 'light' : 'dark'
            } theme`}
          >
            {theme === 'dark' ? (
              <Sun size={17} />
            ) : (
              <Moon size={17} />
            )}
          </button>

          <a
            href="#resume"
            className={`${button} border-accent/35 bg-accent/10 text-accent max-sm:hidden!`}
          >
            <FileText size={15} />
            Resume
          </a>

          <button
            ref={trigger}
            type="button"
            className={`${iconButton} min-[1200px]:hidden`}
            aria-label="Open navigation"
            aria-controls="mobile-nav"
            aria-expanded={open}
            onClick={() => {
              menu.current?.showModal();
              setOpen(true);
            }}
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        className="absolute -bottom-px left-0 h-[2px] w-full origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />

      <dialog
        id="mobile-nav"
        ref={menu}
        aria-label="Site navigation"
        onClose={() => {
          setOpen(false);

          const id = destination.current;

          destination.current = null;

          if (id) {
            document
              .getElementById(id)
              ?.querySelector<HTMLElement>('h1,h2')
              ?.focus({ preventScroll: true });
          } else {
            trigger.current?.focus();
          }
        }}
        onClick={event => {
          if (event.target === event.currentTarget) {
            menu.current?.close();
          }
        }}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(100%,360px)] max-w-none border-l border-line bg-page p-0 text-ink backdrop:bg-black/60"
      >
        <div className="min-h-full p-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-display text-xl font-bold">
              Navigate
            </span>

            <button
              type="button"
              className={iconButton}
              aria-label="Close navigation"
              onClick={() => menu.current?.close()}
            >
              <X size={20} />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="grid"
          >
            {links(true)}
          </nav>

          <div className="mt-5 flex flex-wrap gap-3">
            <Socials />

            <a
              href="#resume"
              onClick={() => {
                destination.current = 'resume';
                menu.current?.close();
              }}
              className={button}
            >
              <FileText size={15} />
              Resume
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}

/* =========================================================
   PORTRAIT
   ========================================================= */

function Portrait() {
  const target = useRef<HTMLElement>(null);

  const inView = useInView(target);
  const reduced = useReducedMotion();

  const [broken, setBroken] = useState(false);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const spring = {
    stiffness: 118,
    damping: 19,
    mass: 0.7,
  };

  const rotateX = useSpring(rx, spring);
  const rotateY = useSpring(ry, spring);
  const x = useSpring(px, spring);
  const y = useSpring(py, spring);

  function tilt(event: MouseEvent<HTMLElement>) {
    if (
      reduced ||
      !matchMedia('(hover:hover) and (pointer:fine)').matches
    ) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const dx =
      (event.clientX - rect.left) / rect.width - 0.5;

    const dy =
      (event.clientY - rect.top) / rect.height - 0.5;

    const strength = matchMedia('(min-width:1024px)').matches
      ? 1
      : 0.55;

    rx.set(-dy * 9 * strength);
    ry.set(dx * 11 * strength);
    px.set(dx * 9 * strength);
    py.set(dy * 7 * strength);
  }

  return (
    <figure
      ref={target}
      onMouseMove={tilt}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
        px.set(0);
        py.set(0);
      }}
      className="relative mx-auto w-full max-w-[444px] [perspective:950px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[27px] border border-accent/15 sm:-inset-4"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 -left-3 h-9 w-9 rounded-tl-[27px] border-t border-l border-accent/80 sm:-top-4 sm:-left-4"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -bottom-3 h-9 w-9 rounded-br-[27px] border-r border-b border-accent/80 sm:-right-4 sm:-bottom-4"
      />

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          className={`relative overflow-hidden rounded-[19px] border border-accent/30 bg-panel shadow-[0_24px_70px_-20px_#050b17b0] ${
            inView && !reduced ? 'lg:animate-float' : ''
          }`}
        >
          <div className="relative isolate aspect-[1/1.06] overflow-hidden bg-raised">
            {!broken ? (
              <motion.img
                src="/profile.jpg"
                alt={`${personal.name}'s portrait`}
                className="absolute inset-0 block h-full w-full object-cover object-top"
                width={1000}
                height={1333}
                fetchPriority="high"
                style={{ x, y }}
                onError={event => {
                  console.error(
                    'Image loading error:',
                    event.currentTarget.src
                  );
                  setBroken(true);
                }}
              />
            ) : (
              <div className="grid h-full place-content-center justify-items-center gap-3 text-muted">
                <UserRound size={45} />
                <span>Portrait unavailable</span>
              </div>
            )}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060e1ce8] via-transparent to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_0_25px_#428cf53d]"
          />

          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-2 sm:bottom-6 sm:left-6 sm:right-6">
            <div>
              <p className="font-display text-2xl leading-none font-bold tracking-tight text-white">
                {personal.name}
              </p>

              <p className="mt-2 text-sm font-medium text-[#cbdaf0]">
                {personal.role}
              </p>
            </div>

            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-lg border border-[#a9caff69] bg-[#162941d9] text-[#a9caff]"
            >
              <Code2 size={21} />
            </span>
          </div>
        </div>

        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-panel px-4 py-3 sm:px-5">
          <span className="flex items-center gap-2 font-mono text-xs text-muted">
            <MapPin size={15} className="text-accent" />
            {personal.city}
          </span>
        </figcaption>
      </motion.div>
    </figure>
  );
}

/* =========================================================
   HERO
   ========================================================= */

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-clip border-b border-line/80"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_27%,#2460b321,transparent_55%),linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] bg-size-[100%_100%,52px_52px,52px_52px] [mask-image:radial-gradient(ellipse_at_68%_35%,#000,transparent_77%)] opacity-40"
      />

      <div
        className={`${wrap} pt-3 pb-8 sm:pt-4 sm:pb-10 lg:pt-5 lg:pb-12`}
      >
        <div className="grid items-center gap-14 md:grid-cols-[1.16fr_0.84fr] md:gap-11 lg:gap-16 xl:grid-cols-[1.23fr_0.9fr] xl:gap-[86px]">
          <div className="min-w-0">
            <div className="mt-0 animate-arrive [animation-delay:65ms]">
              <p className={`${mono} mb-2 text-muted`}>
                <span className="mr-1.5 text-accent">//</span>
                HELLO, I’M
              </p>

              <h1
                tabIndex={-1}
                className="font-display text-[clamp(3.15rem,6.4vw,5.4rem)] leading-[.99] font-bold tracking-[-.065em]"
              >
                {personal.name}<span className="text-accent">.</span>
              </h1>

              <p className="mt-3 font-display text-[clamp(1.16rem,2vw,1.45rem)] font-semibold tracking-tight text-accent">
                {personal.role}
              </p>
            </div>

            <div className="mt-6 animate-arrive border-t border-line pt-5 [animation-delay:120ms]">
              <p className="max-w-[600px] font-display text-[clamp(1.65rem,3.2vw,2.75rem)] leading-[1.09] font-bold tracking-[-.048em]">
                Building Scalable Backend
                <br className="hidden lg:block" />
                Systems <span className="text-accent">with Java.</span>
              </p>

              <p className="mt-4 max-w-[515px] text-base leading-[1.7] text-muted">
                I’m a Java Backend Developer focused on building
                scalable, secure, and efficient applications. I’m
                especially interested in API design and how services
                behave under load.
              </p>
            </div>

            <div className="mt-6 flex animate-arrive flex-wrap items-center gap-2.5 [animation-delay:180ms]">
              <a className={primary} href="#projects">
                Explore Projects
                <ArrowRight size={17} />
              </a>

              <a
                className={button}
                href={resume.download}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={16} />
                Download Resume
              </a>

              <Socials />
            </div>

            <div className="mt-4 flex justify-start animate-arrive [animation-delay:220ms]">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-success/25 bg-success/8 px-3 py-1.5 font-mono text-xs font-medium tracking-wide text-success">
                <span className="size-2 rounded-full bg-success shadow-[0_0_0_3px_#70dfad20]" />
                Open to opportunities
              </span>
            </div>
          </div>

          <div className="min-w-0 animate-arrive px-3 [animation-delay:130ms] sm:px-4 md:px-0">
            <Portrait />
          </div>
        </div>

        <div
          className={`${panel} mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6 lg:min-h-[71px] xl:gap-x-8`}
        >
          <span
            className={`${mono} flex items-center gap-2 text-accent uppercase lg:border-r lg:border-line lg:pr-6`}
          >
            <Layers3 size={17} />
            Core stack
          </span>

          <ul className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-3 sm:justify-between">
            {core.map(({ name, icon: Icon, color }) => (
              <li
                key={name}
                className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-muted"
              >
                <Icon
                  size={18}
                  className={color}
                  aria-hidden="true"
                />
                {name}
              </li>
            ))}
          </ul>

          <a
            href="#skills"
            aria-label="Explore technical skills"
            className={`${iconButton} border-transparent bg-transparent text-accent max-lg:hidden!`}
          >
            <ArrowDown size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   TECHNICAL SKILLS
   ========================================================= */

function Skills() {
  const [selected, set] = useState('All');

  const [openCategories, setOpenCategories] = useState<string[]>([
    'Languages',
    'Java & Spring Core',
  ]);

  const entries = Object.entries(skillGroups);

  const list =
    selected === 'All'
      ? entries
      : entries.filter(([name]) => name === selected);

  const toggleCategory = (category: string) => {
    setOpenCategories(current =>
      current.includes(category)
        ? current.filter(item => item !== category)
        : [...current, category]
    );
  };

  return (
    <Section
      id="skills"
      n="02"
      label="Technologies"
      title="Technical skills"
      intro="Technologies, frameworks, and engineering concepts across backend development, Java, AI integration, and machine learning."
    >
      <Filters
        items={['All', ...entries.map(([name]) => name)]}
        selected={selected}
        onSelect={set}
        label="Skill categories"
      />

      <div
        key={selected}
        className="mt-5 grid animate-arrive gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {list.map(([category, items]) => {
          const isOpen =
            selected === 'All'
              ? openCategories.includes(category)
              : true;

          return (
            <article
              key={category}
              className={`${panel} overflow-hidden`}
            >
              <button
                type="button"
                onClick={() => toggleCategory(category)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-3 p-5 text-left transition hover:bg-raised"
              >
                <div>
                  <h3 className="font-display text-xl font-bold">
                    {category}
                  </h3>

                  <p className="mt-1 text-xs text-muted">
                    {items.length}{' '}
                    {Number(items.length) === 1 ? 'skill' : 'skills'}
                  </p>
                </div>

                <ChevronDown
                  size={19}
                  className={`shrink-0 text-accent transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                  isOpen
                    ? 'grid-rows-[1fr]'
                    : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <ul className="grid gap-1 border-t border-line p-4">
                    {items.map(item => {
                      const Icon = stackIcons[item] ?? Code2;

                      return (
                        <li
                          key={item}
                          className="flex min-h-10 items-center gap-2 rounded-md px-2 py-2 text-sm text-muted transition hover:bg-raised hover:text-foreground"
                        >
                          <Icon
                            size={16}
                            className="shrink-0 text-accent"
                            aria-hidden="true"
                          />

                          <span>{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

/* =========================================================
   PROJECTS
   ========================================================= */

function Projects() {
  const [selected, set] = useState('All Projects');

  const visible = projects.filter(
    project =>
      selected === 'All Projects' ||
      project.filters.includes(selected)
  );

  return (
    <Section
      id="projects"
      n="04"
      label="Selected work"
      title="Featured projects"
      intro="Public projects with implementation details drawn from their repository documentation."
    >
      <Filters
        items={projectFilters}
        selected={selected}
        onSelect={set}
        label="Project filters"
      />

      <p className="sr-only" role="status">
        {visible.length} matching projects
      </p>

      <div
        key={selected}
        className="mt-5 grid animate-arrive items-start gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        {visible.map((project, i) => (
          <article
            key={project.repo}
            className={`${panel} overflow-hidden transition duration-200 hover:-translate-y-1 hover:border-accent/55`}
          >
            <div className="flex h-24 items-center justify-between border-b border-line bg-[linear-gradient(115deg,var(--raised),var(--panel))] px-5 text-accent">
              <span className="grid size-12 place-items-center rounded-xl border border-accent/20 bg-accent/10">
                {i === 0 ? (
                  <Server size={23} />
                ) : i === 1 ? (
                  <Network size={23} />
                ) : (
                  <Activity size={23} />
                )}
              </span>

              <span className={mono}>{project.kind}</span>
            </div>

            <div className="grid gap-3 p-5">
              <h3 className="font-display text-2xl font-bold">
                {project.name}
              </h3>

              <p className="text-sm leading-relaxed text-muted">
                {project.overview}
              </p>

              <Tags items={project.stack} />

              <Disclosure title="Technical details">
                <dl className="grid gap-3">
                  {([
                    ['Problem', project.problem],
                    ['Solution and features', project.solution],
                    ['Architecture', project.architecture],
                    ['Implementation', project.implementation],
                    ['Challenge and approach', project.challenge],
                  ] as const).map(([label, detail]) => (
                    <div key={label}>
                      <dt className="font-semibold text-ink">
                        {label}
                      </dt>

                      <dd>{detail}</dd>
                    </div>
                  ))}
                </dl>
              </Disclosure>

              <div className="flex flex-wrap gap-2">
                <External href={`${personal.github}/${project.repo}`}>
                  <Github size={15} />
                  Repository
                </External>

                <External href={`${personal.github}/${project.repo}#readme`}>
                  Live
                </External>
              </div>
            </div>
          </article>
        ))}
      </div>

      {!visible.length && (
        <div className={`${panel} p-5 text-muted`}>
          No verified {selected} project is listed yet.{' '}
          <a
            className="text-accent underline"
            href="#engineering"
          >
            Explore the Java backend engineering examples.
          </a>
        </div>
      )}
    </Section>
  );
}

/* =========================================================
   CONTACT HELPERS
   ========================================================= */

function openGmail(
  to: string,
  subject = '',
  body = ''
) {
  const gmailUrl = new URL('https://mail.google.com/mail/');

  gmailUrl.searchParams.set('view', 'cm');
  gmailUrl.searchParams.set('fs', '1');
  gmailUrl.searchParams.set('to', to);
  gmailUrl.searchParams.set('su', subject);
  gmailUrl.searchParams.set('body', body);

  window.open(
    gmailUrl.toString(),
    '_blank',
    'noopener,noreferrer'
  );
}

/* =========================================================
   CONTACT
   ========================================================= */

function Contact() {
  const [feedback, setFeedback] = useState('');
  const [copyStatus, setCopyStatus] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const name = String(data.get('name') ?? '').trim();
    const from = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !from || !subject || !message) {
      setFeedback('Please enter a value in every field.');
      return;
    }

    const body = `${message}\n\nFrom: ${name} (${from})`;

    openGmail(personal.email, subject, body);

    setFeedback(
      'Gmail compose opened in a new tab. Review and send your email.'
    );
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(personal.email);

      setCopyStatus('Email copied.');
    } catch {
      setCopyStatus(
        'Couldn’t copy automatically. Select the email address to copy it manually.'
      );
    }
  }

  const field =
    'mt-1.5 min-h-11 w-full rounded-lg border border-line bg-page px-3 py-2 text-sm text-ink placeholder:text-muted';

  return (
    <Section
      id="contact"
      n="12"
      label="Get in touch"
      title="Let’s talk backend."
      intro="I’m open to backend development opportunities and conversations about building reliable services."
    >
      <div className="grid gap-4 lg:grid-cols-[.88fr_1.12fr]">
        <div className={`${panel} p-5 sm:p-7`}>
          <h3 className="mb-3 font-display text-xl font-bold">
            Contact details
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <a
              className="inline-flex min-h-11 items-center gap-2 break-all text-sm text-accent hover:underline"
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Mail size={17} className="shrink-0" />
              {personal.email}
            </a>

            <button
              type="button"
              className={iconButton}
              onClick={copy}
              aria-label="Copy email address"
            >
              {copyStatus === 'Email copied.' ? (
                <Check size={16} />
              ) : (
                <Copy size={16} />
              )}
            </button>
          </div>

          <p role="status" className="text-sm text-muted">
            {copyStatus}
          </p>

          <a
            className="flex min-h-11 items-center gap-2 text-sm text-accent hover:underline"
            href={`tel:${personal.phone}`}
          >
            <Phone size={17} />
            {personal.phone}
          </a>

          <p className="flex min-h-11 items-center gap-2 text-sm text-muted">
            <MapPin size={17} className="shrink-0 text-accent" />
            {personal.location}
          </p>

          <div className="mt-2">
            <Socials />
          </div>
        </div>

        <form
          onSubmit={submit}
          className={`${panel} grid gap-3 p-5 sm:grid-cols-2 sm:p-7`}
        >
          <h3 className="font-display text-xl font-bold sm:col-span-2">
            Compose an email
          </h3>

          <p
            id="contact-note"
            className="text-sm text-muted sm:col-span-2"
          >
            This form opens a Gmail draft in a new browser tab.
            It does not send automatically.
          </p>

          {([
            ['name', 'Name', 'text', 'name'],
            ['email', 'Email', 'email', 'email'],
            ['subject', 'Subject', 'text', 'off'],
          ] as const).map(([name, label, type, autoComplete]) => (
            <label
              key={name}
              className={`text-sm font-medium ${
                name === 'subject' ? 'sm:col-span-2' : ''
              }`}
            >
              {label}

              <input
                className={field}
                required
                name={name}
                type={type}
                autoComplete={autoComplete}
                maxLength={150}
              />
            </label>
          ))}

          <label className="text-sm font-medium sm:col-span-2">
            Message

            <textarea
              className={field}
              required
              name="message"
              rows={4}
              maxLength={1700}
            />
          </label>

          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <button
              type="submit"
              aria-describedby="contact-note"
              className={primary}
            >
              <Mail size={17} />
              Open Gmail
            </button>

            <p role="status" className="text-sm text-muted">
              {feedback}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}

/* =========================================================
   MAIN APP
   ========================================================= */

export default function App() {
  return (
    <>
      <Header />

      <main id="main" tabIndex={-1}>
        {/* =================================================
            HERO
            ================================================= */}

        <Hero />

        {/* =================================================
            01. ABOUT
            ================================================= */}

        <Section
          id="about"
          n="01"
          label="A little about me"
          title="Engineering beyond the endpoint."
        >
          <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <div
              className={`${panel} space-y-3 p-5 text-base leading-relaxed text-muted sm:p-7`}
            >
              <p>
                I’m a Computer Science and Engineering graduate
                from Usha Martin University. I enjoy designing
                RESTful APIs, modeling data, and learning what
                makes backend services reliable and easier to
                operate.
              </p>

              <p>
                My focus is Core Java, object-oriented design,
                and the Spring ecosystem. I use practical projects
                to explore how application code, databases, and
                operational decisions fit together.
              </p>
            </div>

            <div
              className={`${panel} grid content-center gap-4 p-5 sm:p-7`}
            >
              <p className="flex items-center gap-3 text-sm font-semibold">
                <MapPin className="text-accent" size={19} />
                {personal.location}
              </p>

              <p className="flex items-center gap-3 text-sm font-semibold">
                <GraduationCap className="text-accent" size={19} />
                Computer Science & Engineering
              </p>

              <p className="flex items-center gap-3 text-sm font-semibold">
                <Terminal className="text-accent" size={19} />
                Java & Spring ecosystem
              </p>
            </div>
          </div>
        </Section>

        {/* =================================================
            02. TECHNICAL SKILLS
            ================================================= */}

        <Skills />

        {/* =================================================
            03. SOFT SKILLS
            ================================================= */}

        <Section
          id="soft-skills"
          n="03"
          label="How I work"
          title="Soft skills"
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {softSkills.map(([name, detail], i) => {
              const icons: LucideIcon[] = [
                CircleHelp,
                Activity,
                Mail,
                Network,
                GitBranch,
                Check,
                BookOpen,
                BriefcaseBusiness,
                Sparkles,
              ];

              const Icon = icons[i] ?? Sparkles;

              return (
                <article
                  key={name}
                  className={`${panel} flex items-start gap-3 p-4 transition hover:border-accent/45`}
                >
                  <Icon
                    size={18}
                    className="mt-0.5 shrink-0 text-accent"
                  />

                  <div>
                    <h3 className="font-semibold">{name}</h3>

                    <p className="mt-1 text-sm text-muted">
                      {detail}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Section>

        {/* =================================================
            04. PROJECTS
            ================================================= */}

        <Projects />

        {/* =================================================
            05. PROFESSIONAL EXPERIENCE
            ================================================= */}

        <Section
          id="experience"
          n="05"
          label="Professional experience"
          title="Experience"
          intro="Internship and leadership experience, with responsibilities and technologies."
        >
          <div className="grid gap-4">
            {experience.map(item => (
              <article
                key={`${item.organization}-${item.title}`}
                className={`${panel} overflow-hidden`}
              >
                <Disclosure title={item.title}>
                  <div className="grid gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-foreground">
                        {item.organization}
                      </p>

                      <span className={`${mono} text-accent`}>
                        {item.startDate} –{' '}
                        {item.currentlyWorking
                          ? 'Present'
                          : item.endDate}
                      </span>
                    </div>

                    <p className="text-sm text-muted">
                      {item.employmentType} · {item.location}
                    </p>

                    <ul className="grid gap-2">
                      {item.description.map(detail => (
                        <li
                          key={detail}
                          className="flex gap-2 text-sm leading-relaxed text-muted"
                        >
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                          {detail}
                        </li>
                      ))}
                    </ul>

                    {item.skills.length > 0 && (
                      <div className="border-t border-line pt-4">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                          Skills
                        </p>

                        <Tags items={item.skills} />
                      </div>
                    )}

                    {item.media.length > 0 && (
                      <div className="border-t border-line pt-4">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                          Supporting documents
                        </p>

                        <div className="grid gap-2 sm:grid-cols-2">
                          {item.media.map(media => (
                            <a
                              key={media.url}
                              href={media.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 rounded-lg border border-line p-3 text-sm text-muted transition hover:border-accent"
                            >
                              <FileText
                                size={16}
                                className="shrink-0 text-accent"
                              />

                              {media.title}

                              <ArrowUpRight size={14} />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </Disclosure>
              </article>
            ))}
          </div>
        </Section>

        {/* =================================================
            06. EDUCATION
            ================================================= */}

        <Section
          id="education"
          n="06"
          label="Academic background"
          title="Education"
          intro="Academic foundation, technical coursework, and learning journey."
        >
          <div className="relative space-y-6 pl-8 sm:pl-10">
            <div className="absolute left-[9px] top-3 bottom-3 w-px bg-line sm:left-[11px]" />

            {education.map(item => (
              <article
                key={`${item.school}-${item.degree}`}
                className={`${panel} relative overflow-visible`}
              >
                <div className="absolute -left-[29px] top-7 z-10 flex size-5 items-center justify-center rounded-full border-2 border-accent bg-background sm:-left-[35px]">
                  <div className="size-2 rounded-full bg-accent" />
                </div>

                <div className="overflow-hidden rounded-panel">
                  <Disclosure title={item.school}>
                    <div className="grid gap-5">
                      <div>
                        <h3 className="font-display text-xl font-bold text-foreground">
                          {item.degree}
                        </h3>

                        <p className="mt-1 text-sm text-muted">
                          {item.field}
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                            Institution
                          </p>

                          <p className="mt-1 text-sm font-medium text-foreground">
                            {item.school}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                            Location
                          </p>

                          <p className="mt-1 text-sm text-foreground">
                            {item.location}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                            Duration
                          </p>

                          <p className="mt-1 text-sm text-foreground">
                            {item.startDate} – {item.endDate}
                          </p>
                        </div>

                        {item.grade && (
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                              Grade
                            </p>

                            <p className="mt-1 text-sm font-semibold text-accent">
                              {item.grade}
                            </p>
                          </div>
                        )}

                        {item.board && (
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                              Board
                            </p>

                            <p className="mt-1 text-sm text-foreground">
                              {item.board}
                            </p>
                          </div>
                        )}
                      </div>

                      {item.activities.length > 0 && (
                        <div className="border-t border-line pt-5">
                          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                            Activities and societies
                          </p>

                          <Tags items={item.activities} />
                        </div>
                      )}

                      {item.relevantCoursework.length > 0 && (
                        <div className="border-t border-line pt-5">
                          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                            Relevant coursework
                          </p>

                          <div className="grid gap-2 sm:grid-cols-2">
                            {item.relevantCoursework.map(course => (
                              <div
                                key={course}
                                className="flex items-center gap-2 rounded-lg border border-line bg-raised/40 px-3 py-2.5 text-sm text-muted"
                              >
                                <BookOpen
                                  size={15}
                                  className="shrink-0 text-accent"
                                />

                                {course}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {item.description && (
                        <div className="border-t border-line pt-5">
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
                            Additional information
                          </p>

                          <p className="text-sm leading-relaxed text-muted">
                            {item.description}
                          </p>
                        </div>
                      )}

                      {item.media.length > 0 && (
                        <div className="border-t border-line pt-5">
                          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                            Documents
                          </p>

                          <div className="grid gap-2 sm:grid-cols-2">
                            {item.media.map(media => (
                              <a
                                key={media.url}
                                href={media.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 rounded-lg border border-line bg-raised/40 p-3 text-sm text-muted hover:border-accent"
                              >
                                <FileText
                                  size={16}
                                  className="text-accent"
                                />

                                {media.title}

                                <ArrowUpRight size={14} />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </Disclosure>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* =================================================
            07. CERTIFICATIONS
            ================================================= */}

        <Section
          id="certifications"
          n="07"
          label="Credentials"
          title="Licenses & Certifications"
          intro="Professional certifications, completed programs, credentials, and skills developed through continuous learning."
        >
          {certifications.length ? (
            <div className="grid gap-4">
              {certifications.map(cert => (
                <article
                  key={cert.name}
                  className={`${panel} overflow-hidden`}
                >
                  <Disclosure title={cert.name}>
                    <div className="grid gap-5">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Issuing organization
                        </p>

                        <p className="mt-1 text-base font-semibold text-foreground">
                          {cert.issuer}
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                            Issue date
                          </p>

                          <p className="mt-1 text-sm text-foreground">
                            {cert.issueDate || 'Not provided'}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                            Expiration date
                          </p>

                          <p className="mt-1 text-sm text-foreground">
                            {cert.expirationDate || 'No expiration date'}
                          </p>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Credential ID
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <code className="break-all rounded-md border border-line bg-raised px-3 py-2 text-xs text-foreground">
                            {cert.credentialId || 'Not provided'}
                          </code>

                          {cert.credentialId && (
                            <button
                              type="button"
                              onClick={() => {
                                if (cert.credentialId) {
                                  void navigator.clipboard
                                    .writeText(cert.credentialId)
                                    .catch(() => {
                                      // Clipboard access may be unavailable.
                                    });
                                }
                              }}
                              className={`${button} min-h-9 px-3 py-1.5 text-xs`}
                            >
                              <Copy size={14} />
                              Copy ID
                            </button>
                          )}
                        </div>
                      </div>

                      {cert.skills && cert.skills.length > 0 && (
                        <div>
                          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                            Skills
                          </p>

                          <Tags items={cert.skills} />
                        </div>
                      )}

                      {cert.media && cert.media.length > 0 && (
                        <div>
                          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                            Certificate media
                          </p>

                          <div className="grid gap-3 sm:grid-cols-2">
                            {cert.media.map(media => (
                              <a
                                key={media.url}
                                href={media.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 rounded-lg border border-line bg-raised/50 p-3 transition hover:border-accent"
                              >
                                <FileText
                                  size={20}
                                  className="shrink-0 text-accent"
                                />

                                <span className="min-w-0 flex-1 truncate font-medium text-foreground">
                                  {media.title}
                                </span>

                                <ArrowUpRight
                                  size={16}
                                  className="shrink-0 text-accent"
                                />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      {(cert.credentialUrl ||
                        cert.verification ||
                        cert.preview) && (
                        <div className="flex flex-wrap gap-2 border-t border-line pt-4">
                          {(cert.credentialUrl ||
                            cert.verification) && (
                            <External
                              href={
                                cert.credentialUrl ||
                                cert.verification ||
                                ''
                              }
                              className={primary}
                            >
                              <ShieldCheck size={16} />
                              Verify credential
                            </External>
                          )}

                          {cert.preview && (
                            <External href={cert.preview}>
                              <FileText size={16} />
                              View certificate
                            </External>
                          )}
                        </div>
                      )}
                    </div>
                  </Disclosure>
                </article>
              ))}
            </div>
          ) : (
            <p className={`${panel} p-5 text-sm text-muted`}>
              No certifications have been added yet.
            </p>
          )}
        </Section>

        {/* =================================================
            08. ACHIEVEMENTS
            ================================================= */}

        <Section
          id="achievements"
          n="08"
          label="Milestones"
          title="Achievements"
        >
          {achievements.length ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {achievements.map(item => (
                <article
                  key={item.title}
                  className={`${panel} grid gap-2 p-5`}
                >
                  <h3 className="font-bold">
                    {item.title}
                  </h3>

                  <p className="text-sm text-muted">
                    {item.detail}
                  </p>

                  {item.source && (
                    <External href={item.source}>
                      Source
                    </External>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className={`${panel} p-5 text-sm text-muted`}>
              No verified awards, rankings, or competition
              results are listed yet.
            </p>
          )}
        </Section>

        {/* =================================================
            09. GITHUB ACTIVITY
            ================================================= */}

        <GitHubActivity />

        {/* =================================================
            10. ENGINEERING SHOWCASE
            ================================================= */}

        <Suspense
          fallback={
            <div
              id="engineering"
              className={`${wrap} py-12 text-muted`}
              role="status"
            >
              Loading the engineering showcase…
            </div>
          }
        >
          <Engineering />
        </Suspense>

        {/* =================================================
            11. RESUME
            ================================================= */}

        <Section
          id="resume"
          n="11"
          label="Résumé"
          title="Resume"
          intro="Open the supplied Google Drive document or use the download link. Access depends on the document’s sharing settings."
        >
          <div
            className={`${panel} grid gap-4 overflow-hidden md:grid-cols-[.85fr_1.15fr]`}
          >
            <div className="self-center p-5 sm:p-8">
              <FileText
                className="mb-4 text-accent"
                size={32}
              />

              <h3 className="font-display text-2xl font-bold">
                {personal.name}
              </h3>

              <p className="my-2 text-sm text-muted">
                {personal.role} · Last updated:{' '}
                {personal.resumeUpdated ?? 'not provided'}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <External
                  href={resume.download}
                  className={primary}
                >
                  <Download size={16} />
                  Download PDF
                </External>

                <External href={resume.view}>
                  Open in Drive
                </External>
              </div>
            </div>

            <iframe
              title={`${personal.name} resume preview on Google Drive`}
              src={resume.preview}
              loading="lazy"
              className="h-[380px] w-full border-t border-line bg-raised md:border-t-0 md:border-l"
            />
          </div>
        </Section>

        {/* =================================================
            12. CONTACT
            ================================================= */}

        <Contact />
      </main>

      {/* =====================================================
          FOOTER
          ===================================================== */}

      <footer className="border-t border-line bg-panel">
        <div className={`${wrap} py-8`}>
          <div className="flex flex-wrap justify-between gap-4">
            <div>
              <Logo />

              <p className="mt-2 text-sm font-medium">
                {personal.role}
              </p>

              <p className="mt-2 text-sm text-muted">
                Building reliable backend solutions, one line
                of code at a time.
              </p>
            </div>

            <a className={button} href="#home">
              <ArrowUp size={17} />
              Back to top
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
            <p className="text-sm text-muted">
              © {new Date().getFullYear()} {personal.name}
            </p>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-4"
            >
              {([
                ['Projects', '#projects'],
                ['Engineering', '#engineering'],
                ['Contact', '#contact'],
                [
                  'Email',
                  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}`,
                ],
              ] as const).map(([label, href]) => (
                <a
                  key={label}
                  className="inline-flex min-h-11 items-center text-sm text-muted hover:text-accent"
                  href={href}
                  target={label === 'Email' ? '_blank' : undefined}
                  rel={
                    label === 'Email'
                      ? 'noopener noreferrer'
                      : undefined
                  }
                >
                  {label}
                </a>
              ))}

              <Socials />
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}