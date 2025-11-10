import express from "express"

const app = express()
const PORT = process.env.PORT || 5000

app.get("/", (req, res) =>{
    res.json({
        message : "Server Running"
    })
})

app.listen(PORT,()=> console.log(`server running on http://localhost:${PORT}`))