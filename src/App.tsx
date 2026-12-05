import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, Menu, X, Mail, Phone, Linkedin, Target,
  Lightbulb, Users, Handshake, BriefcaseBusiness, GraduationCap,
  TrendingUp, Rocket, Building2
} from "lucide-react";

const profileImage = "/images/chender-profile.webp";
const quantumLogo = "/images/quantum-logo.webp";

const experiences = [
  {
    company: "Magic Bus India Foundation",
    role: "Trainee · Placements Officer · Program Manager",
    duration: "6 Years",
    description:
      "Began my professional journey with Magic Bus India Foundation, gaining valuable experience in training, placement initiatives and program management. Worked towards supporting individual development, coordinating programs and creating career opportunities. Also gained exposure to corporate engagement involving State Street, Bank of America, Bajaj, Infosys and BMW."
  },
  {
    company: "Medha Charitable Trust",
    role: "Program Coordinator",
    duration: "1 Year",
    description:
      "Worked as a Program Coordinator, contributing to the planning, coordination and execution of organizational programs. Developed experience in managing program activities, collaborating with teams and supporting initiatives aimed at achieving organizational objectives."
  },
  {
    company: "Raynx System Pvt. Ltd.",
    role: "Founder & CEO",
    duration: "1 Year · Previous Venture",
    description:
      "Took an entrepreneurial step by founding Raynx System Pvt. Ltd. and serving as its Founder and CEO. Led the venture with a focus on business development, organizational growth and strategic decision-making."
  },
  {
    company: "Quantum Digital Labs Pvt. Ltd.",
    role: "Chief Executive Officer",
    duration: "Current Organization",
    description:
      "Currently leading Quantum Digital Labs Pvt. Ltd., focusing on business development, technology-driven innovation and organizational growth. Committed to building meaningful partnerships and exploring new opportunities."
  }
];

const expertise = [
  { icon: Users, title: "Leadership & Management", text: "Leading teams, coordinating responsibilities and supporting organizational goals." },
  { icon: GraduationCap, title: "Training & Development", text: "Supporting individual growth and the development of professional capabilities." },
  { icon: BriefcaseBusiness, title: "Placement & Career Development", text: "Experience in placement-related activities and corporate engagement." },
  { icon: Target, title: "Program Management", text: "Planning, coordinating and executing program activities." },
  { icon: Rocket, title: "Entrepreneurship", text: "Establishing and leading a business venture with an entrepreneurial mindset." },
  { icon: TrendingUp, title: "Business Development", text: "Building professional relationships and exploring growth opportunities." },
  { icon: Handshake, title: "Corporate Relationships", text: "Developing meaningful professional connections and industry exposure." },
  { icon: Lightbulb, title: "Technology & Innovation", text: "Supporting technology-oriented thinking and digital business initiatives." }
];

const associations = ["State Street", "Bank of America", "Bajaj", "Infosys", "BMW"];


const certificates = [
  {
    title: "Talent Acquisition Training",
    organization: "Tareeqa Global Solution Pvt. Ltd.",
    image: "/images/talent-acquisition.jpeg",
    url: "https://drive.google.com/file/d/12_hK0_9tzFh-bbFZa9XmE93I2SfFTX_w/view",
    type: "Training Certificate",
  },
  {
    title: "Letter of Recommendation",
    organization: "Tareeqa Global Solution Pvt. Ltd.",
    image: "/images/hr-letter-recommendation.jpeg",
    url: "https://drive.google.com/file/d/1I7ttymV_rCl6okhXFP__5UU8RRCaRo-Z/view",
    type: "Professional Recognition",
  },
  {
    title: "HR Generalist & Payroll Training",
    organization: "Tareeqa Global Solution Pvt. Ltd.",
    image: "/images/hr-generalist-payroll.webp",
    url: "https://drive.google.com/file/d/1zHQ9EKV9dC2XaTIhbvr-puq0ORcy3FzN/view",
    type: "Training Certificate",
  },
  {
    title: "HR Analytics Training",
    organization: "Tareeqa Global Solution Pvt. Ltd.",
    image: "/images/hr-analytics.jpeg",
    url: "https://drive.google.com/file/d/15UWZOg-yrIkhXDG3kQrkD-S0oI30d8cj/view",
    type: "Training Certificate",
  },
  {
    title: "MS Excel Advanced Training",
    organization: "Tareeqa Global Solution Pvt. Ltd.",
    image: "/images/ms-excel-advanced.jpeg",
    url: "https://drive.google.com/file/d/1fP_cUZuWk9gGZDK4FAJn82Gx8hsnxXat/view",
    type: "Training Certificate",
  },
  {
    title: "Interview Cracking Skills",
    organization: "Tareeqa Global Solution Pvt. Ltd.",
    image: "/images/interview-cracking.jpeg",
    url: "https://drive.google.com/file/d/1fP_cUZuWk9gGZDK4FAJn82Gx8hsnxXat/view",
    type: "Training Certificate",
  },
  {
    title: "HR Recruiter Training",
    organization: "Tareeqa Global Solution Pvt. Ltd.",
    image: "/images/hr-recruiter.jpeg",
    url: "https://drive.google.com/file/d/1jlV8zj-8pcjq8rD1VSFlSvTA35V43gqR/view",
    type: "Training Certificate",
  },
  {
    title: "National Service Scheme",
    organization: "National Service Scheme",
    image: "",
    url: "https://drive.google.com/file/d/1R8DpEx3MZxZZycflyhtJTT3GCZQBYziC/view",
    type: "Certificate of Participation",
  },
  {
    title: "AI Tools",
    organization: "AI Tools Training",
    image: "",
    url: "https://drive.google.com/file/d/1i5ys3AAz8UbPOLNjZGHjYityfRhG321L/view",
    type: "Professional Development",
  },
];


const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" as const } }
};

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  
const links = [
  ["Home", "#home"],
  ["Journey", "#journey"],
  ["Expertise", "#expertise"],
  ["Leadership", "#leadership"],
  ["Ventures", "#ventures"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"]
];

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Quantum Digital Labs home">
          <img src={quantumLogo} alt="Quantum Digital Labs logo" />
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let's Connect <ArrowRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.span className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>CEO · ENTREPRENEUR · BUSINESS LEADER</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              PATHLAVATH <span>CHENDER</span>
            </motion.h1>
            <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>Building opportunities. Empowering people. Driving innovation.</motion.h2>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              CEO of Quantum Digital Labs Pvt. Ltd., with experience across program management, people development and entrepreneurship.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <a className="button button-primary" href="#journey">Explore My Journey <ArrowRight size={17} /></a>
              <a className="button button-outline" href="#contact">Let's Connect</a>
            </motion.div>
            <a className="linkedin-link" href="https://www.linkedin.com/in/chander-p-b7883025b" target="_blank" rel="noreferrer"><Linkedin size={17} /> Connect on LinkedIn</a>
          </div>
          <motion.div className="hero-photo-wrap" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="photo-frame"><img src={profileImage} alt="Pathlavath Chender" /></div>
            <div className="photo-caption"><span>QUANTUM DIGITAL LABS</span><strong>Connect · Innovate · Transform</strong></div>
          </motion.div>
          <a className="scroll-cue" href="#story"><ArrowDown size={16} /> Scroll to explore</a>
        </section>

        <section className="story section-wrap section-pad" id="story">
          <div className="story-label"><span className="eyebrow">THE PERSON BEHIND THE VISION</span><h2>PATHLAVATH<br /><span>CHENDER</span></h2><div className="small-rule" /></div>
          <div className="story-copy">
            <h3>A Journey of Leadership, Growth & Entrepreneurship</h3>
            <p>My professional journey spans six years at Magic Bus India Foundation, followed by experience at Medha Charitable Trust. I later founded Raynx System Pvt. Ltd. and currently lead Quantum Digital Labs Pvt. Ltd. as CEO.</p>
            <p>I am passionate about leadership, innovation, business growth and creating meaningful opportunities.</p>
            <a className="text-link" href="#journey">Discover my professional journey <ArrowRight size={16} /></a>
          </div>
        </section>

        <section className="journey section-pad" id="journey">
          <div className="section-wrap">
            <SectionHeading eyebrow="CAREER & EXPERIENCE" title="MY PROFESSIONAL JOURNEY" description="Each experience has shaped my approach to people, programs, entrepreneurship and business leadership." />
            <div className="timeline">
              {experiences.map((item, index) => (
                <motion.article className={`experience-card ${index === 3 ? "current" : ""}`} key={item.company} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
                  <div className="timeline-index">0{index + 1}</div>
                  <div className="experience-content">
                    <div className="experience-meta"><span>{item.duration}</span>{index === 3 && <span className="current-pill">CURRENT</span>}</div>
                    <h3>{item.company}</h3>
                    <h4>{item.role}</h4>
                    <p>{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="expertise section-wrap section-pad" id="expertise">
          <SectionHeading eyebrow="PROFESSIONAL CAPABILITIES" title="MY AREAS OF EXPERTISE" description="Capabilities developed through professional experience, program responsibilities and entrepreneurial leadership." />
          <div className="expertise-grid">
            {expertise.map(({ icon: Icon, title, text }) => (
              <motion.article className="expertise-card" key={title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} whileHover={{ y: -5 }}>
                <div className="icon-box"><Icon size={22} /></div><h3>{title}</h3><p>{text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="leadership section-pad" id="leadership">
          <div className="section-wrap leadership-inner">
            <div className="leadership-intro">
              <span className="eyebrow eyebrow-light">LEAD WITH PURPOSE · GROW WITH VISION</span>
              <h2>MY LEADERSHIP<br /><span>PHILOSOPHY</span></h2>
              <p>I believe that true leadership is not just about guiding an organization, but about empowering people, building meaningful relationships and creating opportunities for growth.</p>
            </div>
            <div className="leadership-panels">
              <article><Target /><span>MY VISION</span><p>To build impactful organizations that create opportunities, encourage innovation and contribute to sustainable business growth.</p></article>
              <article><Lightbulb /><span>MY MISSION</span><p>To bring people, ideas and technology together to develop meaningful solutions, strengthen partnerships and create long-term value.</p></article>
            </div>
            <div className="values-row">
              {["Integrity", "Innovation", "Collaboration", "Empowerment", "Excellence"].map(value => <span key={value}>{value}</span>)}
            </div>
          </div>
        </section>

        <section className="ventures section-wrap section-pad" id="ventures">
          <SectionHeading eyebrow="BUILDING & LEADING" title="MY ENTREPRENEURIAL JOURNEY" description="My entrepreneurial journey reflects my passion for building organizations, exploring opportunities and creating meaningful business impact." />
          <div className="venture-grid">
            <article className="venture-card venture-featured">
              <div className="venture-logo"><img src={quantumLogo} alt="Quantum Digital Labs logo" /></div>
              <span className="eyebrow">CURRENT ORGANIZATION</span>
              <h3>Quantum Digital Labs Pvt. Ltd.</h3>
              <h4>Chief Executive Officer</h4>
              <p>Currently leading the organization with a focus on business development, technology-driven innovation, organizational growth and meaningful partnerships.</p>
              <div className="venture-tags"><span>Connect</span><span>Innovate</span><span>Transform</span></div>
            </article>
            <article className="venture-card">
              <div className="venture-symbol"><Building2 size={30} /></div>
              <span className="eyebrow">PREVIOUS VENTURE</span>
              <h3>Raynx System Pvt. Ltd.</h3>
              <h4>Founder & CEO · 1 Year</h4>
              <p>Founded and led Raynx System, gaining entrepreneurial experience in business leadership, organizational responsibilities and strategic decision-making.</p>
            </article>
          </div>
        </section>

        <section className="associations section-pad">
          <div className="section-wrap">
            <SectionHeading eyebrow="PROFESSIONAL EXPOSURE" title="CORPORATE ENGAGEMENTS" description="Through my experience at Magic Bus India Foundation, I gained exposure to corporate environments involving established organizations." />
            <div className="association-grid">
              {associations.map(name => <div className="association-item" key={name}>{name}</div>)}
            </div>
            <p className="disclaimer">Professional exposure through my experience at Magic Bus India Foundation. These organizations are not represented as direct employers.</p>
          </div>
        </section>


<section className="certifications section-pad" id="certifications">
  <div className="section-wrap">
    <SectionHeading
      eyebrow="PROFESSIONAL DEVELOPMENT"
      title="CERTIFICATIONS & RECOGNITION"
      description="My professional training and achievements reflect my commitment to continuous learning and development."
    />

    <div className="certificate-list">
      {certificates.map((certificate) => (
        <div className="certificate-list-item" key={certificate.title}>
          <div className="certificate-details">
            <span className="eyebrow">{certificate.type}</span>
            <h3>{certificate.title}</h3>
            <p>{certificate.organization}</p>
          </div>

          <a
            href={certificate.url}
            target="_blank"
            rel="noopener noreferrer"
            className="certificate-link"
          >
            View Certificate ↗
          </a>
        </div>
      ))}
    </div>
  </div>
</section>

        <section className="milestones section-wrap section-pad">
          <SectionHeading eyebrow="EXPERIENCE & GROWTH" title="MILESTONES & PROFESSIONAL IMPACT" description="Every stage of my professional journey has contributed to my growth as a leader and entrepreneur." />
          <div className="milestone-grid">
            <article><strong>06</strong><span>YEARS</span><p>Magic Bus India Foundation</p></article>
            <article><strong>01</strong><span>YEAR</span><p>Medha Charitable Trust</p></article>
            <article><strong>01</strong><span>YEAR</span><p>Raynx System · Founder & CEO</p></article>
            <article className="milestone-current"><strong>CEO</strong><span>CURRENT LEADERSHIP</span><p>Quantum Digital Labs Pvt. Ltd.</p></article>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="section-wrap contact-grid">
            <div className="contact-copy">
              <span className="eyebrow eyebrow-light">LET'S START A CONVERSATION</span>
              <h2>LET'S BUILD<br /><span>SOMETHING MEANINGFUL.</span></h2>
              <p>I believe meaningful opportunities begin with meaningful conversations. I welcome connections around business collaboration, technology initiatives, professional networking and new opportunities.</p>
              
            </div>
            <div className="contact-side">
  <span className="eyebrow">GET IN TOUCH</span>

  <h3>Connect With Me</h3>
<p>
  Whether you are exploring a strategic partnership,
  a business opportunity or a new collaboration,
  I would be pleased to hear from you.
</p>
  <div className="contact-links">

    <a href="mailto:Chenderp101@gmail.com">
      <Mail />
      <span>
        <small>EMAIL ADDRESS</small>
        Chenderp101@gmail.com
      </span>
      <ArrowRight />
    </a>

    <a href="tel:+919392202101">
      <Phone />
      <span>
        <small>PHONE NUMBER</small>
        +91 9392202101
      </span>
      <ArrowRight />
    </a>

    <a
      href="https://www.linkedin.com/in/chander-p-b7883025b"
      target="_blank"
      rel="noreferrer"
    >
      <Linkedin />
      <span>
        <small>LINKEDIN PROFILE</small>
        Connect professionally
      </span>
      <ArrowRight />
    </a>

  </div>
</div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="section-wrap footer-inner">
          <div className="footer-brand"><img src={quantumLogo} alt="Quantum Digital Labs logo" /><p>Pathlavath Chender · CEO</p></div>
          <div className="footer-links"><a href="#home">Home</a><a href="#journey">Journey</a><a href="#expertise">Expertise</a><a href="#contact">Contact</a></div>
          <p className="copyright">© {new Date().getFullYear()} Pathlavath Chender. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;