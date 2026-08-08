import {
BarChart,
Bar,
XAxis,
YAxis,
ResponsiveContainer
}
from "recharts";


function Analytics(){


const data=[

{
day:"Mon",
hours:2
},

{
day:"Tue",
hours:4
},

{
day:"Wed",
hours:3
}

];


return(

<div className="card">

<h2>
📊 Analytics
</h2>


<h3>
🔥 Productivity Score: 85%
</h3>


<ResponsiveContainer
width="100%"
height={200}
>

<BarChart data={data}>

<XAxis dataKey="day"/>

<YAxis/>

<Bar dataKey="hours"/>

</BarChart>

</ResponsiveContainer>


</div>

)

}

export default Analytics;