import React,{useState,useEffect} from "react";
import FloatingContact from "./components/ui/Button";
import AppRoutes from "./routes/AppRoutes";

import {initialPortfolioState} from "./data/portfolioData";

import Loader from "./components/ui/Loader/Loader";


function App(){

const [loading,setLoading]=useState(true);

const [isAdminMode,setIsAdminMode]=useState(false);


const [portfolioData,setPortfolioData]=useState(
initialPortfolioState
);



useEffect(()=>{

const timer=setTimeout(()=>{

setLoading(false);

},1800);


return()=>clearTimeout(timer);


},[]);



if(loading){

return <Loader/>;

}



return(

<>

<AppRoutes

portfolioData={portfolioData}

setPortfolioData={setPortfolioData}

isAdmin={isAdminMode}

setIsAdmin={setIsAdminMode}

/>


<FloatingContact/>


</>

);

}


export default App;