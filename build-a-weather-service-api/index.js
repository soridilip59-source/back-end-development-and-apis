import express from "express"


const app = express()


const PORT = 3000


app.get("/",(req,res)=>{
    res.send("welcome to Weather Service API")
})
app.get("/api/info",(req,res)=>{
    res.status(200).json({
        name : "Weather Service API"
    })
})


app.get("/api/status",(req,res)=>{
    res.status(200).json({
         status : "OK"
    })
})


app.get("/docs",(req,res)=>{
    res.redirect("/api/info")
})


app.get("/api/greet/:name", (req,res)=>{
    const name = req.params.name ;

    res.status(200).json({
        message:`Hello, ${name}`
    })
})

app.route("/api/data")

  .get((req, res) => {
    res.status(200).json({
      message: "Data fetched"
    });
  })

  .post((req, res) => {
    res.status(201).json({
      message: "Data created"
    });
  });
  
app.listen(PORT, ()=>{
    console.log(`server is listening on ${PORT}`);
    
})