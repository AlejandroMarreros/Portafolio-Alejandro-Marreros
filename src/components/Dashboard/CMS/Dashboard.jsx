import React from "react";

import DashboardHome from "./pages/DashboardHome/DashboardHome";
import IdentityPage from "./pages/IdentityPage/IdentityPage";
import NavbarPage from "./pages/NavbarPage/NavbarPage";
import HeroPage from "./pages/HeroPage/HeroPage";
import AboutPage from "./pages/AboutPage/AboutPage";
import ExperiencePage from "./pages/ExperiencePage/ExperiencePage";
import ProjectsPage from "./pages/ProjectsPage";
import TechnologiesPage from "./pages/TechnologiesPage/TechnologiesPage";
import FooterPage from "./pages/FooterPage/FooterPage";
import SettingsPage from "./pages/SettingsPage";

const Dashboard=({
activePage,
portfolioData,
setPortfolioData
})=>{

const pages={

dashboard:(
<DashboardHome
portfolioData={portfolioData}
/>
),

identity:(
<IdentityPage
portfolioData={portfolioData}
setPortfolioData={setPortfolioData}
/>
),

navbar:(
<NavbarPage
portfolioData={portfolioData}
setPortfolioData={setPortfolioData}
/>
),

hero:(
<HeroPage
portfolioData={portfolioData}
setPortfolioData={setPortfolioData}
/>
),

about:(
<AboutPage
portfolioData={portfolioData}
setPortfolioData={setPortfolioData}
/>
),

experience:(
<ExperiencePage
portfolioData={portfolioData}
setPortfolioData={setPortfolioData}
/>
),

projects:(
<ProjectsPage
portfolioData={portfolioData}
setPortfolioData={setPortfolioData}
/>
),

technologies:(
<TechnologiesPage
portfolioData={portfolioData}
setPortfolioData={setPortfolioData}
/>
),

footer:(
<FooterPage
portfolioData={portfolioData}
setPortfolioData={setPortfolioData}
/>
),

settings:(
<SettingsPage
portfolioData={portfolioData}
setPortfolioData={setPortfolioData}
/>
)

};


console.log("DASHBOARD RENDER:",activePage);


return(
<main className="dashboard-content">

{pages[activePage] || <DashboardHome portfolioData={portfolioData}/>}

</main>
);

};

export default Dashboard;