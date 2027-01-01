'use client';
import {useState,useEffect,useLayoutEffect,useRef} from 'react';
import {projects, lessons, type Project} from './projects';
import {Arrow,ThemeIcon,Brand,ContactIcon,BrowserFrame} from './components/Visuals';
import {asset} from './assets';
import {galleryOrder,memories,memoryDimensions,eventSites,tools,journey,skillGroups,awards,activities,contacts,projectExtras,type Memory} from './content';



export default function Home(){
 const [dark,setDark]=useState(false);
 const [selected,setSelected]=useState<Project|null>(null);
 const [memory,setMemory]=useState<Memory|null>(null);
 const [playing,setPlaying]=useState(true),[hover,setHover]=useState(false),[visible,setVisible]=useState(false),[reduced,setReduced]=useState(false),[pageVisible,setPageVisible]=useState(true),[showAll,setShowAll]=useState(false);
 const galleryRef=useRef<HTMLDivElement>(null),touch=useRef<{x:number;y:number}|null>(null),opener=useRef<HTMLElement|null>(null);
 const [keyboardWithin,setKeyboardWithin]=useState(false),[compact,setCompact]=useState(false);
 const focusCenter=useRef(false);
 const menuButton=useRef<HTMLButtonElement>(null);
 const [focus,setFocus]=useState(1),[timerRevision,setTimerRevision]=useState(0);
 const index=((focus%galleryOrder.length)+galleryOrder.length)%galleryOrder.length;
 const dialog=useRef<HTMLDialogElement>(null);
 const [menu,setMenu]=useState(false);
 const stageRef=useRef<HTMLElement>(null);
 // Measure the settled layout once, before paint. All card centers share the
 // introduction's center; intrinsic image dimensions prevent loading shifts.
 useLayoutEffect(()=>{
   const stage=stageRef.current;
   if(!stage||stage.dataset.scatterReady)return;
   const intro=stage.querySelector<HTMLElement>('.stage-intro');
   if(!intro)return;
   const x=stage.clientWidth/2,y=intro.offsetTop+intro.offsetHeight/2;
   stage.querySelectorAll<HTMLElement>('.memory').forEach(card=>{
     card.style.setProperty('--entry-x',x-card.offsetLeft-card.offsetWidth/2+'px');
     card.style.setProperty('--entry-y',y-card.offsetTop-card.offsetHeight/2+'px');
   });
   stage.dataset.scatterReady='true';
 },[]);
 useEffect(()=>{setDark(document.documentElement.dataset.theme==='dark')},[]);
 function toggle(){const next=!dark;setDark(next);document.documentElement.dataset.theme=next?'dark':'light';try{localStorage.setItem('yh-theme',next?'dark':'light')}catch{}}
 useEffect(()=>{const mq=matchMedia('(max-width:720px)');const update=()=>setCompact(mq.matches);update();mq.addEventListener('change',update);return()=>mq.removeEventListener('change',update)},[]);
 useLayoutEffect(()=>{if(focusCenter.current){focusCenter.current=false;galleryRef.current?.querySelector<HTMLElement>('.slot-center')?.focus({preventScroll:true})}},[focus]);
 useEffect(()=>{const mq=matchMedia('(prefers-reduced-motion: reduce)');const handle=()=>{setReduced(mq.matches);if(mq.matches)setPlaying(false)};handle();mq.addEventListener('change',handle);const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.06});if(galleryRef.current)observer.observe(galleryRef.current);return()=>{mq.removeEventListener('change',handle);observer.disconnect()}},[]);
 useEffect(()=>{if(!playing||hover||keyboardWithin||!visible||!pageVisible||selected||memory||reduced)return;const timer=setTimeout(()=>setFocus(i=>i+1),6000);return()=>clearTimeout(timer)},[focus,playing,hover,keyboardWithin,visible,pageVisible,selected,memory,reduced,timerRevision]);
 useEffect(()=>{const change=()=>setPageVisible(!document.hidden);change();document.addEventListener('visibilitychange',change);return()=>document.removeEventListener('visibilitychange',change)},[]);
 useEffect(()=>{if((selected||memory)&&!dialog.current?.open)dialog.current?.showModal()},[selected,memory]);
 function open(p:Project){opener.current=document.activeElement as HTMLElement;setMemory(null);setSelected(p)}
 function openMemory(m:Memory){if(m.project){const p=projects.find(p=>p.id===m.project);if(p)open(p)}else{opener.current=document.activeElement as HTMLElement;setSelected(null);setMemory(m)}}
 function close(){dialog.current?.close()}
 function step(delta:number){if(delta!==0&&document.activeElement?.closest('.showcase-slot'))focusCenter.current=true;setFocus(i=>i+delta);setTimerRevision(t=>t+1)}
 function selectIndex(i:number){const delta=(i-index+galleryOrder.length)%galleryOrder.length;step(delta===2?-1:delta)}
 function showProject(id:string){const i=galleryOrder.findIndex(p=>p.id===id);if(i>=0){selectIndex(i);document.getElementById('work')?.scrollIntoView({behavior:reduced?'instant':'smooth'});}}

 const featured=galleryOrder[index];
 return <>
 <a href="#main" className="skip">Skip to content</a>
 <header className="nav shell" onKeyDown={e=>{if(e.key==='Escape'&&menu){setMenu(false);menuButton.current?.focus()}}}>
   <a className="wordmark" href="#home" onClick={()=>setMenu(false)} aria-label="Yu Heng home">yu heng<span>.</span></a>
   <nav id="main-navigation" className={menu?'nav-links open':'nav-links'} aria-label="Main navigation">
    <a href="#about" onClick={()=>setMenu(false)}>About</a><a href="#work" onClick={()=>setMenu(false)}>Work</a><a href="#contact" onClick={()=>setMenu(false)}>Contact</a>
   </nav>
   <div className="nav-actions flex items-center gap-2"><button className="theme-btn" aria-label={dark?'Switch to light mode':'Switch to dark mode'} onClick={toggle}><ThemeIcon dark={dark}/><span className="theme-label">{dark?'Day':'Night'}</span></button><button ref={menuButton} className="menu-btn" aria-controls="main-navigation" aria-expanded={menu} aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button></div>
 </header>
 <main id="main" tabIndex={-1}>
 <div className="hero-environment" id="home">
 <section ref={stageRef} className="collection shell memory-collection" aria-label="Introduction and memories">
   <div className="stage-intro">
     <h1>Hi, I’m Yu Heng<span className="period">.</span></h1>
     <p>A Software Engineering student at Universiti Sains Malaysia.</p>

     <a href="#about" className="hero-about">About me <span aria-hidden="true">↓</span></a>
   </div>
   {[...memories,...eventSites.map(m=>({...m,style:'digital'}))].map(m=><button key={m.id} className={'memory memory-'+m.id+' '+m.style} onClick={()=>openMemory(m)} aria-label={'Preview '+m.title}>
     <span className="memory-frame"><img src={asset(m.image)} alt="" width={memoryDimensions[m.image][0]} height={memoryDimensions[m.image][1]} /></span>
     <span className="memory-caption"><span>{m.title}</span><span>{m.description}</span></span>
   </button>)}
 </section>
 </div>
 <section id="about" className="about-section">
  <div className="shell profile-v23">
   <div className="profile-intro profile-intro-v24"><div className="intro-copy"><h2>About me</h2><p>I'm Tee Yu Heng, a second-year Software Engineering student at Universiti Sains Malaysia (USM).</p><p>I enjoy learning through hands-on projects, exploring how software is designed and built, and working with others to bring ideas to life.</p></div><figure className="portrait-frame"><img src={asset('portrait')} alt="Tee Yu Heng" loading="lazy" width="1180" height="1280"/></figure></div>
   <div className="profile-columns">
    <section className="journey-v22 profile-panel"><h3>Education</h3><ol>{journey.map(j=><li key={j.title}><div className="journey-marker" aria-hidden="true"/><div className="journey-body"><div className="journey-logo">{j.image?<img src={asset(j.image)} alt="" loading="lazy"/>:<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 9 12 4l9 5-9 5-9-5Zm4 3v5l5 3 5-3v-5M21 9v6"/></svg>}</div><div><span className="journey-stage">{j.stage}</span><strong>{j.title}</strong><p>{j.detail}</p></div></div></li>)}</ol></section>
    <section className="journey-v22 profile-panel work-timeline"><h3>Work experience</h3><ol><li><span className="journey-marker" aria-hidden="true"/><div className="journey-body"><div><span className="journey-stage">Jul–Sep 2026 · Jul–Sep 2025 · Muar</span><strong>Teaching Assistant</strong><p className="org-name">Pusat Tuisyen Harapan Bakti</p><p>Teaching support and student activities. I began developing my first personal system, Aftercare, during this work.</p><button className="profile-link" onClick={()=>showProject('aftercare')}>Related project: Aftercare <Arrow/></button></div></div></li><li><span className="journey-marker" aria-hidden="true"/><div className="journey-body"><div><span className="journey-stage">Mar–Jun 2024 · Bukit Pasir</span><strong>Office Assistant</strong><p className="org-name">Teo Management Consultancy</p><p>General office and administrative support.</p></div></div></li></ol></section>
    <section className="profile-panel"><h3>Leadership &amp; involvement</h3><div className="profile-list leadership-list"><article className="role-row"><span className="org-logo"><img src={asset('css-logo')} loading="lazy" alt="Computer Science Society logo"/></span><div><strong>Computer Science Society, USM</strong><div className="roles"><div><span>Technical Department · 2026/2027</span><b>Assistant Head of Department</b></div><div><span>Technical Department · 2025/2026</span><b>Coordinator</b></div></div></div></article>{[{name:'PIXEL 2026',role:'Assistant Head of Department',image:'pixel-logo'},{name:'V HACK 2026',role:'Coordinator',image:'vhack-logo'}].map(e=><article className="role-row" key={e.name}><span className="org-logo"><img src={asset(e.image)} loading="lazy" alt={e.name+' logo'}/></span><div><strong>{e.name}</strong><p>{e.role}</p><span>Technical Department · Organising Committee</span></div></article>)}<article className="role-row"><span className="org-logo"><img src={asset('kmj')} loading="lazy" alt="Kolej Matrikulasi Johor logo"/></span><div><strong>Peer Assisted Learning (PAL)</strong><p>PAL Leader</p><span>Kolej Matrikulasi Johor · 2024–2025</span></div></article></div></section>
    <div className="profile-panel milestones-v24"><section><h3>Selected achievements</h3><div className="profile-list award-list">{awards.map(a=><article key={a.name}><div><strong>{a.name}</strong><span>{a.meta}</span></div><p>{a.detail}</p></article>)}</div></section><section><h3>Competitions &amp; activities</h3><div className="profile-list award-list">{activities.map(a=><article key={a.name}><div><strong>{a.name}</strong>{a.meta&&<span>{a.meta}</span>}</div><p>{a.detail}</p></article>)}</div></section></div>
   </div>
  </div>
 </section>
 <section id="tech" className="tech-section"><div className="shell tech-inner"><h2>Tools I work with</h2><div className="skill-groups">{skillGroups.map(g=><section key={g.title}><h3>{g.title}</h3><div className="skill-chips">{g.items.map(label=>{const t=tools.find(t=>t.label===label);return <span className="skill-chip" key={label}>{t&&<Brand name={t.key}/>}<span>{label}</span></span>})}</div></section>)}</div></div></section>
 <section id="work" className="work-section">
   <div className="shell">
    <div className="section-heading"><h2>Selected work</h2><button className="all-projects-toggle" onClick={()=>setShowAll(!showAll)} aria-expanded={showAll} aria-controls={showAll?'all-projects':undefined}>{showAll?'Hide all projects':'All projects'} <span aria-hidden="true">{showAll?'−':'+'}</span></button></div>
    <div className="work-carousel showcase" ref={galleryRef} role="region" aria-label="Selected project carousel" onFocusCapture={e=>{if(e.target.matches(':focus-visible'))setKeyboardWithin(true)}} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setKeyboardWithin(false)}} onKeyDownCapture={()=>setKeyboardWithin(true)}>
     <div className="showcase-stage" onPointerMove={e=>{if(e.pointerType==='mouse')setHover(true)}} onPointerLeave={()=>setHover(false)} onTouchStart={e=>{touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}} onTouchCancel={()=>{touch.current=null}} onTouchEnd={e=>{if(touch.current!==null){const dx=e.changedTouches[0].clientX-touch.current.x,dy=e.changedTouches[0].clientY-touch.current.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))step(dx<0?1:-1)}touch.current=null}} onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}}}>
      <button className="stage-arrow stage-prev" aria-label="Previous project" onClick={()=>step(-1)}><span className="back-arrow"><Arrow/></span></button>
      {[-2,-1,0,1,2].map(offset=>{const virtual=focus+offset,i=((virtual%galleryOrder.length)+galleryOrder.length)%galleryOrder.length,p=galleryOrder[i],position=offset===0?'center':offset===-1?'left':offset===1?'right':offset<0?'far-left':'far-right';return <button key={virtual} className={'showcase-slot slot-'+position} data-position={position} data-project={p.id} data-virtual={virtual} aria-hidden={(Math.abs(offset)>1||(compact&&offset!==0))?true:undefined} tabIndex={Math.abs(offset)>1||(compact&&offset!==0)?-1:0} aria-label={(offset===0?'Preview ':'Focus ')+p.name} onClick={()=>offset===0?open(p):step(offset)}><span className="slot-content"><BrowserFrame p={p}/><span className="slot-name">{p.name}</span></span></button>})}
      <button className="stage-arrow stage-next" aria-label="Next project" onClick={()=>step(1)}><Arrow/></button>
     </div>
     <div className="gallery-bar"><div className="slide-dots">{galleryOrder.map((p,i)=><button key={p.id} aria-label={'Show '+p.name} aria-current={i===index?'true':undefined} onClick={()=>selectIndex(i)}/>)}</div><span className="gallery-count">{index+1} / {galleryOrder.length}</span><button className="play-control" aria-label={playing?'Pause autoplay':'Resume autoplay'} onClick={()=>setPlaying(!playing)} disabled={reduced}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{playing?<><path d="M9 5v14"/><path d="M15 5v14"/></>:<path d="m8 5 12 7-12 7Z"/>}</svg>{playing?'Pause':'Play'}</button></div>
     <div className="showcase-info"><div className="showcase-copy" aria-live={playing&&!keyboardWithin?'off':'polite'}><p className="project-context">{featured.kind} · {featured.date}</p><h3>{featured.name}</h3><p>{featured.summary}</p><div className="stack flex flex-wrap gap-x-3 gap-y-1">{featured.stack.map(t=><span key={t}>{t}</span>)}</div><div className="inline-project-details">{lessons[featured.id].map(l=><section key={l.heading}><h4>{l.heading}</h4><p>{l.text}</p></section>)}</div><div className="project-links"><a href={featured.repo} target="_blank" rel="noreferrer">GitHub <Arrow diagonal/></a>{featured.demo&&<a href={featured.demo} target="_blank" rel="noreferrer">Live demo <Arrow diagonal/></a>}<button onClick={()=>open(featured)}>Screenshots &amp; more <Arrow diagonal/></button></div></div></div>
    </div>
    {showAll&&<div id="all-projects" className="unified-projects">{projects.map(p=><article key={p.id} className="unified-project"><button onClick={()=>open(p)} aria-label={'Preview '+p.name}><BrowserFrame p={p}/></button><p className="project-context">{p.kind}</p><h3>{p.name}</h3><p>{p.summary}</p><div className="stack flex flex-wrap gap-x-3 gap-y-1">{p.stack.map(t=><span key={t}>{t}</span>)}</div><div className="project-links"><button onClick={()=>open(p)}>Project details <Arrow/></button><a href={p.repo} target="_blank" rel="noreferrer">GitHub <Arrow diagonal/></a>{p.demo&&<a href={p.demo} target="_blank" rel="noreferrer">Live demo <Arrow diagonal/></a>}</div></article>)}</div>}
   </div>
 </section>

 </main>
 <footer id="contact" className="closing-v24"><div className="shell closing-inner"><div className="closing-copy"><h2>Let's connect.</h2><p>Feel free to get in touch.</p><div className="closing-links"><a className="email-cta" href="mailto:yhtee060708@gmail.com"><ContactIcon name="mail"/><span>yhtee060708@gmail.com</span><Arrow diagonal/></a></div><div className="closing-socials" aria-label="Social links">{contacts.filter(c=>c.label!=='Email').map(c=><a key={c.label} href={c.url!} target="_blank" rel="noreferrer"><ContactIcon name={c.icon}/><span>{c.label}</span><Arrow diagonal/></a>)}</div></div><div className="closing-footer"><small>© 2027 Tee Yu Heng</small><a href="#home">Back to top ↑</a></div></div></footer>
 <dialog ref={dialog} className="preview-dialog" onClose={()=>{setSelected(null);setMemory(null);opener.current?.focus()}} onClick={e=>{if(e.target===dialog.current)close()}} aria-labelledby="preview-title">
  {selected&&<div className="preview-content"><div className="preview-top"><div><p className="project-context">{selected.kind} · {selected.date}</p><h2 id="preview-title">{selected.name}</h2><p>{selected.summary}</p></div><button className="close-btn" onClick={close} aria-label="Close preview">×</button></div><div className="detail-browser"><BrowserFrame p={selected}/></div><p className="detail-description">{selected.detail}</p><div className="preview-extra">{projectExtras[selected.id]?.map(x=><figure key={x.image}><img src={asset(x.image)} alt={x.title}/><figcaption>{x.title}</figcaption></figure>)}</div><div className="preview-sections">{lessons[selected.id].map(s=><section key={s.heading}><h3>{s.heading}</h3><p>{s.text}</p></section>)}</div><div className="stack flex flex-wrap gap-3">{selected.stack.map(t=><span key={t}>{t}</span>)}</div><div className="project-links"><a href={selected.repo} target="_blank" rel="noreferrer">GitHub repository <Arrow diagonal/></a>{selected.demo&&<a href={selected.demo} target="_blank" rel="noreferrer">Live demo <Arrow diagonal/></a>}</div><div className="detail-nav"><button onClick={()=>{const i=projects.findIndex(p=>p.id===selected.id);setSelected(projects[(i+projects.length-1)%projects.length]);dialog.current?.scrollTo({top:0})}}>← Previous project</button><button onClick={()=>{const i=projects.findIndex(p=>p.id===selected.id);setSelected(projects[(i+1)%projects.length]);dialog.current?.scrollTo({top:0})}}>Next project →</button></div></div>}
  {memory&&<div className="preview-content"><div className="preview-top"><div><p className="project-context">{memory.description}</p><h2 id="preview-title">{memory.title}</h2></div><button className="close-btn" onClick={close} aria-label="Close preview">×</button></div><img className="preview-full memory-full" src={asset(memory.image)} alt={memory.title}/></div>}
 </dialog>
 </>
}
