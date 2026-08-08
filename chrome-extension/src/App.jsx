import Dashboard from "./components/Dashboard";
import Analytics from "./components/Analytics";
import FocusTimer from "./components/FocusTimer";
import WebsiteBlocker from "./components/WebsiteBlocker";
import AIPrediction from "./components/AIPrediction";

import "./App.css";


function App(){


return(

<div className="container">


<h1>
🧠 FocusGuard AI
</h1>

<p>
Master focus. Beat distractions.
</p>


<Dashboard/>

<Analytics/>

<FocusTimer/>

<WebsiteBlocker/>

<AIPrediction/>


</div>

)

}


export default App;