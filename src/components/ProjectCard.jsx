import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  return <article className={`project-card glass reveal project-${index}`}>
    <div className={`project-art art-${index}`} aria-hidden="true">
      <span className="art-label">PROJECT / 0{index}</span>
      {index === 1 ? <div className="nexus-art"><span/><span/><span/><span/><span/><b>N</b></div> : index === 2 ? <div className="connect-art"><i/><i/><i/><i/><i/></div> : <div className="ticket-art"><div className="ticket-mark">IPL<span>·</span></div><div className="ticket-lines"><i/><i/><i/></div></div>}
    </div>
    <div className="project-content">
      <div className="project-meta"><span>0{index} / SELECTED WORK</span><span className="role-pill">Team Leader</span></div>
      <h3>{project.title}</h3><p>{project.description}</p>
      <div className="project-tags">{project.tech.map(tag => <span key={tag}>{tag}</span>)}</div>
      <a className="project-link" href={project.repo} target="_blank" rel="noreferrer"><Github size={16}/> View repository <ArrowUpRight size={16}/></a>
    </div>
  </article>;
}
