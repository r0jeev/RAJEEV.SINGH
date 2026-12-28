import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaArrowDown,
  FaArrowUpRightFromSquare,
  FaEnvelope,
  FaPhone,
  FaLinkedinIn,
  FaWindows,
  FaNetworkWired,
  FaDesktop,
  FaShieldHalved,
  FaLinux,
  FaMicrosoft,
  FaWrench,
  FaLocationDot,
  FaWhatsapp,
} from "react-icons/fa6";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const currentYear = new Date().getFullYear();

const jobs = [
  {
    date: "Dec 2026 — Present",
    role: "Cloud & Infrastructure Architect",
    company: "Redbrick Offices",
    place: "Navi Mumbai",
    text: "Supporting scalable IT infrastructure across cloud and hybrid environments, system architecture and endpoint solutions.",
    tags: ["Infrastructure", "System design", "Endpoints", "Cloud"],
  },
  {
    date: "Sep 2025 — Nov 2026",
    role: "IT Support Executive",
    company: "Mehrwert Infotech Pvt. Ltd.",
    text: "Diagnosing hardware, software, Windows and network issues while keeping day-to-day IT operations reliable.",
    tags: ["Hardware", "Software", "Windows", "Networking"],
  },
  {
    date: "Mar 2024 — Sep 2025",
    role: "Desktop Support Engineer",
    company: "BP Marine Academy",
    text: "Provided desktop and laptop support, OS installations, Outlook setup, LAN/TCP-IP troubleshooting, backups and academy IT systems.",
    tags: ["Windows", "Ubuntu", "LAN", "Outlook"],
  },
  {
    date: "Mar — May 2019",
    role: "Web Development Intern",
    company: "InfiYug Technologies",
    text: "Built an early foundation in HTML, CSS and web interfaces before developing a focused career in IT support.",
    tags: ["HTML", "CSS", "Web"],
  },
];

const skills = [
  { icon: <FaWindows />, name: "Windows", detail: "7 / 8 / 10 / 11 / Server" },
  { icon: <FaShieldHalved />, name: "Active Directory", detail: "Users, groups & access" },
  { icon: <FaNetworkWired />, name: "Networking", detail: "LAN, TCP/IP, DNS, DHCP" },
  { icon: <FaMicrosoft />, name: "Microsoft 365", detail: "Outlook & Office support" },
  { icon: <FaDesktop />, name: "Endpoints", detail: "PC, laptop & peripherals" },
  { icon: <FaLinux />, name: "Ubuntu", detail: "Install & troubleshoot" },
];

const labs = [
  ["01", "Identity Lab", "Active Directory", "Users → Groups → Policies → Access"],
  ["02", "Network Lab", "TCP/IP Diagnostics", "Device → IP → Gateway → DNS"],
  ["03", "Support Lab", "Desktop Workflow", "Install → Configure → Test → Resolve"],
  ["04", "Automation Lab", "PowerShell", "Command → Script → Test → Automate"],
];

function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reveal-on-load",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.08, ease: "power2.out" }
      );

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 88%" },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="paper" ref={rootRef}>
      <header className="masthead" id="top">
        <a className="wordmark" href="#top" aria-label="Rajeev Singh home">
          <span>RAJEEV</span>
          <strong>SINGH</strong>
        </a>
        <nav className="topnav" aria-label="Primary navigation">
          <a href="#career">Career</a>
          <a href="#skills">Skills</a>
          <a href="#labs">Labs</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          className="edition"
          href="https://wa.me/919324910710"
          target="_blank"
          rel="noreferrer"
          aria-label="Contact Rajeev on WhatsApp"
        >
          <span>NAVI MUMBAI EDITION</span>
          <strong>LET’S TALK <FaArrowUpRightFromSquare /></strong>
        </a>
      </header>

      <main>
        <section className="breaking-strip" aria-label="Availability">
          <span className="breaking-label">AVAILABLE</span>
          <p>IT Support · Desktop Support · Systems &amp; Infrastructure</p>
          <time>Updated {currentYear}</time>
        </section>

        <section className="lead-story">
          <div className="story-copy">
            <div className="kicker reveal-on-load">The profile report / No. 01</div>
            <h1 className="reveal-on-load">
              Making complex
              <em>systems feel</em>
              simple.
            </h1>
            <div className="dek reveal-on-load">
              <p>
                <strong>Rajeev Singh</strong> is a desktop support and IT operations professional
                based in Navi Mumbai, focused on dependable fixes for the people and systems
                behind everyday work.
              </p>
              <a href="#career">Read the career report <FaArrowDown /></a>
            </div>
          </div>

          <aside className="portrait-panel reveal-on-load" aria-label="Profile summary">
            <div className="portrait-index">
              <span>RS</span>
              <span>01 / 2026</span>
            </div>
            <div className="portrait-mark">
              <FaWrench />
              <span>DESKTOP<br />SUPPORT</span>
            </div>
            <dl>
              <div><dt>Role</dt><dd>IT Support Engineer</dd></div>
              <div><dt>Location</dt><dd>Navi Mumbai, MH</dd></div>
              <div><dt>Experience</dt><dd>Desktop &amp; Systems</dd></div>
            </dl>
          </aside>
        </section>

        <section className="briefing-bar">
          <div><span>01</span><strong>Desktop support</strong></div>
          <div><span>02</span><strong>Windows environments</strong></div>
          <div><span>03</span><strong>Network diagnostics</strong></div>
          <div><span>04</span><strong>Reliable infrastructure</strong></div>
        </section>

        <section className="career-section" id="career">
          <header className="section-rule reveal">
            <span>Career chronology</span>
            <strong>02 / 06</strong>
          </header>
          <div className="career-heading reveal">
            <h2>From front-line<br /><em>support to systems.</em></h2>
            <p>A practical career built through real workplace issues, users, endpoints and growing infrastructure responsibility.</p>
          </div>

          <div className="timeline">
            {jobs.map((job, index) => (
              <article className={`job-row reveal ${index === 0 ? "job-current" : ""}`} key={job.company}>
                <div className="job-date">
                  <span>{job.date}</span>
                  {index === 0 && <b>Current</b>}
                </div>
                <div className="job-main">
                  <h3>{job.role}</h3>
                  <h4>{job.company}</h4>
                  {job.place && <span className="job-place"><FaLocationDot /> {job.place}</span>}
                  <p>{job.text}</p>
                </div>
                <div className="job-tags">
                  {job.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-section" id="skills">
          <header className="section-rule reveal">
            <span>Field guide</span>
            <strong>03 / 06</strong>
          </header>
          <div className="skills-layout">
            <div className="skills-heading reveal">
              <span className="vertical-label">Capabilities</span>
              <h2>The working<br /><em>toolkit.</em></h2>
            </div>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <article className="skill-card reveal" key={skill.name}>
                  <span className="skill-number">0{index + 1}</span>
                  <div className="skill-icon">{skill.icon}</div>
                  <h3>{skill.name}</h3>
                  <p>{skill.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="method-section">
          <div className="method-title reveal">
            <span>Method / 5 steps</span>
            <h2>Every issue has<br />a clear <em>route.</em></h2>
          </div>
          <ol className="method-list">
            {[
              ["Identify", "Listen to the report and reproduce the problem."],
              ["Diagnose", "Separate hardware, software, network and access causes."],
              ["Resolve", "Apply the safest fix and restore service."],
              ["Verify", "Test the result and confirm stability."],
              ["Document", "Record the useful fix for the next incident."],
            ].map(([title, text], index) => (
              <li className="reveal" key={title}>
                <span>0{index + 1}</span>
                <strong>{title}</strong>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="labs-section" id="labs">
          <header className="section-rule reveal">
            <span>Practice desk</span>
            <strong>04 / 06</strong>
          </header>
          <div className="labs-heading reveal">
            <h2>Field notes &amp;<br /><em>learning labs.</em></h2>
            <p>Hands-on environments used to build depth, document processes and prepare for broader systems responsibility.</p>
          </div>
          <div className="lab-grid">
            {labs.map(([number, kind, title, flow]) => (
              <article className="lab-card reveal" key={number}>
                <div className="lab-meta"><span>{kind}</span><b>{number}</b></div>
                <h3>{title}</h3>
                <p>{flow}</p>
                <span className="lab-status">Lab / learning</span>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-mark reveal">
            <span>OPEN</span>
            <strong>FOR<br />WORK</strong>
          </div>
          <div className="contact-copy reveal">
            <span>Final note / 05 / 06</span>
            <h2>Let’s keep<br /><em>the work moving.</em></h2>
            <p>
              Available for IT Support, Desktop Support and System Administration opportunities
              in Navi Mumbai and the wider Mumbai region.
            </p>
          </div>
          <div className="contact-links reveal">
            <a href="mailto:rajivssingh810@gmail.com">
              <FaEnvelope /><span><b>Email</b>rajivssingh810@gmail.com</span><FaArrowUpRightFromSquare />
            </a>
            <a href="tel:+919324910710">
              <FaPhone /><span><b>Phone</b>+91 93249 10710</span><FaArrowUpRightFromSquare />
            </a>
            <a className="whatsapp-link" href="https://wa.me/919324910710" target="_blank" rel="noreferrer">
              <FaWhatsapp /><span><b>WhatsApp</b>Message Rajeev directly</span><FaArrowUpRightFromSquare />
            </a>
            <a href="https://www.linkedin.com/in/rajeev-singh-06915137a" target="_blank" rel="noreferrer">
              <FaLinkedinIn /><span><b>LinkedIn</b>/in/rajeev-singh-06915137a</span><FaArrowUpRightFromSquare />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <strong>RAJEEV SINGH</strong>
        <span>IT Support Engineer · Navi Mumbai</span>
        <span>© {currentYear}</span>
      </footer>
    </div>
  );
}

export default App;
