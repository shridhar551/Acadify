import {
 BarChart,
 Bar,
 XAxis,
 YAxis,
 Tooltip,
 ResponsiveContainer
}
from "recharts";

const data = [
 {
  name:"Week 1",
  score:78
 },
 {
  name:"Week 2",
  score:85
 },
 {
  name:"Week 3",
  score:90
 },
 {
  name:"Week 4",
  score:95
 }
];

function Analytics(){

 return(

 <div>

 <h1 className="text-3xl font-bold mb-6">
  Performance Analytics
 </h1>

 <div className="bg-white p-6 rounded-xl shadow">

 <ResponsiveContainer
 width="100%"
 height={400}
 >

 <BarChart data={data}>

 <XAxis dataKey="name"/>

 <YAxis/>

 <Tooltip/>

 <Bar dataKey="score"/>

 </BarChart>

 </ResponsiveContainer>

 </div>

 </div>

 );

}

export default Analytics;