import React from 'react';
import { Code2, BrainCircuit, PanelsTopLeft, Database, Wrench } from 'lucide-react';

const icons = { Programming: Code2, 'AI & Data': BrainCircuit, 'Web Development': PanelsTopLeft, Database, Tools: Wrench };
export default function SkillGroup({ title, items }) {
  const Icon = icons[title] || Code2;
  return <article className="skill-card glass reveal">
    <div className="skill-card-top"><span className="icon-box"><Icon size={19}/></span><h3>{title}</h3></div>
    <div className="skill-tags">{items.map(item => <span className="skill-tag" key={item}>{item}</span>)}</div>
  </article>;
}
