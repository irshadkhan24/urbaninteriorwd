import React, { useEffect, useState } from "react";
import {
  ArrowUpRight, ArrowRight, Menu, X, Instagram, Facebook, Linkedin,
  MoveUpRight, Check, Sparkles, ChevronDown
} from "lucide-react";

const photos = {
  hero: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90",
  about: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=85",
  p1: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1300&q=85",
  p2: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1300&q=85",
  p3: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1300&q=85",
  p4: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1300&q=85",
  detail: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1500&q=85"
};
const projects = [
  { n:"01", title:"The Olive Residence", type:"RESIDENTIAL · BANDRA", year:"2025", img:photos.p1, size:"tall" },
  { n:"02", title:"A Quiet Kind of Luxury", type:"RESIDENTIAL · POWAI", year:"2025", img:photos.p2, size:"" },
  { n:"03", title:"The Sunday House", type:"RESIDENTIAL · JUHU", year:"2024", img:photos.p3, size:"" },
  { n:"04", title:"Form & Function", type:"WORKSPACE · ANDHERI", year:"2024", img:photos.p4, size:"tall" }
];
const services = [
  ["01","Residential Interiors","Warm, personal homes designed around the way you live."],
  ["02","Commercial Spaces","Distinctive offices, studios and retail spaces that work beautifully."],
  ["03","Renovation & Makeovers","Thoughtful transformations that give existing spaces a new life."],
  ["04","Turnkey Projects","One considered journey, from the first sketch to the final styling."]
];

export default function App() {
  const [menuOpen,setMenuOpen] = useState(false);
  const [sent,setSent] = useState(false);
  const [scrolled,setScrolled] = useState(false);
  useEffect(()=>{
    const onScroll=()=>setScrolled(window.scrollY>24);
    window.addEventListener("scroll",onScroll,{passive:true});
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add("is-visible");observer.unobserve(e.target);}
    }),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
    document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
    return ()=>{window.removeEventListener("scroll",onScroll);observer.disconnect();};
  },[]);
  const close=()=>setMenuOpen(false);
  const submit=e=>{e.preventDefault();setSent(true);};
  return <div className="site-shell">
    <header className={`header ${scrolled?"header-scrolled":""}`}>
      <a className="brand" href="#home" onClick={close}><span className="brand-symbol">u<span>.</span></span><span className="brand-copy">URBANNEST<small>INTERIORS / DESIGN STUDIO</small></span></a>
      <nav className={menuOpen?"nav nav-open":"nav"}>
        <a href="#home" onClick={close}>Home</a><a href="#studio" onClick={close}>The studio</a><a href="#services" onClick={close}>Services</a><a href="#projects" onClick={close}>Our work</a>
        <a className="nav-contact" href="#contact" onClick={close}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
      <button className="menu-btn" aria-label="Toggle menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow reveal"><span className="eyebrow-dot"/> AN INTERIOR DESIGN STUDIO <i>·</i> MUMBAI, INDIA</div>
          <h1 className="reveal delay-1">A space to<br/><em>call your own.</em></h1>
          <p className="hero-intro reveal delay-2">Thoughtfully designed interiors, made for real life. We bring together timeless materials, quiet details and a feeling that is entirely yours.</p>
          <div className="hero-buttons reveal delay-3"><a className="btn btn-dark" href="#projects">Explore our work <ArrowUpRight size={17}/></a><a className="simple-link" href="#studio">Meet the studio <ArrowRight size={16}/></a></div>
          <div className="hero-bottom-note reveal delay-3"><span/> SPACES THAT SPEAK YOUR LANGUAGE</div>
        </div>
        <div className="hero-art reveal delay-2">
          <div className="hero-photo-wrap"><img src={photos.hero} alt="Elegant contemporary living room designed with natural textures"/></div>
          <div className="hero-photo-label"><span>FEATURED PROJECT / 01</span><b>The Olive Residence</b><small>BANDRA, MUMBAI</small></div>
          <div className="hero-orbit"><span>DESIGN</span><b>WITH</b><i>feeling.</i><Sparkles size={15}/></div>
          <div className="hero-side-caption">FORM · FUNCTION · FEELING</div>
        </div>
        <div className="hero-scroll"><span>SCROLL TO DISCOVER</span><i/></div>
      </section>

      <div className="ticker"><div className="ticker-track">{Array.from({length:4}).map((_,i)=><span key={i}>INTERIORS WITH INTENTION <b>✳</b> SPACES WITH SOUL <b>✳</b> DETAILS THAT MATTER <b>✳</b></span>)}</div></div>

      <section className="studio section" id="studio">
        <div className="section-label reveal">01 <span>/</span> OUR PHILOSOPHY</div>
        <div className="studio-grid">
          <h2 className="reveal">More than<br/>beautiful rooms.<br/><em>Better living.</em></h2>
          <div className="studio-copy reveal delay-1"><span className="tiny-mark">✳</span><p className="studio-lead">A home should feel like you — not like a showroom.</p><p>At UrbanNest, we create spaces that balance beauty with everyday comfort. Every choice, from the larger layout to the smallest finish, is made with purpose and with you in mind.</p><a className="line-link" href="#contact">Let's create your space <ArrowUpRight size={16}/></a></div>
        </div>
        <div className="studio-image reveal"><img src={photos.about} alt="Warm minimalist interior with natural light"/><div className="studio-image-note">A LITTLE MORE YOU, IN EVERY CORNER.</div><div className="image-index">U / 001</div></div>
      </section>

      <section className="services section" id="services">
        <div className="services-head"><div><div className="section-label reveal">02 <span>/</span> WHAT WE DO</div><h2 className="reveal">Designed around<br/><em>your world.</em></h2></div><p className="services-intro reveal delay-1">From a single room refresh to a complete turnkey project, we make every square foot count.</p></div>
        <div className="service-list">{services.map(([n,t,d],i)=><a href="#contact" className="service-item reveal" style={{transitionDelay:`${i*90}ms`}} key={n}><span className="service-num">{n}</span><h3>{t}</h3><p>{d}</p><span className="service-arrow"><ArrowUpRight size={19}/></span></a>)}</div>
      </section>

      <section className="projects section" id="projects">
        <div className="projects-head"><div><div className="section-label reveal">03 <span>/</span> SELECTED PROJECTS</div><h2 className="reveal">Spaces with<br/><em>a story.</em></h2></div><p className="reveal delay-1">A selection of spaces shaped by light, material and the people who call them theirs.</p></div>
        <div className="project-grid">{projects.map((p,i)=><article className={`project-card ${p.size} reveal`} style={{transitionDelay:`${i*100}ms`}} key={p.n}><a className="project-image" href="#contact"><img src={p.img} alt={`${p.title} interior project`}/><span className="project-view">VIEW PROJECT <ArrowUpRight size={15}/></span></a><div className="project-meta"><span>{p.n} / {p.type}</span><span>{p.year}</span></div><h3>{p.title}</h3></article>)}</div>
        <div className="project-bottom"><span>GOOD SPACES ARE NEVER ACCIDENTAL.</span><a href="#contact">Have a project in mind? <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="manifesto"><div className="manifesto-inner reveal"><span className="manifesto-star">✳</span><p>“The best interiors don't ask for attention.<br/>They make you feel <em>at home.</em>”</p><span className="manifesto-by">THE URBANNEST DESIGN PHILOSOPHY</span></div><div className="manifesto-image"><img src={photos.detail} alt="Sophisticated interior materials and furnishings"/></div></section>

      <section className="process section"><div className="section-label reveal">04 <span>/</span> THE JOURNEY</div><div className="process-layout"><h2 className="reveal">From first<br/>thought to<br/><em>final touch.</em></h2><div className="process-list">{[["01","Discover","We listen to your needs, understand your lifestyle and align on the vision."],["02","Design","We shape the layout, mood, materials and details into a cohesive plan."],["03","Create","Our team brings the design to life with care, coordination and craft."],["04","Enjoy","We style the final space and hand over a place that feels like yours."]].map(([n,t,d],i)=><div className="process-row reveal" style={{transitionDelay:`${i*100}ms`}} key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight size={17}/></div>)}</div></div></section>

      <section className="contact section" id="contact"><div className="contact-copy"><div className="section-label reveal">05 <span>/</span> START A CONVERSATION</div><h2 className="reveal">Let's make<br/>room for <em>better.</em></h2><p className="reveal delay-1">Have a home, office or space waiting for a new story? Tell us about it.</p><div className="contact-info reveal delay-2"><a href="mailto:hello@urbannestinteriors.in">hello@urbannestinteriors.in <ArrowUpRight size={15}/></a><a href="tel:+919876543210">+91 98765 43210 <ArrowUpRight size={15}/></a><span>Mumbai, Maharashtra, India</span></div></div>
        <form className="contact-form reveal delay-1" onSubmit={submit}><div className="form-heading">TELL US WHAT YOU HAVE IN MIND <span>✳</span></div><label>Your name<input required placeholder="How should we call you?"/></label><label>Email address<input required type="email" placeholder="you@example.com"/></label><label>I'm interested in<select defaultValue=""><option value="" disabled>Choose a service</option><option>Residential interiors</option><option>Commercial interiors</option><option>Renovation & makeover</option><option>Turnkey project</option><option>Other</option></select></label><label>A little about your project<textarea rows="3" placeholder="Tell us about your space, ideas and timeline..."/></label><button className="btn btn-dark" type="submit">{sent?"Enquiry noted":"Send an enquiry"} {sent?<Check size={17}/>:<ArrowUpRight size={17}/>}</button>{sent&&<p className="form-success">Thank you! This is a frontend demo form. Connect an email service or backend to receive enquiries.</p>}</form>
      </section>
    </main>

    <footer className="footer"><div className="footer-top"><a className="brand footer-brand" href="#home"><span className="brand-symbol">u<span>.</span></span><span className="brand-copy">URBANNEST<small>INTERIORS / DESIGN STUDIO</small></span></a><p>Thoughtful spaces.<br/><em>Meaningful living.</em></p><div className="footer-social"><a href="#contact" aria-label="Instagram"><Instagram/></a><a href="#contact" aria-label="Facebook"><Facebook/></a><a href="#contact" aria-label="LinkedIn"><Linkedin/></a></div></div><div className="footer-bottom"><span>© 2025 URBANNEST INTERIORS · DEMO BRAND</span><a href="#home">BACK TO TOP <MoveUpRight size={14}/></a><span>CONCEPT WEBSITE BY <b>IK TECH</b></span></div></footer>
    <a className="floating-contact" href="#contact">LET'S TALK <ArrowUpRight size={15}/></a>
  </div>;
}
