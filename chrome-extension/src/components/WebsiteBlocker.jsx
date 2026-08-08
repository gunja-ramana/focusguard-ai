import {useState} from "react";


function WebsiteBlocker(){


const [site,setSite]=useState("");

const [sites,setSites]=useState([]);



return(

<div className="card">

<h2>
🚫 Block Websites
</h2>


<input

placeholder="youtube.com"

onChange={
e=>setSite(e.target.value)
}

/>


<button

onClick={()=>
setSites([...sites,site])
}

>
Add
</button>


{
sites.map(
s=>
<p key={s}>
{s}
</p>
)
}


</div>


)


}


export default WebsiteBlocker;