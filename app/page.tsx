import {
  ArrowUp,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Plus,
  Terminal,
  Workflow,
  Wallet,
  ShieldCheck,
  PanelsTopLeft,
} from 'lucide-react'
import Knot from './knot'
import { ThemePicker } from './theme'
import Navigation from './navigation'

const github = 'https://github.com/tejxs67'
const linkedin = 'https://linkedin.com/in/tejasph-li'
const email = 'tejasph1@gmail.com'

const jobs = [
  {
    company: '17LIVE',
    role: 'Software Engineer · Remote, India',
    dates: 'Jun 2025 — Present',
    logo: '17',
    summary:
      'I build Go microservices and REST APIs for a live streaming platform. I cut CI/CD build time by 46% and helped roll out tested features to all users.',
    details: [
      'Reduced repeated API calls, connection churn and retry storms. Tuned MongoDB indexes and Redis key expiry to avoid redundant lookups.',
      'Built event-driven workflows with Google Cloud Pub/Sub, automated Braze OpenID sync through Slack and scheduled production monitoring jobs.',
      'Tightened access controls for polls, user histories, clan operations and private resources.',
      'Traced incidents across services with Kibana and Datadog. Isolated MySQL, MongoDB and Redis in Go tests and used mocks for external dependencies.',
      'Created three Gemini skills for the backend team.',
    ],
  },
  {
    company: 'GrapeDawn',
    role: 'Internship Trainee',
    dates: 'Jul 2024 — Oct 2024',
    logo: 'G',
    summary:
      'I worked on three projects, including a CRM and a project management system, using React, Next.js and MySQL.',
    details: [
      'Connected interfaces to REST APIs, built responsive layouts with Tailwind CSS and tested requests in Postman.',
      'Implemented role-based views and stored authentication tokens in HTTP-only cookies.',
    ],
  },
]
const projects = [
  {
    name: 'YouTube Content Pipeline',
    icon: Workflow,
    repo: 'yt-pipeline',
    text: 'Turns long videos into captioned vertical clips. It caches transcripts, ranks highlights with optional AI assistance and uploads through YouTube OAuth. The clips reached 900K+ views in 28 days.',
    stack: 'Python · FFmpeg · Whisper · OpenCV · OpenAI · ElevenLabs',
  },
  {
    name: 'AI Expense Tracker',
    icon: Wallet,
    repo: 'AI-expense-tracker',
    text: 'A personal finance app for tracking spending by category and managing budgets. Supabase handles authentication and stores expenses in PostgreSQL.',
    stack: 'React · JavaScript · Supabase · PostgreSQL',
  },
  {
    name: 'Project Management System',
    icon: PanelsTopLeft,
    repo: 'Project-Management-System',
    text: 'A workspace with separate views for administrators and project guides. Each role sees the tools relevant to its work.',
    stack: 'Next.js · TypeScript · MySQL',
  },
  {
    name: 'Security and Reliability Analysis of AI Agent Loops in Autonomous AI Systems',
    icon: ShieldCheck,
    paper: 'https://ijpub.org/ijvra/papers/IJVRA2612022.pdf',
    text: 'We built runtime checks for autonomous AI agents. Across 2,240 trials, the checks reduced unauthorized actions from 184 to zero and added 0.9 seconds of latency.',
    stack: 'First author · Published in IJVRA · December 2026',
  },
]
const archive = [
  ['WebSocket attendance system', 'Web-Socket_College-attendance-system'],
  [
    'Face recognition attendance system',
    'Face-Recognition-Attendance-System-master',
  ],
  ['File packer and unpacker', 'File-Packer-UnPacker'],
  ['Wallpaper app', 'wallpaper-application-react-native-'],
  ['Ping API demo', 'ping-api-demo'],
  ['Programming exercises', 'Programs'],
  ['Bootcamp project', 'Hands-on-bootcamp-project'],
  ['Workshop library', 'workshop-library'],
  ['This portfolio', 'My-Portfolio'],
  ['Previous portfolio', 'My-Portfolio-old'],
  ['GitHub profile', 'tejxs67'],
]
const skills = [
  [
    'Languages',
    'Go (Golang), Java, Python, SQL, JavaScript, TypeScript, C, C++',
  ],
  [
    'Backend',
    'Microservices, REST APIs, Gin, Spring Boot, gRPC, WebSockets, Node.js, Express, JWT',
  ],
  [
    'Data',
    'MongoDB, PostgreSQL, MySQL, Redis, BigQuery, SQLite, Supabase, Elasticsearch',
  ],
  [
    'Cloud & delivery',
    'Google Cloud, Pub/Sub, AWS, Azure, Docker, Linux, Nginx, CI/CD, GitHub Actions, GitHub Pages, Vercel',
  ],
  [
    'Observability',
    'Datadog, Kibana, KQL, Grafana, Prometheus, distributed tracing',
  ],
  [
    'Testing & tools',
    'Unit and integration testing, mocking, Postman, Burp Suite, Git, GitHub, Jira, Braze',
  ],
  [
    'Frontend',
    'HTML, CSS, React, Next.js, React Native, Tailwind CSS, daisyUI, React Router, React Hook Form, Context API, styled-components, Vite, npm',
  ],
  [
    'Machine learning & analysis',
    'PyTorch, pandas, NumPy, MLflow, Matplotlib, Plotly',
  ],
  ['Design & planning', 'Photoshop, Lightroom, Canva, Notion'],
]
const education = [
  ['Master’s in Computer Science', 'DY Patil University · 8.55', '2025 — 2027'],
  [
    'B.Sc. in Computer Science',
    'Savitribai Phule Pune University · Pune · 7.82',
    '2022 — 2025',
  ],
  ['Higher Secondary', 'Saraswati Vishwa Vidyalaya', '2019 — 2021'],
  ['Primary Education', 'Amrita Vidyalayam', '2006 — 2019'],
]
const courses = [
  ['Go: The Complete Developer’s Guide', 'Udemy', '2025'],
  ['Databases with Python: MySQL, SQLite & MongoDB', 'Udemy', '2025'],
  ['Deloitte Australia Cyber Job Simulation', 'Forage', '2025'],
  ['AWS for Beginners', 'Great Learning', '2024'],
  ['Python Programming for Everyone', 'Udemy', '2024'],
  ['Postman API Fundamentals Student Expert', 'Postman', '2024'],
  ['JPMorganChase Job Simulation', 'Forage', '2024'],
  ['Tata Group Job Simulation', 'Forage', '2024'],
  ['100xDevs', 'Student', '2023'],
  ['Logic Building & Algorithms', 'Marvellous', '2023'],
  ['RDBMS', 'CodeCravers', '2022'],
]
function Heading({ index, children }: { index: string; children: string }) {
  return (
    <h2>
      <span>{index} /</span>
      {children}
    </h2>
  )
}
function RecordList({ items }: { items: string[][] }) {
  return items.map(([name, issuer, date]) => (
    <div className="record" key={name}>
      <div>
        <h3>{name}</h3>
        <p>{issuer}</p>
      </div>
      <small>{date}</small>
    </div>
  ))
}
export default function Home() {
  return (
    <div id="top">
      <header>
        <div className="wrap bar">
          <a href="#top" aria-label="Tejas Phopale home">
            <svg
              width="49"
              height="36"
              viewBox="0 0 49 36"
              fill="currentColor"
              className="monogram"
            >
              <path d="M4 4H27L25 10H17L10 32H3L10 10H2ZM29 4H40C52 4 48 23 36 23H30L27 32H20L25 17H36C40 17 42 10 38 10H27Z" />
            </svg>
          </a>
          <Navigation />
          <div className="controls">
            <ThemePicker />
            <a className="resume" href="/Tejas-Phopale-Resume.pdf" download>
              Resume <Download size={15} />
            </a>
          </div>
        </div>
      </header>
      <main className="wrap">
        <div className="hero">
          <div className="intro">
            <div className="eyebrow">
              <Terminal size={21} />
              Software Engineer
            </div>
            <h1>
              Tejas Phopale<span>.</span>
            </h1>
            <p>
              I build backend systems in <strong>Go</strong> at{' '}
              <strong>17LIVE</strong>, where I work on making live streaming
              services faster and more reliable.
            </p>
            <div className="location">
              <MapPin size={16} />
              Pimpri-Chinchwad, India
            </div>
            <div className="actions">
              <a className="cta" href={'mailto:' + email}>
                <Mail size={18} />
                Get in touch
              </a>
              <a href={github} aria-label="GitHub">
                <Github />
              </a>
              <a href={linkedin} aria-label="LinkedIn">
                <Linkedin />
              </a>
            </div>
          </div>
          <Knot />
        </div>
        <section id="experience">
          <Heading index="01">Experience</Heading>
          {jobs.map((job) => (
            <details key={job.company} className="job">
              <summary>
                <b className="logo" aria-hidden>
                  {job.logo}
                </b>
                <div>
                  <h3>{job.company}</h3>
                  <p>{job.role}</p>
                </div>
                <small>{job.dates}</small>
                <Plus />
              </summary>
              <div className="detail">
                <p>{job.summary}</p>
                <ul>
                  {job.details.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </section>
        <section id="projects">
          <Heading index="02">Projects & research</Heading>
          <div className="grid">
            {projects.map(({ name, icon: Icon, text, repo, paper, stack }) => (
              <article key={name}>
                <Icon />
                <h3>
                  {paper ? (
                    <a href={paper} target="_blank" rel="noopener noreferrer">
                      {name}
                      <ArrowUpRight />
                    </a>
                  ) : repo ? (
                    <a href={github + '/' + repo}>
                      {name}
                      <ArrowUpRight />
                    </a>
                  ) : (
                    name
                  )}
                </h3>
                <p>{text}</p>
                <small>
                  {stack}
                  {paper && (
                    <span style={{ color: 'var(--accent)' }}> · Read PDF</span>
                  )}
                </small>
              </article>
            ))}
          </div>
          <details className="archive">
            <summary>
              More projects & repositories <Plus />
            </summary>
            <p>Spring Boot peer feedback platform</p>
            <p>2D game physics experiments with LiquidFun and Box2D</p>
            {archive.map(([name, path]) => (
              <a key={path} href={github + '/' + path}>
                {name}
                <ArrowUpRight size={17} />
              </a>
            ))}
          </details>
        </section>
        <section id="skills">
          <Heading index="03">Skills</Heading>
          {skills.map(([name, list]) => (
            <div key={name} className="skill">
              <h3>{name}</h3>
              <p>{list}</p>
            </div>
          ))}
        </section>
        <section id="education">
          <Heading index="04">Education</Heading>
          <RecordList items={education} />
        </section>
        <section id="certifications">
          <Heading index="05">Certifications & training</Heading>
          <RecordList items={courses.slice(0, 6)} />
          <details className="archive">
            <summary>
              Earlier training & simulations <Plus />
            </summary>
            <RecordList items={courses.slice(6)} />
          </details>
        </section>
        <section id="contact">
          <Heading index="06">Get in touch</Heading>
          <a className="email" href={'mailto:' + email}>
            {email}
            <ArrowUpRight />
          </a>
          <p className="collab">
            I’m interested in collaborating on Python libraries and web apps.
            I’m also exploring React Native and always happy to talk about
            algorithms, Java or AI.
          </p>
          <div className="links">
            <a href="tel:+919112966306">+91 9112966306</a>
            <a href={github}>GitHub ↗</a>
            <a href={linkedin}>LinkedIn ↗</a>
            <a href="https://x.com/tejas_phopale">X ↗</a>
            <a href="https://instagram.com/tej.ss">Instagram ↗</a>
          </div>
        </section>
      </main>
      <footer className="wrap">
        © Tejas Phopale
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </div>
  )
}
