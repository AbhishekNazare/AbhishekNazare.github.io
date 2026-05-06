import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, OrbitControls } from "@react-three/drei";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  GitBranch,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Rocket,
  Sparkles,
  TerminalSquare,
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "Abhishek Nazare",
  location: "Gainesville, FL",
  headline: "I build reliable backend systems where correctness, concurrency, and failure handling matter.",
  summary:
    "Software Development Engineer with 2.5 years of experience focused on distributed systems, consensus protocols, concurrent processing, event-driven architecture, and interview-ready engineering demos that make complex system behavior visible.",
  email: "anazare@ufl.edu",
  githubUrl: "https://github.com/AbhishekNazare",
  linkedinUrl: "https://www.linkedin.com/in/abhisheknazare",
};

const experience = {
  title: "Software Development Engineer",
  duration: "2.5 years of experience",
  body:
    "I have worked across backend engineering responsibilities that involve building reliable services, improving execution paths, and reasoning through concurrency, data flow, and system behavior. My work has focused on writing maintainable code, handling edge cases carefully, and creating backend systems that stay predictable when workloads, failures, or integration complexity increase.",
};

const education = {
  school: "University of Florida",
  location: "Gainesville, FL",
  body:
    "My time at the University of Florida has strengthened my foundation in computer science, systems thinking, and practical software engineering. It also shaped the direction of my project work toward backend infrastructure, distributed systems, and engineering that is both rigorous and demonstrable.",
};

const projects = [
  {
    name: "RaftKV Studio",
    type: "Distributed key-value store",
    description:
      "An interactive distributed key-value store built around the Raft consensus protocol, with a C++20 core, Python control-plane API, and React/TypeScript observability dashboard.",
    stack: ["C++20", "Raft Consensus", "Python", "React", "TypeScript", "Docker"],
    highlights: [
      "Implemented leader election, quorum replication, follower catch-up, failover handling, snapshots, log compaction, and persistent storage primitives.",
      "Built a deterministic 3-node in-process test harness for no-quorum rejection, committed-state preservation, partition recovery, and snapshot installation.",
      "Created live topology visualization, KV commands, fault injection, event timelines, Dockerized tests, CI, and interview-ready documentation.",
    ],
    link: "https://github.com/AbhishekNazare/raftkv-studio",
  },
  {
    name: "Concurrent Task Processing System",
    type: "Multithreaded backend processing",
    description:
      "A backend processing system focused on concurrent execution, thread safety, reliable task handling, and parallel financial report generation.",
    stack: ["Java", "Multithreading", "Thread Pools", "Async Processing"],
    highlights: [
      "Designed a multithreaded Java processing engine using thread pools and asynchronous task execution.",
      "Used synchronization mechanisms and idempotent task handling to protect shared state.",
      "Reduced race-condition risk under concurrent workloads and improved backend execution reliability.",
    ],
    link: "https://github.com/AbhishekNazare/jobflow",
  },
  {
    name: "Event-Driven Microservices Platform",
    type: "Kafka-based distributed backend",
    description:
      "A distributed backend platform for real-time transaction processing, system notifications, resilient service communication, and fault-tolerant workflows.",
    stack: ["Kafka", "Distributed Systems", "Fault Tolerance", "Microservices"],
    highlights: [
      "Engineered Kafka-based event-driven architecture for reliable inter-service communication.",
      "Designed retry mechanisms, dead-letter queues, and failure handling patterns to prevent state divergence.",
      "Focused on consistency, resilience, and scalable service-to-service communication under failure scenarios.",
    ],
    link: "https://github.com/AbhishekNazare/event-driven-banking-kafka",
  },
];

const strengths = [
  {
    icon: TerminalSquare,
    title: "Correctness Under Failure",
    body: "I design backend behavior around the hard cases: partial failures, retries, concurrency, partitions, and preserving committed state.",
  },
  {
    icon: Layers3,
    title: "Distributed Systems Thinking",
    body: "I care about consensus, replication, event flow, idempotency, observability, and the operational shape of services after deployment.",
  },
  {
    icon: Rocket,
    title: "Demo-Ready Execution",
    body: "I turn complex backend systems into understandable demos with dashboards, test harnesses, documentation, and clean project structure.",
  },
];

function DistributedSystemModel() {
  const group = useRef();
  const chip = useRef();
  const packetRing = useRef();
  const serviceNodes = useMemo(
    () => [
      [-2.15, 0.82, 0.1],
      [-1.85, -0.72, -0.2],
      [1.85, 0.78, -0.15],
      [2.18, -0.66, 0.18],
      [0, 1.55, -0.08],
      [0, -1.48, 0.12],
    ],
    [],
  );
  const traceSegments = useMemo(
    () =>
      serviceNodes.map((node) => [
        [0, 0, 0],
        [node[0] * 0.45, node[1] * 0.45, node[2]],
        node,
      ]),
    [serviceNodes],
  );
  const pins = useMemo(() => {
    const values = [];
    for (let i = 0; i < 9; i += 1) {
      const offset = -0.8 + i * 0.2;
      values.push([offset, 1.06, 0], [offset, -1.06, 0], [1.06, offset, 0], [-1.06, offset, 0]);
    }
    return values;
  }, []);
  const packets = useMemo(
    () =>
      Array.from({ length: 10 }, (_, index) => {
        const angle = (index / 10) * Math.PI * 2;
        return [Math.cos(angle) * 1.78, Math.sin(angle) * 1.78, Math.sin(index) * 0.18];
      }),
    [],
  );

  useFrame((state, delta) => {
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.28) * 0.08;
    chip.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.42) * 0.08;
    packetRing.current.rotation.z -= delta * 0.58;
  });

  return (
    <group ref={group} position={[0.28, 0, 0]} rotation={[0.16, -0.18, 0.05]}>
      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.2}>
        <mesh ref={chip} position={[0, 0, 0]}>
          <boxGeometry args={[1.55, 1.55, 0.18]} />
          <meshPhysicalMaterial
            color="#15213f"
            emissive="#1527a8"
            emissiveIntensity={0.22}
            roughness={0.22}
            metalness={0.58}
            clearcoat={0.8}
          />
        </mesh>
        <mesh position={[0, 0, 0.13]}>
          <boxGeometry args={[0.78, 0.78, 0.08]} />
          <meshStandardMaterial color="#0d1228" emissive="#00e5ff" emissiveIntensity={0.38} />
        </mesh>
        <mesh position={[0, 0, 0.19]}>
          <boxGeometry args={[0.48, 0.08, 0.04]} />
          <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={1.1} />
        </mesh>
        <mesh position={[0, 0.18, 0.19]}>
          <boxGeometry args={[0.56, 0.055, 0.04]} />
          <meshStandardMaterial color="#ff4fd8" emissive="#ff4fd8" emissiveIntensity={1.05} />
        </mesh>
        <mesh position={[0, -0.18, 0.19]}>
          <boxGeometry args={[0.34, 0.055, 0.04]} />
          <meshStandardMaterial color="#ffe66d" emissive="#ffe66d" emissiveIntensity={0.95} />
        </mesh>

        {pins.map((position, index) => {
          const isHorizontal = Math.abs(position[1]) > 1;
          return (
            <mesh key={`${position.join("-")}-${index}`} position={position}>
              <boxGeometry args={isHorizontal ? [0.085, 0.28, 0.055] : [0.28, 0.085, 0.055]} />
              <meshStandardMaterial color="#9af7ff" emissive="#00a6ff" emissiveIntensity={0.45} />
            </mesh>
          );
        })}

        {traceSegments.map((points, index) => (
          <Line
            key={points.flat().join("-")}
            points={points}
            color={index % 3 === 0 ? "#00e5ff" : index % 3 === 1 ? "#ff4fd8" : "#ffe66d"}
            lineWidth={2}
            transparent
            opacity={0.62}
          />
        ))}

        {serviceNodes.map((position, index) => (
          <group key={position.join("-")} position={position}>
            <mesh>
              <boxGeometry args={index < 4 ? [0.48, 0.62, 0.28] : [0.64, 0.34, 0.24]} />
              <meshStandardMaterial
                color="#111b36"
                roughness={0.28}
                metalness={0.45}
                emissive={index % 3 === 0 ? "#00a6ff" : index % 3 === 1 ? "#8f2cff" : "#b88700"}
                emissiveIntensity={0.35}
              />
            </mesh>
            {[0.16, 0, -0.16].map((y, stripeIndex) => (
              <mesh key={y} position={[0, y, 0.16]}>
                <boxGeometry args={[index < 4 ? 0.3 : 0.42, 0.028, 0.02]} />
                <meshStandardMaterial
                  color={stripeIndex === 0 ? "#00e5ff" : stripeIndex === 1 ? "#ff4fd8" : "#ffe66d"}
                  emissive={stripeIndex === 0 ? "#00e5ff" : stripeIndex === 1 ? "#ff4fd8" : "#ffe66d"}
                  emissiveIntensity={0.9}
                />
              </mesh>
            ))}
          </group>
        ))}

        <group ref={packetRing}>
          {packets.map((position, index) => (
            <mesh key={position.join("-")} position={position}>
              <boxGeometry args={[0.12, 0.12, 0.12]} />
              <meshStandardMaterial
                color={index % 2 === 0 ? "#00e5ff" : "#ff4fd8"}
                emissive={index % 2 === 0 ? "#00e5ff" : "#ff4fd8"}
                emissiveIntensity={0.75}
              />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
}

function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0.25, 6.2], fov: 40 }} dpr={[1, 1.8]}>
      <color attach="background" args={["#090a16"]} />
      <ambientLight intensity={0.9} />
      <pointLight position={[3.5, 3.2, 4]} intensity={28} color="#9af7ff" />
      <pointLight position={[-3.4, -1.6, 3]} intensity={20} color="#ff4fd8" />
      <pointLight position={[0, 3.6, -3]} intensity={12} color="#ffe66d" />
      <Suspense fallback={null}>
        <DistributedSystemModel />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.28} />
    </Canvas>
  );
}

function Reveal({ as: Tag = "section", className = "", children, ...props }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -70px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`${className} reveal ${isVisible ? "is-visible" : ""}`} {...props}>
      {children}
    </Tag>
  );
}

function App() {
  const [activeProject, setActiveProject] = useState(0);
  const selectedProject = projects[activeProject];

  return (
    <main>
      <section className="hero" id="top">
        <div className="hero__scene" aria-hidden="true">
          <HeroScene />
        </div>
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#top">
            <span className="brand__mark">AN</span>
            <span>{profile.name}</span>
          </a>
          <div className="nav__links">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
        <div className="hero__content">
          <div className="hero__copy">
            <h1>{profile.name}</h1>
            <p className="hero__headline">{profile.headline}</p>
            <p className="hero__summary">{profile.summary}</p>
            <div className="hero__actions">
              <a className="button button--primary" href={`mailto:${profile.email}`}>
                <Mail size={18} /> Contact
              </a>
              <a className="button button--secondary" href={profile.githubUrl}>
                <GitBranch size={18} /> GitHub
              </a>
              <a className="button button--secondary" href={profile.linkedinUrl}>
                <BriefcaseBusiness size={18} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      <Reveal className="section profile-section" id="experience">
        <div className="section__intro">
          <p className="eyebrow">
            <TerminalSquare size={16} /> Work experience
          </p>
          <h2>Practical backend experience across reliable service development.</h2>
        </div>
        <div className="profile-grid profile-grid--single">
          <article className="profile-card">
            <div className="profile-card__icon">
              <BriefcaseBusiness size={24} />
            </div>
            <p className="project-kicker">{experience.duration}</p>
            <h3>{experience.title}</h3>
            <p>{experience.body}</p>
          </article>
        </div>
      </Reveal>

      <Reveal className="section work" id="work">
        <div className="section__intro">
          <p className="eyebrow">
            <BriefcaseBusiness size={16} /> Selected work
          </p>
          <h2>Backend projects built around correctness, resilience, and scale.</h2>
        </div>
        <div className="project-shell">
          <div className="project-tabs" role="tablist" aria-label="Featured projects">
            {projects.map((project, index) => (
              <button
                className={activeProject === index ? "project-tab is-active" : "project-tab"}
                key={project.name}
                onClick={() => setActiveProject(index)}
                type="button"
              >
                <span>{project.name}</span>
                <small>{project.type}</small>
              </button>
            ))}
          </div>
          <article className="project-detail">
            <div>
              <p className="project-kicker">{selectedProject.type}</p>
              <h3>{selectedProject.name}</h3>
              <p>{selectedProject.description}</p>
              <ul className="project-highlights">
                {selectedProject.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
            <div className="stack-list">
              {selectedProject.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <a className="text-link" href={selectedProject.link}>
              View project <ArrowUpRight size={17} />
            </a>
          </article>
        </div>
      </Reveal>

      <Reveal className="section strengths" id="skills">
        <div className="section__intro">
          <p className="eyebrow">
            <Sparkles size={16} /> How I work
          </p>
          <h2>Professional backend engineering with a systems-first mindset.</h2>
        </div>
        <div className="strength-grid">
          {strengths.map((item) => {
            const Icon = item.icon;
            return (
              <article className="strength-card" key={item.title}>
                <Icon size={26} />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            );
          })}
        </div>
      </Reveal>

      <Reveal className="section education-section" id="education">
        <div className="section__intro">
          <p className="eyebrow">
            <GraduationCap size={16} /> Education
          </p>
          <h2>University of Florida</h2>
        </div>
        <article className="profile-card education-card">
          <div className="profile-card__icon">
            <GraduationCap size={24} />
          </div>
          <p className="project-kicker">{education.location}</p>
          <h3>{education.school}</h3>
          <p>{education.body}</p>
        </article>
      </Reveal>

      <Reveal className="contact" id="contact">
        <div className="contact__copy">
          <p className="eyebrow">
            <Code2 size={16} /> Let's connect
          </p>
          <h2>Let’s build reliable systems together.</h2>
          <p>
            I’m open to backend and distributed systems roles where I can contribute to
            dependable services, thoughtful architecture, and engineering teams that care about
            correctness.
          </p>
          <div className="contact-details" aria-label="Contact details">
            <span>{profile.name}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span>
              <MapPin size={16} /> {profile.location}
            </span>
          </div>
        </div>
        <div className="contact__actions">
          <a className="icon-link" href={`mailto:${profile.email}`} aria-label="Email">
            <Mail />
          </a>
          <a className="icon-link" href={profile.githubUrl} aria-label="GitHub">
            <GitBranch />
          </a>
          <a className="icon-link" href={profile.linkedinUrl} aria-label="LinkedIn">
            <BriefcaseBusiness />
          </a>
        </div>
      </Reveal>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
