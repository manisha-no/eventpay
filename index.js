import express from "express";
import "dotenv/config";

const eventData=[{
    id:1,
    name:"purchase shoes",
    description:"a place where we can purchase shoes",
    date:"2026-12-18",
    location:"sanepa",
},
{
    id:2,
    name:"dance event",
    description:"a place where we can participate dance event",
    date:"2026-12-13",
    location:"bobang",
},
{
    id:3,
    name:"singing event",
    description:"a place where we can participate singing event",
    date:"2026-12-14",
    location:"balkhu",
},
{
    id:4,
    name:"Gaming event",
    description:"a place where we can play game",
    date:"2026-12-15",
    location:"sanjha",
},
{
    id:5,
    name:"raking event",
    description:"a place where we can enter event",
    date:"2026-12-17",
    location:"burtibang",
},

]

const app=express();
app.get("/api/v1/about",(req,res) => {
    res.status(400).json({
        name:"Eventpay",
        description:"this is an event management application .thank you!!!",
    });

})
app.get("/api/v1/health",(req,res)=>{
    req.statusCode(200).json({
        status:"ok",
        message:`server is running`,
        date:`${new Date().toLocaleDateString()}-${new Date().toLocaleTimeString()}}`,
      
    })
})
app.get("/api/v1/event/:id",(req,res)=>{
    console.log(req.params);
    const id=parseInt(req.params.id);
    const result=eventData.filter((ev) =>ev.id== id);

    res.status(200).json({
        status:"ok",
        data:result,
          });



    

});


const PORT=process.env.PORT ||4000;

app.listen(PORT,()=>{
    console.log(`App is running on http://localhost:${PORT}`);
})