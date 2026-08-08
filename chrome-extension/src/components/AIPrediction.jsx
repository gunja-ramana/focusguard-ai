import axios from "axios";
import {useState} from "react";


function AIPrediction(){


const[result,setResult]=useState("");



async function predict(){


const res=
await axios.post(
"http://127.0.0.1:5000/predict",
{

focus_minutes:30,

distractions:10,

time:1,

website:1

}

);


setResult(
res.data.prediction
);


}



return(

<div className="card">


<h2>
🤖 AI Prediction
</h2>


<button onClick={predict}>
Analyze
</button>


<h3>
{result}
</h3>


</div>

)

}

export default AIPrediction;