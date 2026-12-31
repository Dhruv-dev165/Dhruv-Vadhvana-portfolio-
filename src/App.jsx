import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Sparkles, Search, Layers3, ExternalLink, ArrowRight, Download, Globe2, Zap } from 'lucide-react';

const projects = [
 { name:'CineVault', type:'Full-stack entertainment platform', desc:'A cinematic discovery experience with a modern interface and a persistent backend.', tags:['React','Node.js','MongoDB'], url:'https://cinevault-48sj.onrender.com/', number:'01', tone:'violet', icon:Layers3 },
 { name:'PayTrack AI', type:'SaaS · Fintech', desc:'A smarter way to manage invoices, payment reminders, customers and cash flow.', tags:['React','AI','MongoDB'], url:'https://github.com/Dhruv-dev165/PayTrack-AI', number:'02', tone:'blue', icon:Zap },
 { name:'WorldDrive', type:'Interactive · Exploration', desc:'An ambitious driving and city-exploration game concept built for mobile and desktop.', tags:['Web','Maps','Game'], url:'https://github.com/Dhruv-dev165/WorldDrive', number:'03', tone:'orange', icon:Globe2 },
 { name:'Football Pro 2027', type:'Browser game', desc:'A football game project focused on immersive play and a clean game experience.', tags:['Game','JavaScript','UI'], url:'https://github.com/Dhruv-dev165/Football-Pro-2027', number:'04', tone:'green', icon:Code2 }
];
const reveal={hidden:{opacity:0,y:28},show:{opacity:1,y:0,transition:{duration:.65,ease:[.22,1,.36,1]}}};
function App(){
 const [menu,setMenu]=useState(false);
 const nav=['About','Services','Work','Skills','Contact'];
 return <div className="site">
  <div className="noise"/>
  <header className="nav wrap"><a className="brand" href="#home"><span className="brand-mark">D.</span><span>DH RUV<span className="brand-dot">.</span></span></a>
   <nav className={menu?'nav-links open':'nav-links'}>{nav.map(n=><a key={n} href={'#'+n.toLowerCase()} onClick={()=>setMenu(false)}>{n}</a>)}<a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a></nav>
   <button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
  </header>
  <main>
   <section className="hero wrap" id="home">
    <div className="hero-copy"><motion.div initial="hidden" animate="show" variants={reveal} className="eyebrow"><span className="status-dot"/> AVAILABLE FOR SELECT PROJECTS <span className="eyebrow-line"/></motion.div>
     <motion.h1 initial="hidden" animate="show" variants={{hidden:{opacity:0,y:35},show:{opacity:1,y:0,transition:{delay:.12,duration:.8}}}}>I build digital<br/>experiences that<br/><span className="gradient-text">move ideas forward.</span></motion.h1>
     <motion.p className="hero-sub" initial="hidden" animate="show" variants={{hidden:{opacity:0},show:{opacity:1,transition:{delay:.35}}}}>I'm <b>Dhruv Vadhvana</b> — a Web Developer & AI Automation enthusiast crafting purposeful websites, useful products and seamless digital experiences.</motion.p>
     <motion.div className="hero-actions" initial="hidden" animate="show" variants={{hidden:{opacity:0,y:12},show:{opacity:1,y:0,transition:{delay:.48}}}}><a className="btn primary" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="text-link" href="#contact">Get in touch <ArrowRight size={16}/></a></motion.div>
     <motion.div className="hero-meta" initial="hidden" animate="show" variants={reveal}><span><span className="meta-line"/> BASED IN INDIA</span><span>WEB DEVELOPMENT · AI AUTOMATION · SEO</span></motion.div>
    </div>
    <motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.2}}>
      <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="visual-glow"/>
      <div className="portrait-frame"><img src="https://avatars.githubusercontent.com/u/178738381?v=4" alt="Dhruv Vadhvana profile" /><div className="portrait-overlay"/></div>
      <div className="floating-card card-top"><Sparkles size={16}/><span>Ideas into reality</span></div>
      <div className="floating-card card-bottom"><span className="mini-bars"><i/><i/><i/><i/></span><span>Creative developer</span></div>
      <div className="visual-caption">CREATIVITY MEETS TECHNOLOGY <span>✳</span></div>
    </motion.div>
    <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
   </section>
   <section className="ticker"><div className="ticker-track">{Array.from({length:2}).map((_,i)=><span key={i}>DESIGN <b>✳</b> DEVELOP <b>✳</b> AUTOMATE <b>✳</b> INNOVATE <b>✳</b> BUILD WITH PURPOSE <b>✳</b></span>)}</div></section>
   <section className="section wrap" id="about"><motion.div className="section-head" initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}><span className="kicker">01 / ABOUT ME</span><span className="section-note">A little introduction</span></motion.div>
    <div className="about-grid"><motion.h2 initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}>Curious mind.<br/><span className="muted">Builder's mindset.</span></motion.h2><motion.div className="about-copy" initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}><p className="lead">I turn complex ideas into simple, useful and memorable digital experiences.</p><p>My focus is on building modern websites, exploring AI-powered automation and creating products that solve real problems. I care about the details — from the first impression to the last interaction.</p><div className="facts"><div><strong>04+</strong><span>PROJECT CONCEPTS</span></div><div><strong>03</strong><span>CORE FOCUS AREAS</span></div><div><strong>∞</strong><span>IDEAS TO EXPLORE</span></div></div></motion.div></div>
   </section>
   <section className="section services-section" id="services"><div className="wrap"><div className="section-head"><span className="kicker">02 / WHAT I DO</span><span className="section-note">Turning needs into solutions</span></div><h2 className="section-title">Services built around<br/><span className="muted">your next big idea.</span></h2><div className="service-grid">
    {[{n:'01',icon:Code2,title:'Website Development',desc:'Responsive, fast and polished websites designed to turn visitors into customers.'},{n:'02',icon:Sparkles,title:'AI & Automation',desc:'Practical AI-powered workflows that reduce repetitive work and unlock new possibilities.'},{n:'03',icon:Search,title:'SEO & Optimization',desc:'Thoughtful on-page SEO and performance improvements to help your website get discovered.'}].map((s,i)=><motion.article className="service-card" key={s.n} initial="hidden" whileInView="show" viewport={{once:true}} variants={{...reveal,show:{...reveal.show,transition:{delay:i*.12,duration:.6}}}}><div className="service-top"><span>{s.n} / SERVICE</span><s.icon size={22}/></div><h3>{s.title}</h3><p>{s.desc}</p><div className="service-arrow"><ArrowUpRight size={18}/></div></motion.article>)}
   </div></div></section>
   <section className="section wrap" id="work"><div className="section-head"><span className="kicker">03 / SELECTED WORK</span><span className="section-note">A few things I've been building</span></div><div className="work-heading"><h2 className="section-title">Ideas in <span className="gradient-text">action.</span></h2><a className="text-link" href="https://github.com/Dhruv-dev165" target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={16}/></a></div>
    <div className="project-grid">{projects.map((p,i)=><motion.a className={'project-card '+p.tone} href={p.url} target="_blank" rel="noreferrer" key={p.name} initial="hidden" whileInView="show" viewport={{once:true}} variants={{...reveal,show:{...reveal.show,transition:{delay:i*.1}}}}><div className="project-art"><span className="project-number">{p.number} / 04</span><div className="project-symbol"><p.icon size={54} strokeWidth={1.1}/></div><span className="project-open"><ArrowUpRight size={19}/></span><span className="art-word">{p.name.split(' ')[0]}</span></div><div className="project-info"><div><span className="project-type">{p.type}</span><h3>{p.name}</h3></div><ExternalLink size={17}/></div><p className="project-desc">{p.desc}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></motion.a>)}</div>
   </section>
   <section className="skills-section" id="skills"><div className="wrap"><div className="section-head"><span className="kicker">04 / TOOLKIT</span><span className="section-note">Tools I use to bring ideas to life</span></div><div className="skills-layout"><h2 className="section-title">The craft is<br/><span className="muted">always evolving.</span></h2><div className="skill-list">{[['Frontend','React · JavaScript · HTML · CSS'],['Backend & Data','Node.js · Express · MongoDB'],['Design & Experience','Responsive UI · UX thinking · Motion'],['Growth','SEO · Website optimization'],['AI & Workflow','AI tools · Automation · Integrations']].map((s,i)=><div className="skill-row" key={s[0]}><span>0{i+1}</span><b>{s[0]}</b><p>{s[1]}</p><ArrowUpRight size={16}/></div>)}</div></div></div></section>
   <section className="contact-section wrap" id="contact"><div className="contact-panel"><div className="contact-orb"/><span className="kicker">05 / HAVE A PROJECT IN MIND?</span><h2>Let's make<br/><span className="gradient-text">something great.</span></h2><p>Have an idea, a challenge, or just want to connect? My inbox is open.</p><a className="btn primary" href="mailto:hello@dhruvvadhvana.com">Start a conversation <ArrowUpRight size={17}/></a><div className="contact-foot"><span>LET'S BUILD WHAT'S NEXT.</span><span>INDIA · WORKING WORLDWIDE</span></div></div></section>
  </main>
  <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">D.</span><span>DHRUV VADHVANA<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} Dhruv Vadhvana. Crafted with intention.</span><div className="socials"><a href="https://github.com/Dhruv-dev165" aria-label="GitHub"><Github size={18}/></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin size={18}/></a><a href="mailto:hello@dhruvvadhvana.com" aria-label="Email"><Mail size={18}/></a></div></footer>
 </div>
}
export default App;