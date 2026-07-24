import React from "react";

const AboutPage=({
portfolioData,
setPortfolioData,
})=>{

const about=portfolioData.about;


const updateAbout=(field,value)=>{

setPortfolioData(prev=>({
...prev,
about:{
...prev.about,
[field]:value
}
}));

};


const updateProfile=(field,value)=>{

setPortfolioData(prev=>({
...prev,
about:{
...prev.about,
profileCard:{
...prev.about.profileCard,
[field]:value
}
}
}));

};


const updateParagraph=(index,value)=>{

const paragraphs=[...about.paragraphs];

paragraphs[index]=value;

setPortfolioData(prev=>({
...prev,
about:{
...prev.about,
paragraphs
}
}));

};


const updateSkill=(id,field,value)=>{

const skills=about.skills.map(skill=>{

if(skill.id===id){

return{
...skill,
[field]:value
};

}

return skill;

});


setPortfolioData(prev=>({
...prev,
about:{
...prev.about,
skills
}
}));

};



return(

<section>

<h1>
Sobre mí
</h1>


<label>
Título
</label>

<input
value={about.title}
onChange={(e)=>updateAbout("title",e.target.value)}
/>



<label>
Descripción
</label>

<textarea
value={about.description}
onChange={(e)=>updateAbout("description",e.target.value)}
/>



<h2>
Perfil
</h2>


<label>
Nombre
</label>

<input
value={about.profileCard.name}
onChange={(e)=>updateProfile("name",e.target.value)}
/>



<label>
Cargo
</label>

<input
value={about.profileCard.role}
onChange={(e)=>updateProfile("role",e.target.value)}
/>



<label>
Carrera
</label>

<input
value={about.profileCard.career}
onChange={(e)=>updateProfile("career",e.target.value)}
/>



<h2>
Presentación
</h2>


{
about.paragraphs.map((text,index)=>(

<textarea
key={index}
value={text}
onChange={(e)=>updateParagraph(index,e.target.value)}
/>

))
}



<h2>
Habilidades
</h2>



{
about.skills.map(skill=>(

<div
key={skill.id}
>


<h3>
{skill.title}
</h3>


<label>
Título
</label>

<input
value={skill.title}
onChange={(e)=>updateSkill(skill.id,"title",e.target.value)}
/>



<label>
Subtítulo
</label>

<input
value={skill.subtitle}
onChange={(e)=>updateSkill(skill.id,"subtitle",e.target.value)}
/>



<label>
Descripción
</label>

<textarea
value={skill.description}
onChange={(e)=>updateSkill(skill.id,"description",e.target.value)}
/>



<label>

<input
type="checkbox"
checked={skill.visible}
onChange={(e)=>updateSkill(skill.id,"visible",e.target.checked)}
/>

Visible

</label>


</div>

))

}



</section>

);

};


export default AboutPage;