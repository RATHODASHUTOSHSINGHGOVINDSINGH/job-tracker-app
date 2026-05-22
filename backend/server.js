const express =  require("express")
const mongoose = require("mongoose")
const jobRoutes = require("./routes/JobRoutes")
const cors =  require("cors")
const app = express()
 
app.use(express.json())
app.use(cors())
app.use("/api/jobs", jobRoutes)

async function startServer() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/job-app")
    console.log("MongoDB connected")

    app.listen(5000, () => {
      console.log("Server running on port 5000")
    })
  } catch (err) {
    console.error(err)
  }
}

startServer()