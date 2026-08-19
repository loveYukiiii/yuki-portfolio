import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { profile, projects, type Project } from "./content";
import "./styles.css";

function ProjectVisual({ project, detail=false }:{project:Project;detail?:boolean}) {
  return <div className={`project-visual ${detail?"project-visual--detail":""}`} style={{background:project.color,color:project.accent}}>
    {project.image ? <img src={project.image} alt={`${project.title} 项目界面`}/> : <div className="placeholder-ui" aria-label="项目图片占位区域"><span className="placeholder-logo">{project.title.slice(0,1)}</span><div className="placeholder-window"><i/><i/><i/><b/></div><small>REPLACE WITH PROJECT IMAGE</small></div>}
  </div>;
}

function App(){
  const [selected,setSelected]=useState<Project|null>(null);
  useEffect(()=>{ document.body.style.overflow=selected?"hidden":""; const close=(e:KeyboardEvent)=>e.key==="Escape"&&setSelected(null); window.addEventListener("keydown",close); return()=>window.removeEventListener("keydown",close)},[selected]);
  return <>
    <header className="nav shell"><a className="wordmark" href="#top">{profile.name}<span>®</span></a><nav aria-label="主导航"><a href="#work">作品</a><a href="#about">关于</a><a href={`mailto:${profile.email}`}>联系</a></nav></header>
    <main id="top">
      <section className="hero shell"><p className="eyebrow">{profile.role} · PORTFOLIO 2026</p><h1>{profile.intro}</h1><div className="hero-bottom"><p>{profile.bio}</p><a className="round-link" href="#work" aria-label="查看作品">↓</a></div></section>
      <section className="work shell" id="work"><div className="section-title"><span>Selected work</span><span>03 projects</span></div>
        {projects.map(p=><article className="project" key={p.id}><button className="project-hit" onClick={()=>setSelected(p)} aria-label={`查看 ${p.title}`}/><div className="project-meta"><span>{p.index}</span><span>{p.category}</span><span>{p.year}</span></div><ProjectVisual project={p}/><div className="project-copy"><h2>{p.title}</h2><p>{p.summary}</p><span className="project-arrow">↗</span></div></article>)}
      </section>
      <section className="about shell" id="about"><p className="eyebrow">ABOUT & EXPERIENCE</p><div className="about-grid"><h2>设计不只关乎好看，<br/>更关乎看见问题。</h2><div><p>{profile.bio}</p><ul><li><span>01</span>产品策略与用户体验</li><li><span>02</span>界面视觉与设计系统</li><li><span>03</span>原型、动效与设计落地</li></ul></div></div></section>
    </main>
    <footer className="footer shell"><div><p>期待一起创造<br/>有意义的体验。</p><a href={`mailto:${profile.email}`}>{profile.email} ↗</a></div><div className="footer-bottom"><span>{profile.location}</span><a href={profile.resume}>下载简历</a><span>© 2026 {profile.name}</span></div></footer>
    {selected&&<div className="modal" role="dialog" aria-modal="true" aria-label={`${selected.title} 项目详情`} onMouseDown={e=>e.target===e.currentTarget&&setSelected(null)}><article className="case"><button className="close" onClick={()=>setSelected(null)} aria-label="关闭">×</button><div className="case-head"><p>{selected.category}</p><h2>{selected.title}</h2><p>{selected.summary}</p></div><ProjectVisual project={selected} detail/><div className="case-facts"><div><span>角色</span><b>{selected.role}</b></div><div><span>周期</span><b>{selected.duration}</b></div><div><span>成果</span><b>{selected.impact}</b></div></div><div className="case-story"><p className="eyebrow">PROJECT OVERVIEW</p><p>{selected.description}</p></div><div className="case-note">在 content.ts 中替换项目文字和 image 路径；可继续添加过程图、用户流程与复盘内容。</div></article></div>}
  </>;
}
createRoot(document.getElementById("root")!).render(<StrictMode><App/></StrictMode>);
