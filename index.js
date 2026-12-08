



const app=express();

app.get("/api/v1/event/:id",(req,res)=>{
    console.log(req.params);
    const id=parseInt(req.params.id);
    const result=eventData.filter((ev) =>ev.id== id);

    res.status(200).json({
        status:"ok",
        data:result,
          });



    

});

