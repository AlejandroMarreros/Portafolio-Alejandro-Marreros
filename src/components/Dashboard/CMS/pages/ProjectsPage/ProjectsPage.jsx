import React,{useState} from "react";
import "./ProjectsPage.css";

const ProjectsPage=({portfolioData,setPortfolioData})=>{

const projects=portfolioData.projects||[];
const [saved,setSaved]=useState(false);

const updateProject=(id,field,value)=>{
const updatedProjects=projects.map(project=>{
if(project.id===id){
return{
...project,
[field]:value
};
}
return project;
});

setPortfolioData({
...portfolioData,
projects:updatedProjects
});
};

const uploadImage=(id,e)=>{
const files=[...e.target.files];
if(!files.length)return;

files.forEach(file=>{
const reader=new FileReader();

reader.onload=()=>{
const updatedProjects=projects.map(project=>{
if(project.id===id){
return{
...project,
images:[
...(project.images||[]),
reader.result
]
};
}
return project;
});

setPortfolioData({
...portfolioData,
projects:updatedProjects
});
};

reader.readAsDataURL(file);
});
};

const deleteImage=(projectId,index)=>{
const updatedProjects=projects.map(project=>{
if(project.id===projectId){
return{
...project,
images:project.images.filter((_,i)=>i!==index)
};
}
return project;
});

setPortfolioData({
...portfolioData,
projects:updatedProjects
});
};

const uploadTechnologyIcon=(projectId,index,e)=>{
const file=e.target.files[0];
if(!file)return;

const reader=new FileReader();

reader.onload=()=>{
const updatedProjects=projects.map(project=>{

if(project.id===projectId){

const technologies=[...project.technologies];

technologies[index]={
...technologies[index],
icon:reader.result
};

return{
...project,
technologies
};

}

return project;

});

setPortfolioData({
...portfolioData,
projects:updatedProjects
});

};

reader.readAsDataURL(file);
};

const updateTechnology=(projectId,index,value)=>{

const updatedProjects=projects.map(project=>{

if(project.id===projectId){

const technologies=[...project.technologies];

technologies[index]={
...technologies[index],
name:value
};

return{
...project,
technologies
};

}

return project;

});


setPortfolioData({
...portfolioData,
projects:updatedProjects
});

};

const addTechnology=(projectId)=>{

const updatedProjects=projects.map(project=>{

if(project.id===projectId){

return{
...project,
technologies:[
...(project.technologies||[]),
{
name:"Nueva tecnología",
icon:""
}
]
};

}

return project;

});


setPortfolioData({
...portfolioData,
projects:updatedProjects
});

};

const deleteTechnology=(projectId,index)=>{

const updatedProjects=projects.map(project=>{

if(project.id===projectId){

return{
...project,
technologies:project.technologies.filter((_,i)=>i!==index)
};

}

return project;

});


setPortfolioData({
...portfolioData,
projects:updatedProjects
});

};


const deleteProject=(id)=>{

if(!window.confirm("¿Eliminar este proyecto?"))return;

setPortfolioData({
...portfolioData,
projects:projects.filter(project=>project.id!==id)
});

};


const addProject=()=>{
const newProject={
id:Date.now(),
visible:true,
title:"Nuevo proyecto",
description:"Descripción del proyecto",
images:[],
technologies:[
{
name:"React",
icon:""
}
],
url:"",
github:""
};
setPortfolioData({
...portfolioData,
projects:[
newProject,
...projects
]
});
};


const saveChanges=()=>{

localStorage.setItem(
"portfolio",
JSON.stringify(portfolioData)
);

setSaved(true);

setTimeout(()=>{
setSaved(false);
},2000);

};


return(

<section className="projects-admin">

<h1>
Administrador de Proyectos
</h1>

<div className="projects-actions">

<button
className="projects-add-button"
onClick={addProject}
>
➕ Nuevo proyecto
</button>

<button
className="projects-save-button"
onClick={saveChanges}
>
💾 Aplicar cambios
</button>

</div>


{
saved&&
<p className="saved-message">
Cambios guardados correctamente
</p>
}


{
projects.map(project=>(

<div
className="project-admin-card"
key={project.id}
>


<h2>
{project.title}
</h2>


<label>
Imágenes del proyecto
</label>

<input
type="file"
multiple
accept="image/*,.svg"
onChange={(e)=>uploadImage(project.id,e)}
/>


<div className="project-images-preview">

{
project.images?.map((img,index)=>(

<div
className="project-image-item"
key={index}
>

<img
src={img}
alt={project.title}
/>

<button
type="button"
onClick={()=>deleteImage(project.id,index)}
>
❌
</button>

</div>

))
}

</div>


<label>
Título
</label>

<input
value={project.title}
onChange={(e)=>updateProject(project.id,"title",e.target.value)}
/>


<label>
Descripción
</label>

<textarea
value={project.description}
onChange={(e)=>updateProject(project.id,"description",e.target.value)}
/>


<label>
Tecnologías
</label>


{
project.technologies?.map((tech,index)=>(

<div
className="technology-editor"
key={index}
>


<input
value={tech.name}
onChange={(e)=>updateTechnology(project.id,index,e.target.value)}
/>


<input
type="file"
accept="image/*,.svg"
onChange={(e)=>uploadTechnologyIcon(project.id,index,e)}
/>


{
tech.icon&&
<img
className="tech-icon-preview"
src={tech.icon}
alt={tech.name}
/>
}


<button
type="button"
onClick={()=>deleteTechnology(project.id,index)}
>
❌
</button>


</div>

))
}


<button
className="projects-add-button"
onClick={()=>addTechnology(project.id)}
>
➕ Agregar tecnología
</button>



<label>
URL Proyecto
</label>

<input
placeholder="https://mi-proyecto.vercel.app"
value={project.url||""}
onChange={(e)=>updateProject(project.id,"url",e.target.value)}
/>


<label>
GitHub
</label>

<input
placeholder="https://github.com/usuario/proyecto"
value={project.github||""}
onChange={(e)=>updateProject(project.id,"github",e.target.value)}
/>



<label className="project-visible">

<input
type="checkbox"
checked={project.visible}
onChange={(e)=>updateProject(project.id,"visible",e.target.checked)}
/>

Visible

</label>



<div className="project-actions-bottom">

<button
className="project-delete-button"
onClick={()=>deleteProject(project.id)}
>
🗑 Eliminar proyecto
</button>

</div>


</div>

))
}


</section>

);

};

export default ProjectsPage;