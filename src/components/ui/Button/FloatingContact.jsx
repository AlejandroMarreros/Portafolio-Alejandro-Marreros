import {useState} from "react";
import "./FloatingContact.css";

import capibara from "../../../assets/logoNeonCapibara.svg";
import capibaraLogin from "../../../assets/logoCapibaraNeondoble.svg";

function FloatingContact(){

const [open,setOpen]=useState(false);

return(

<div className="floating-contact">

{
open && (

<div className="floating-menu">


<a
href="/login"
className="floating-item"
>
<img
src={capibaraLogin}
alt="CMS"
/>
<span>
CMS
</span>
</a>


<a
href="https://wa.me/TUNUMERO"
target="_blank"
rel="noreferrer"
className="floating-item"
>
<span>
💬
</span>
<span>
WhatsApp
</span>
</a>


<a
href="https://www.linkedin.com/in/TU-USUARIO"
target="_blank"
rel="noreferrer"
className="floating-item"
>
<span>
💼
</span>
<span>
LinkedIn
</span>
</a>


<a
href="mailto:zeusmarruecos@gmail.com"
className="floating-item"
>
<span>
✉️
</span>
<span>
Correo
</span>
</a>


<a
href="https://github.com/TU-USUARIO"
target="_blank"
rel="noreferrer"
className="floating-item"
>
<span>
🐙
</span>
<span>
GitHub
</span>
</a>


</div>

)

}


<button
type="button"
className="floating-button"
onClick={()=>setOpen(!open)}
>

<img
src={capibara}
alt="Capibara"
/>

</button>


</div>

)

}

export default FloatingContact;