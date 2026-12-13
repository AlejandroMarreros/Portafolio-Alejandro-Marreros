import { Link } from "react-router-dom";
import { Folder, Briefcase, Images, Trash2, UserRound, Rocket, Mail, Cpu } from "lucide-react";
import "../../ContentEditor.css";
export default function DashboardHome({portfolioData:d}){
 const projects=Array.isArray(d.projects)?d.projects:d.projects?.items||[];
 const cards=[["Proyectos",projects.length,"projects",Folder],["Experiencias",d.experience?.items?.length||0,"experience",Briefcase],["Multimedia",d._cmsMedia?.length||0,"media",Images],["Papelera",d._cmsTrash?.length||0,"trash",Trash2]];
 return <section className="cc-page"><header className="cc-welcome"><span>ROOT ADMIN · CONTROL PANEL</span><h1>CAPIBARA-CODEX</h1><p>Administra tu portafolio desde un solo lugar.</p><Link className="cc-btn" to="/" target="_blank">Ver portafolio</Link></header><div className="cc-grid">{cards.map(([label,n,path,Icon])=><Link className="cc-stat" key={path} to={`/admin/${path}`}><Icon size={24}/><strong>{n}</strong><span>{label}</span></Link>)}</div><h2>Accesos rápidos</h2><div className="cc-grid">{[["Identidad","identity",UserRound],["Inicio","hero",Rocket],["Contacto","contact",Mail],["Tecnologías","technologies",Cpu]].map(([label,path,Icon])=><Link className="cc-stat" key={path} to={`/admin/${path}`}><Icon size={24}/>{label}</Link>)}</div></section>;
}
