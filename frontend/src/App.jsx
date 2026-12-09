import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

const products = [
  { id:'arrow', name:'Arrow Out!', eyebrow:'LOGIC PUZZLE · BROWSER GAME', desc:'Read the paths, plan each move and clear the board. A minimalist puzzle built for satisfying, focused play.', href:'/arrowout/', tags:['1,000 levels','Offline PWA'], featured:true, tone:'violet', art:'arrows', guideLinks:[{href:'/arrowout/guide/',label:'How to play'},{href:'/arrowout/strategy.html',label:'Strategy tips'}] },
  { id:'sarkari', name:'Sarkari Sarthi', eyebrow:'CAREER INFORMATION · INDIA', desc:'Explore recruitment notices, admit cards and results with source references and verification context.', href:'/sarkari-sarthi/', tags:['Source-linked','India focused'], socialLinks:[{label:'WhatsApp Channel',href:'https://whatsapp.com/channel/0029VbE1ulAAjPXQZiUbbu1Z'},{label:'Telegram',href:'https://t.me/SarkariSarthi'}], featured:true, tone:'blue', art:'career' },
  { id:'crystal', name:'Crystal Quest', eyebrow:'FANTASY MATCH-3 ADVENTURE', desc:'Match glowing gems, discover combinations and travel through a handcrafted fantasy campaign.', href:'/crystalquest/', tags:['27 story levels','3 regions'], tone:'purple', art:'gems', guideLinks:[{href:'/crystalquest/guide/',label:'Match-3 guide'},{href:'/crystalquest/strategy.html',label:'Level strategy'}] },
  { id:'pika', name:'PikaNews', eyebrow:'PUBLISHER-ATTRIBUTED NEWS', desc:'Discover stories across technology, gaming, business, sports and entertainment, then visit the original publisher.', href:'/pikanews/', tags:['Topic discovery','Publisher links'], socialLinks:[{label:'WhatsApp Channel',href:'https://whatsapp.com/channel/0029Vb5zVwjICVfnQ95zT10F'}], tone:'orange', art:'news' },
  { id:'ai', name:'GoGo AI Intelligence', eyebrow:'GLOBAL AI NEWS · MODELS · RESEARCH', desc:'Follow global AI launches, model comparisons, open-source tools, research papers and industry developments with source-linked daily updates.', href:'/ai/', tags:['Daily updates','Model comparisons','Global coverage'], tone:'teal', art:'news' },
  { id:'gta6', name:'GTA 6 Guide', eyebrow:'OPEN-WORLD ACTION · GAME GUIDE', desc:'Explore Vice City and Leonida with an independent guide to launch details, map resources and gameplay updates.', href:'/gta6/', tags:['PS5 & Xbox Series X|S','Guide & updates'], tone:'gta', art:'none' }
];

function Icon({name,size=20}) {
  const paths = {
    arrow:<><path d="M7 17 17 7M7 7h10v10"/></>,
    sun:<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></>,
    moon:<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>,
    user:<><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></>,
    check:<><path d="m5 12 4 4L19 6"/></>,
    spark:<><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z"/></>
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name] || paths.spark}</svg>;
}
const ThemeContext = createContext(null);
function ThemeProvider({children}) {
  const [theme,setTheme] = useState(() => typeof document !== 'undefined' && document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('gogo-theme', theme); } catch (_) {}
  },[theme]);
  return <ThemeContext.Provider value={{theme,setTheme}}>{children}</ThemeContext.Provider>;
}
function useTheme() { return useContext(ThemeContext); }
function Navbar() {
  const {theme,setTheme} = useTheme();
  const [open,setOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const close = () => {
    setOpen(false);
    menuButtonRef.current?.focus();
  };
  useEffect(() => {
    if (!open) return;
    const mobileQuery = window.matchMedia('(max-width: 800px)');
    if (!mobileQuery.matches) {
      setOpen(false);
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = event => {
      if (event.key === 'Escape') close();
    };
    const onBreakpointChange = event => {
      if (!event.matches) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    mobileQuery.addEventListener('change', onBreakpointChange);
    return () => {
      document.removeEventListener('keydown', onKey);
      mobileQuery.removeEventListener('change', onBreakpointChange);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);
  return <>
    <header className="site-nav">
      <div className="nav-inner">
        <a className="brand" href="/" aria-label="GoGo Company home"><span className="brand-mark">G<span>.</span></span><span>GoGo <b>Company</b></span></a>
        <button ref={menuButtonRef} className="mobile-menu" type="button" aria-expanded={open} aria-controls="primary-nav" onClick={()=>setOpen(!open)} aria-label={open?'Close navigation':'Open navigation'}><span/><span/><span/></button>
        <nav id="primary-nav" className={open?'nav-links is-open':'nav-links'} aria-label="Primary navigation">
          <a href="#products" onClick={close}>Products</a><a href="/ai/" onClick={close}>AI Intelligence</a><a href="/about/" onClick={close}>About</a><a href="/contact/" onClick={close}>Contact</a>
        </nav>
        <div className="nav-actions">
          <button className="icon-button" type="button" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' theme'}><Icon name={theme==='dark'?'sun':'moon'}/></button>
          <button className="account-pill" type="button" data-gogo-open-account="true"><Icon name="user" size={17}/> <span>GoGo Account</span></button>
        </div>
      </div>
    </header>
    {open ? <button className="nav-backdrop" type="button" aria-label="Close navigation menu" onClick={close}/> : null}
  </>;
}
function ArrowArt(){return <div className="art-board arrows-art" aria-hidden="true"><span>↗</span><span>↘</span><span>↖</span><span>↗</span><span>↙</span><span>↘</span><i/><i/></div>}
function CareerArt(){return <div className="art-board career-art" aria-hidden="true"><div className="paper"><b>CAREER UPDATE</b><i/><i/><i/><span>✓ VERIFIED SOURCE</span></div><div className="orbit-dot"/></div>}
function GemArt(){return <div className="art-board gem-art" aria-hidden="true"><i>✦</i><i>◆</i><i>✧</i><i>◆</i><i>✦</i></div>}
function NewsArt(){return <div className="art-board news-art" aria-hidden="true"><i/><i/><i/><i/><b>LIVE</b></div>}
function ProductTile({item}) {
 const Art = item.art==='arrows'?ArrowArt:item.art==='career'?CareerArt:item.art==='gems'?GemArt:item.art==='none'?null:NewsArt;
 return <article className={'product-tile '+(item.featured?'featured ':'')+'tone-'+item.tone}>
  <div className="tile-copy"><span className="eyebrow">{item.eyebrow}</span><h3>{item.name}</h3><p>{item.desc}</p><div className="tag-row">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div><a className="text-link" href={item.href}>{item.featured?'Explore':'Discover'} {item.name}<Icon name="arrow" size={16}/></a>{item.guideLinks?.length ? <nav className="tile-guide-links" aria-label={item.name+' game guides'}>{item.guideLinks.map(link=><a key={link.href} href={link.href}>{link.label}<Icon name="arrow" size={12}/></a>)}</nav> : null}{item.socialLinks?.length ? <nav className="tile-social-links" aria-label={item.name+' social channels'}>{item.socialLinks.map(link=><a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<Icon name="arrow" size={12}/></a>)}</nav> : null}</div>
  {Art ? <Art/> : null}
 </article>;
}
function BentoProductGrid() {
 return <section className="section-shell products-section" id="products" aria-labelledby="products-title">
  <div className="section-heading"><div><span className="eyebrow">THE GoGo ECOSYSTEM</span><h2 id="products-title">Six destinations to <em>explore.</em></h2></div><p>Pick a destination. Each product has its own purpose, experience and support.</p></div>
  <div className="bento-grid">{products.map(item=><ProductTile key={item.id} item={item}/>)}<article className="account-tile"><span className="account-icon"><Icon name="user" size={24}/></span><div><span className="eyebrow">ONE ACCOUNT · YOUR CHOICE</span><h3>GoGo Account &amp; Cloud Save</h3><p>Optional sign-in to sync supported game progress across your devices. Guest play remains available.</p><button type="button" data-gogo-open-account="true" className="text-link">Explore account <Icon name="arrow" size={16}/></button></div></article></div>
 </section>;
}
function HeroSection() {
 return <section className="hero-section"><div className="hero-grid-bg"/><div className="hero-inner section-shell"><div className="hero-copy"><span className="hero-kicker"><i/> INDEPENDENT DIGITAL STUDIO · INDIA</span><h1>GoGo Company: Browser Games, AI &amp; Digital Media</h1><p>Play original browser games, explore practical career information, discover AI resources and read publisher-attributed stories — all in one place.</p><div className="hero-ctas"><a className="button button-primary" href="#products">Explore products <Icon name="arrow"/></a><a className="button button-secondary" href="/about/">Meet GoGo Company</a></div><div className="hero-points"><span><Icon name="check" size={16}/> Made for real screens</span><span><Icon name="check" size={16}/> Clear source attribution</span></div><nav className="hero-product-pills" aria-label="Quick product links"><a href="/arrowout/">Arrow Out!</a><a href="/crystalquest/">Crystal Quest</a><a href="/free-online-games/">Free Online Games</a><a href="/arrowout/guide/">Arrow Out! Guide</a><a href="/crystalquest/guide/">Crystal Quest Guide</a><a href="/sarkari-sarthi/">Sarkari Sarthi</a><a href="/pikanews/">PikaNews</a><a href="/ai/">AI Intelligence</a><a href="/gta6/">GTA 6</a></nav></div><div className="hero-visual" aria-hidden="true"><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/><div className="visual-core"><span className="brand-mark">G<span>.</span></span><b>ONE HOME</b><small>SIX DESTINATIONS</small></div><span className="orbit-chip chip-a">01 · PLAY</span><span className="orbit-chip chip-b">02 · PREPARE</span><span className="orbit-chip chip-c">03 · DISCOVER</span><span className="orbit-chip chip-d">04 · EXPLORE</span></div></div></section>;
}
function WhyGoGo(){const values=[['01','Useful by design','Clear journeys and practical details without unnecessary friction.'],['02','Built for every screen','Responsive, touch-friendly experiences with lightweight interfaces.'],['03','Honest by default','Source references, publisher attribution and transparent product boundaries.']];return <section className="section-shell why-section"><span className="eyebrow">THE GoGo STANDARD</span><h2>Thoughtful experiences.<br/><em>Clear intentions.</em></h2><div className="why-grid">{values.map(([n,t,d])=><article key={n}><b>{n}</b><h3>{t}</h3><p>{d}</p></article>)}</div></section>}

function PracticalGuides(){
 const guides=[
  {title:'Solve the puzzle, not just the level',copy:'Arrow Out! is a path-planning puzzle. Before moving an arrow, trace its full exit lane, check for blockers and rescan the board after each successful move. The strategy guide explains how to approach crowded boards without relying on random taps.',links:[['How to play','/arrowout/guide/'],['Board strategy','/arrowout/strategy.html']]},
  {title:'Understand the match-3 campaign',copy:'Crystal Quest is a 27-level story campaign across three regions. Learn the match rules, plan combinations and use the level strategy notes to make deliberate moves instead of treating every board as a simple swap challenge.',links:[['Game guide','/crystalquest/guide/'],['Level strategy','/crystalquest/strategy.html']]},
  {title:'Verify a recruitment notice before applying',copy:'A job-listing summary is a starting point, not an official notification. Compare the post name, advertisement number, eligibility, fee and closing date with the recruiting authority’s own notice. Use the original application portal and check later corrigenda before submitting details or payment.',links:[['Verification checklist','/sarkari-sarthi/verification-guide.html'],['Browse listings','/sarkari-sarthi/']]},
  {title:'Read news with its source in view',copy:'PikaNews automatically collects and categorizes publisher feeds; it does not claim to independently report every story. Open the original publisher’s coverage, compare its publication and update timestamps with the feed refresh time, check primary documents, and verify image or video context before sharing a claim. A feed refresh timestamp is not the story’s publication time; when several outlets carry the same wire report, identify the original source rather than counting each copy as independent confirmation.',links:[['How to verify news','/pikanews/verify-news-online-india.html'],['Editorial policy','/pikanews/editorial-policy.html']]},
  {title:'Check AI information at the provider',copy:'GoGo AI Intelligence brings together source-linked AI news, research and model metadata. Provider-declared prices and context windows can change, so use the linked provider documentation before making a technical or purchasing decision. Model listings are not a quality ranking.',links:[['Explore AI Intelligence','/ai/']]},
 ];
 return <section className="section-shell practical-guides" aria-labelledby="practical-guides-title">
  <div className="section-heading"><div><span className="eyebrow">ORIGINAL GUIDANCE & TRANSPARENCY</span><h2 id="practical-guides-title">Useful details before <em>you decide.</em></h2></div><p>Each GoGo destination has a different job. These short guides explain how to use the information, where it comes from and what to verify independently.</p></div>
  <div className="practical-guides-grid">{guides.map((guide,index)=><article className="practical-guide-card" key={guide.title}><span className="practical-guide-number">{String(index+1).padStart(2,'0')}</span><h3>{guide.title}</h3><p>{guide.copy}</p><nav aria-label={guide.title+' resources'}>{guide.links.map(([label,href])=><a href={href} key={href}>{label}<Icon name="arrow" size={13}/></a>)}</nav></article>)}</div>
  <p className="practical-guides-note">Corrections and product questions are welcome. <a href="/contact/">Contact GoGo Company</a> with the page URL and the source or steps needed to reproduce the issue. GoGo Company is independent; Sarkari Sarthi is not a government website, and PikaNews is a news-discovery aggregator rather than an original newsroom.</p>
 </section>;
}


function PracticalGuides(){
 const guides=[
  {title:'Solve the puzzle, not just the level',copy:'Arrow Out! is a path-planning puzzle. Before moving an arrow, trace its full exit lane, check for blockers and rescan the board after each successful move. The strategy guide explains how to approach crowded boards without relying on random taps.',links:[['How to play','/arrowout/guide/'],['Board strategy','/arrowout/strategy.html']]},
  {title:'Understand the match-3 campaign',copy:'Crystal Quest is a 27-level story campaign across three regions. Learn the match rules, plan combinations and use the level strategy notes to make deliberate moves instead of treating every board as a simple swap challenge.',links:[['Game guide','/crystalquest/guide/'],['Level strategy','/crystalquest/strategy.html']]},
  {title:'Verify a recruitment notice before applying',copy:'A job-listing summary is a starting point, not an official notification. Compare the post name, advertisement number, eligibility, fee and closing date with the recruiting authority’s own notice. Use the original application portal and check later corrigenda before submitting details or payment.',links:[['Verification checklist','/sarkari-sarthi/verification-guide.html'],['Browse listings','/sarkari-sarthi/']]},
  {title:'Read news with its source in view',copy:'PikaNews automatically collects and categorizes publisher feeds; it does not claim to independently report every story. Open the original publisher’s coverage, compare dates and primary documents, and check image or video context before sharing a claim.',links:[['How to verify news','/pikanews/verify-news-online-india.html'],['Editorial policy','/pikanews/editorial-policy.html']]},
  {title:'Check AI information at the provider',copy:'GoGo AI Intelligence brings together source-linked AI news, research and model metadata. Provider-declared prices and context windows can change, so use the linked provider documentation before making a technical or purchasing decision. Model listings are not a quality ranking.',links:[['Explore AI Intelligence','/ai/']]},
 ];
 return <section className="section-shell practical-guides" aria-labelledby="practical-guides-title">
  <div className="section-heading"><div><span className="eyebrow">ORIGINAL GUIDANCE & TRANSPARENCY</span><h2 id="practical-guides-title">Useful details before <em>you decide.</em></h2></div><p>Each GoGo destination has a different job. These short guides explain how to use the information, where it comes from and what to verify independently.</p></div>
  <div className="practical-guides-grid">{guides.map((guide,index)=><article className="practical-guide-card" key={guide.title}><span className="practical-guide-number">{String(index+1).padStart(2,'0')}</span><h3>{guide.title}</h3><p>{guide.copy}</p><nav aria-label={guide.title+' resources'}>{guide.links.map(([label,href])=><a href={href} key={href}>{label}<Icon name="arrow" size={13}/></a>)}</nav></article>)}</div>
  <p className="practical-guides-note">Corrections and product questions are welcome. <a href="/contact/">Contact GoGo Company</a> with the page URL and the source or steps needed to reproduce the issue. GoGo Company is independent; Sarkari Sarthi is not a government website, and PikaNews is a news-discovery aggregator rather than an original newsroom.</p>
 </section>;
}

function AboutDisambiguation(){return <section className="section-shell about-section" id="about-gogo-company"><div className="about-card"><span className="eyebrow">ABOUT THE ORGANIZATION</span><h2>Meet <em>GoGo Company.</em></h2><p><strong>GoGo Company</strong> (gogocompany.in) is an independent Indian technology, digital media and web gaming organization founded by Pratik Arya and headquartered in Indore, Madhya Pradesh, India.</p><dl><div><dt>Official identity</dt><dd>Independent digital products organization</dd></div><div><dt>Founder</dt><dd>Pratik Arya</dd></div><div><dt>Headquarters</dt><dd>Indore, Madhya Pradesh, India</dd></div><div><dt>Contact</dt><dd><a href="mailto:officialgogocompany@gmail.com">officialgogocompany@gmail.com</a></dd></div></dl></div><aside className="disambiguation-card"><span className="eyebrow">BRAND DISAMBIGUATION</span><h3>One name. A distinct identity.</h3><p>GoGo Company at gogocompany.in is independent and is not affiliated with Gogo Business Aviation or any other third-party business or trademark using a similar name.</p><a href="/about/">Read the full company profile <Icon name="arrow" size={16}/></a></aside></section>}
function FaqAccordion(){const faq=[['What is gogocompany.in?','It is the official website of GoGo Company, an independent India-based digital products organization headquartered in Indore, Madhya Pradesh.'],['Is GoGo Company an official company in India?','GoGo Company is the independent digital brand and organization represented by this website. This description does not claim statutory incorporation or government affiliation.'],['What products does GoGo Company operate?','GoGo Company operates Sarkari Sarthi, PikaNews, GoGo AI Intelligence, Arrow Out! and Crystal Quest, and publishes an independent GTA 6 reference guide. Their pages are linked on this website.'],['Who founded GoGo Company?','GoGo Company was founded by Pratik Arya.'],['Is Sarkari Sarthi a government website?','No. Sarkari Sarthi is an independent information portal. Always verify recruitment details with the original recruiting authority.'],['Does PikaNews publish original reporting?','PikaNews is a publisher-attributed news aggregator. It links readers to original publishers for full reporting.'],['Can I use the games without an account?','Yes. Guest play is available. GoGo Account and Cloud Save are optional for supported game progress.']];return <section className="section-shell faq-section"><span className="eyebrow">GOOD TO KNOW</span><h2>Frequently asked <em>questions.</em></h2><div className="faq-list">{faq.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></section>}
function AdSlot(){return <div className="section-shell ad-reservation"><aside className="ad-slot min-h-[250px]" data-ad-slot="home-mid" aria-label="Advertisement"><span className="ad-label">ADVERTISEMENT</span><ins className="adsbygoogle" style={{display:"block"}} data-ad-format="auto" data-full-width-responsive="true"></ins><div className="ad-placeholder-note">Advertising appears only when publisher approval and consent requirements are satisfied.</div></aside></div>}
function NotificationBanner(){return <aside className="notification-banner section-shell"><div><Icon name="spark"/><span><b>Stay in the loop.</b> Optional GoGo updates are available through your account settings.</span></div><button type="button" data-gogo-open-account="true">Manage preferences <Icon name="arrow" size={16}/></button></aside>}
function Footer(){return <footer className="site-footer"><div className="section-shell footer-main"><div><a className="brand footer-brand" href="/"><span className="brand-mark">G<span>.</span></span><span>GoGo <b>Company</b></span></a><p>Independent digital products, browser games and information experiences from India.</p><small>© {new Date().getFullYear()} GoGo Company. All rights reserved.</small></div><div><b>Explore</b><a href="/arrowout/">Arrow Out!</a><a href="/crystalquest/">Crystal Quest</a><a href="/sarkari-sarthi/">Sarkari Sarthi</a><a href="/pikanews/">PikaNews</a><a href="/ai/">GoGo AI Intelligence</a><a href="/gta6/">GTA 6 Guide</a></div><div><b>Company</b><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/account/">GoGo Account</a></div><div><b>Policies</b><a href="/privacy-policy/">Privacy Policy</a><a href="/terms-and-conditions/">Terms &amp; Conditions</a><a href="/disclaimer/">Disclaimer</a></div></div></footer>}
export default function App() {
 return <ThemeProvider><Navbar/><main id="main"><HeroSection/><BentoProductGrid/><WhyGoGo/><PracticalGuides/><AdSlot/><AboutDisambiguation/><FaqAccordion/><NotificationBanner/></main><Footer/></ThemeProvider>;
}
