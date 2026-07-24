import React from "react";
import {Plus,Trash2} from "lucide-react";
import {motion} from "framer-motion";
import {useOutletContext} from "react-router-dom";

const HeroPage=()=>{

const {
portfolioData,
setPortfolioData
}=useOutletContext();


const hero=portfolioData.hero;


const updateHero=(field,value)=>{
setPortfolioData(prev=>({...prev,hero:{...prev.hero,[field]:value}}));
};


const updateBadge=(field,value)=>{
setPortfolioData(prev=>({...prev,hero:{...prev.hero,badge:{...prev.hero.badge,[field]:value}}}));
};


const addButton=()=>{
const newButton={
id:Date.now(),
text:"Nuevo botón",
url:"#"
};

setPortfolioData(prev=>({
...prev,
hero:{
...prev.hero,
buttons:[
...prev.hero.buttons,
newButton
]
}
}));
};


const updateButton=(id,field,value)=>{
setPortfolioData(prev=>({
...prev,
hero:{
...prev.hero,
buttons:prev.hero.buttons.map(button=>
button.id===id
?
{...button,[field]:value}
:
button
)
}
}));
};


const deleteButton=(id)=>{
setPortfolioData(prev=>({
...prev,
hero:{
...prev.hero,
buttons:prev.hero.buttons.filter(button=>button.id!==id)
}
}));
};


const addFocusTag=()=>{

const newTag={
id:Date.now(),
type:"emoji",
icon:"😀",
text:"Nuevo enfoque"
};


setPortfolioData(prev=>({
...prev,
hero:{
...prev.hero,
focusTags:[
...prev.hero.focusTags,
newTag
]
}
}));

};


const updateFocusTag=(id,field,value)=>{

setPortfolioData(prev=>({
...prev,
hero:{
...prev.hero,
focusTags:prev.hero.focusTags.map(tag=>
tag.id===id
?
{...tag,[field]:value}
:
tag
)
}
}));

};


const deleteFocusTag=(id)=>{

setPortfolioData(prev=>({
...prev,
hero:{
...prev.hero,
focusTags:prev.hero.focusTags.filter(tag=>tag.id!==id)
}
}));

};


const uploadIcon=(id,file)=>{

if(!file)return;

const reader=new FileReader();

reader.onload=()=>{
updateFocusTag(id,"icon",reader.result);
};

reader.readAsDataURL(file);

};


const changeIconType=(id,type)=>{

let icon="";

if(type==="emoji"){
icon="😀";
}

updateFocusTag(id,"type",type);
updateFocusTag(id,"icon",icon);

};


return(

<section
className="hero-page"
style={{
display:"flex",
flexDirection:"column",
gap:"25px",
maxWidth:"900px"
}}
>


<h1>Hero</h1>

<p>Configuración de la sección principal.</p>



<div>

<h3>Mostrar Hero</h3>

<label>

<input
type="checkbox"
checked={hero.visible}
onChange={e=>updateHero("visible",e.target.checked)}
/>

Mostrar sección

</label>

</div>



<div>

<h3>Badge</h3>

<label>

<input
type="checkbox"
checked={hero.badge.active}
onChange={e=>updateBadge("active",e.target.checked)}
/>

Mostrar Badge

</label>


<input
type="text"
value={hero.badge.text}
onChange={e=>updateBadge("text",e.target.value)}
/>

</div>



<div>

<h3>Título</h3>

<textarea
value={hero.title}
onChange={e=>updateHero("title",e.target.value)}
/>

</div>



<div>

<h3>Descripción</h3>

<textarea
value={hero.description}
onChange={e=>updateHero("description",e.target.value)}
/>

</div>



<div>

<h3>Botones</h3>


<motion.button
whileHover={{scale:1.05}}
whileTap={{scale:.95}}
onClick={addButton}
>

<Plus size={18}/>

Agregar botón

</motion.button>



{
hero.buttons.map(button=>(

<div key={button.id}>


<input
value={button.text}
onChange={e=>updateButton(button.id,"text",e.target.value)}
/>


<input
value={button.url}
onChange={e=>updateButton(button.id,"url",e.target.value)}
/>


<button onClick={()=>deleteButton(button.id)}>

<Trash2 size={18}/>

Eliminar

</button>


</div>

))
}


</div>




<div>

<h3>Focus Tags</h3>


<motion.button
whileHover={{scale:1.05}}
whileTap={{scale:.95}}
onClick={addFocusTag}
>

<Plus size={18}/>

Agregar Tag

</motion.button>



{
hero.focusTags.map(tag=>(


<div
key={tag.id}
style={{
border:"1px solid #333",
padding:"15px",
marginTop:"15px"
}}
>


<h4>

{
tag.type==="emoji"&&tag.icon
}


{
(tag.type==="svg"||tag.type==="url")&&

<img
src={tag.icon}
width="40"
alt="icon"
/>

}

{" "}

{tag.text}

</h4>



<select
value={tag.type}
onChange={e=>changeIconType(tag.id,e.target.value)}
>


<option value="emoji">
😀 Emoji
</option>


<option value="svg">
📂 SVG PC
</option>


<option value="url">
🌐 URL
</option>


</select>



{
tag.type==="emoji"&&

<input
value={tag.icon}
onChange={e=>updateFocusTag(tag.id,"icon",e.target.value)}
/>

}



{
tag.type==="url"&&

<input
value={tag.icon}
onChange={e=>updateFocusTag(tag.id,"icon",e.target.value)}
/>

}



{
tag.type==="svg"&&

<input
type="file"
accept=".svg,image/svg+xml"
onChange={e=>uploadIcon(tag.id,e.target.files[0])}
/>

}



<input
value={tag.text}
onChange={e=>updateFocusTag(tag.id,"text",e.target.value)}
/>



<button onClick={()=>deleteFocusTag(tag.id)}>

<Trash2 size={18}/>

Eliminar

</button>


</div>

))

}


</div>





<div>

<h2>Vista previa</h2>


{
hero.badge.active&&

<div>
🟢 {hero.badge.text}
</div>

}


<h1>{hero.title}</h1>

<p>{hero.description}</p>



{
hero.buttons.map(button=>(

<button key={button.id}>

{button.text}

</button>

))
}



<h3>{hero.focusTitle}</h3>



{
hero.focusTags.map(tag=>(

<div key={tag.id}>


{
tag.type==="emoji"&&tag.icon
}


{
(tag.type==="svg"||tag.type==="url")&&

<img
src={tag.icon}
width="30"
alt="icon"
/>

}


{" "}

{tag.text}


</div>

))
}


</div>


</section>

);

};


export default HeroPage;