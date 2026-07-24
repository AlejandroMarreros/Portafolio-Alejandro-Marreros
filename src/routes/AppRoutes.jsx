import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import Navbar from "../components/layout/Navbar/Navbar";
import Hero from "../components/sections/Hero/Hero";
import About from "../components/sections/About/About";
import Experience from "../components/sections/Experience/Experience";
import Projects from "../components/sections/Projects/Projects";
import Contact from "../components/sections/Contact/Contact";
import Footer from "../components/layout/Footer/Footer";

import Login from "../components/cms/Login/Login";

import CmsLayout from "../components/Dashboard/CMS/CmsLayout";
import Dashboard from "../components/Dashboard/CMS/Dashboard";

import HeroPage from "../components/Dashboard/CMS/pages/HeroPage/HeroPage";
import ProjectsPage from "../components/Dashboard/CMS/pages/ProjectsPage";

import FloatingContact from "../components/ui/Button";


const AppRoutes = ({
portfolioData,
setPortfolioData,
isAdmin,
setIsAdmin
}) => {


const navigate = useNavigate();


return (

<Routes>


<Route
path="/"
element={

<>


<Navbar />


{
portfolioData.hero.visible &&
<Hero data={portfolioData.hero}/>
}


{
portfolioData.about.visible &&
<About data={portfolioData.about}/>
}


{
portfolioData.experience.visible &&
<Experience data={portfolioData.experience}/>
}


{
portfolioData.projects &&
<Projects projects={portfolioData.projects}/>
}


<Contact />


<Footer 
data={portfolioData.footer || { links: [] }}
/>



<FloatingContact
onLogin={()=>navigate("/login")}
/>



</>

}
/>




<Route
path="/login"
element={

<Login

alIngresarOk={()=>{

setIsAdmin(true);

navigate("/admin");

}}

/>

}
/>





<Route
path="/admin"
element={

<CmsLayout

portfolioData={portfolioData}

setPortfolioData={setPortfolioData}

setIsAdminMode={setIsAdmin}

/>

}

>



<Route

index

element={

<Dashboard

activePage="dashboard"

portfolioData={portfolioData}

setPortfolioData={setPortfolioData}

/>

}

/>





<Route

path="hero"

element={

<HeroPage

portfolioData={portfolioData}

setPortfolioData={setPortfolioData}

/>

}

/>





<Route

path="projects"

element={

<ProjectsPage

portfolioData={portfolioData}

setPortfolioData={setPortfolioData}

/>

}

/>





</Route>


</Routes>

);

};


export default AppRoutes;