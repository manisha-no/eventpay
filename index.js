import express from "express";
import "dotenv/config";

const app=express();
app.get("/api/v1/about",(req,res) => {
    res.status(400).json({
        name:"Eventpay",
        description:"this is an event management application .thank you!!!",
    })

})
app.get("/api/v1/health",(req,res)=>{
    req.statusCode(200).json({
        status:"ok",
        message:`server is running`,
        date:`${new Date().toLocaleDateString()}-${new Date().toLocaleTimeString()}}`,
      
    })
})


const PORT=process.env.PORT;

app.listen(PORT,()=>{
    console.log(`App is running on http://localhost:${PORT}`);
})