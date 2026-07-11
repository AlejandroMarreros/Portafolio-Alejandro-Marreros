import {useState} from "react";

import Navbar from "./components/layout/Navbar";
import ModalContacto from "./components/layout/Navbar/Contactar/ModalContacto";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";


import Footer from "./components/layout/Footer";

function App(){

const [mostrarContacto,setMostrarContacto]=useState(false);
const [navbarAbierto,setNavbarAbierto]=useState(false);

const abrirContacto=()=>{
setNavbarAbierto(false);
setMostrarContacto(true);
};

return(
<div>

<Navbar
abierto={navbarAbierto}
setAbierto={setNavbarAbierto}
abrirContacto={abrirContacto}
/>

<Hero/>

<About/>

<Skills/>

<Projects/>

<Experience/>

<Contact/>



<Footer/>

{
mostrarContacto &&
<ModalContacto
cerrar={()=>setMostrarContacto(false)}
/>
}

</div>
);

}

export default App;