import {useState} from "react";


function FocusTimer(){


const [time,setTime]=useState(25*60);


function start(){

setInterval(()=>{

setTime(t=>t-1)

},1000)

}


return(

<div className="card">


<h2>
⏳ Pomodoro Timer
</h2>


<h1>

{
Math.floor(time/60)
}:

{
time%60

}

</h1>


<button onClick={start}>
Start
</button>


</div>


)


}


export default FocusTimer;