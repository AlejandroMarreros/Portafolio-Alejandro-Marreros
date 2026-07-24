import React from "react";
import {Outlet} from "react-router-dom";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

import "./CmsLayout.css";


export default function CmsLayout({
portfolioData,
setPortfolioData,
setIsAdminMode
}){

return(

<div className="cms-layout">


<Sidebar/>


<div className="cms-main">


<Topbar

setIsAdminMode={setIsAdminMode}

/>


<main className="dashboard-content">


<Outlet

context={{
portfolioData,
setPortfolioData
}}

/>


</main>


</div>


</div>

);

}