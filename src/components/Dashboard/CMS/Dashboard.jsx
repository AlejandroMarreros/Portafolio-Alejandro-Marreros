import DashboardHome from "./pages/DashboardHome/DashboardHome";
import ContentEditor from "./ContentEditor";
import SettingsPage from "./pages/SettingsPage";
export default function Dashboard(props){
 const {activePage,portfolioData}=props;
 if(activePage==="dashboard")return <DashboardHome portfolioData={portfolioData}/>;
 if(activePage==="settings")return <SettingsPage {...props}/>;
 return <ContentEditor key={activePage} {...props}/>;
}
