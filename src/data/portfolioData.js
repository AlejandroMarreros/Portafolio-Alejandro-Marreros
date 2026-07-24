import { navbarData } from "./navbarData";
import { heroData } from "./heroData";
import { aboutData } from "./aboutData";
import { experienceData } from "./experienceData";
import { technologiesData } from "./technologiesData";
import { footerData } from "./footerData";

import softwareCreation from "../assets/imgProy/SOFTWARE THE CRATION.png";

import exploreNeon1 from "../assets/imgProy/exploreNeon1.png";
import exploreNeon2 from "../assets/imgProy/exploreNeon2.png";

import acero1 from "../assets/imgProy/acerototal1.png";
import acero2 from "../assets/imgProy/acerototal2.png";
import acero3 from "../assets/imgProy/acerototal3.png";


const brandData={
name:"Alejandro Marreros",
role:"Junior Developer",
logo:"⚛"
};



const projectsData=[


{
id:1,

visible:true,


title:"Software The Creation",


category:"CMS - Sistema de Gestión de Contenido",


description:
"CMS desarrollado para administrar contenido digital de forma organizada mediante una interfaz moderna, facilitando la actualización de información y reduciendo procesos manuales.",


problem:
"La administración manual de contenido puede generar pérdida de tiempo, errores de actualización y dificultad para mantener la información organizada.",


solution:
"Se desarrolló un sistema centralizado que permite gestionar contenido mediante una interfaz intuitiva utilizando tecnologías modernas y una estructura escalable.",


impact:
"Mejora la organización de información, optimiza procesos administrativos y permite futuras ampliaciones del sistema.",



images:[
softwareCreation
],



technologies:[
{
name:"React",
icon:""
},
{
name:"TypeScript",
icon:""
},
{
name:"Node.js",
icon:""
}
],



url:
"https://tu-proyecto.vercel.app",


github:
"https://github.com/usuario/proyecto",



tags:[
"CMS",
"React",
"TypeScript",
"Node.js"
],


link:
"https://tu-proyecto.vercel.app"


},





{
id:2,


visible:true,



title:"Neon Movie Explorer",



category:"Aplicación Web - Consumo de API",



description:
"Aplicación web para explorar información cinematográfica mediante consumo de APIs externas, con una interfaz moderna, rápida y adaptable.",



problem:
"La búsqueda de información cinematográfica puede ser lenta y poco organizada cuando no existe una plataforma centralizada.",



solution:
"Se implementó una aplicación frontend capaz de consultar servicios externos, mostrar resultados dinámicos y ofrecer una experiencia visual atractiva.",



impact:
"Permite acceder rápidamente a información de películas mediante una interfaz optimizada para diferentes dispositivos.",



images:[
exploreNeon1,
exploreNeon2
],



technologies:[
{
name:"React",
icon:""
},
{
name:"JavaScript",
icon:""
},
{
name:"API REST",
icon:""
}
],



url:
"https://neon-movie.vercel.app",



github:
"https://github.com/usuario/neon-movie",



tags:[
"React",
"JavaScript",
"API REST",
"Frontend"
],



link:
"https://neon-movie.vercel.app"


},






{
id:3,


visible:true,



title:"Acero Total",







category:"CMS Empresarial Industrial",

description:
"CMS empresarial desarrollado para mejorar la presencia digital de una empresa industrial, permitiendo organizar, presentar y actualizar información de manera profesional mediante una solución web moderna.",


problem:
"La empresa necesitaba una plataforma digital que facilitara la presentación de sus servicios, productos e información corporativa de forma clara y organizada.",


solution:
"Se implementó un sitio web administrable con una estructura moderna, diseño profesional y componentes reutilizables para facilitar futuras actualizaciones y mejoras.",


impact:
"Permite una comunicación digital más eficiente, mejora la presentación empresarial y establece una base escalable para nuevas funcionalidades.",

images:[
acero1,
acero2,
acero3
],



technologies:[
{
name:"JavaScript",
icon:""
},
{
name:"HTML",
icon:""
},
{
name:"CSS",
icon:""
}
],



url:
"https://acero-total.vercel.app",



github:
"https://github.com/usuario/acero-total",



tags:[
"JavaScript",
"HTML",
"CSS",
"Sistema Empresarial"
],



link:
"https://acero-total.vercel.app"


}



];





export const initialPortfolioState={


brand:brandData,


navbarItems:navbarData,


hero:heroData,


about:aboutData,


experience:experienceData,


projects:projectsData,


technologies:technologiesData,


footer:footerData


};