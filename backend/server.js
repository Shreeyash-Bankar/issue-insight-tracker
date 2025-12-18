const express = require("express");
const app = express();
const mongoose = require("mongoose");
require("dotenv").config();
const cookieParser = require("cookie-parser");
// const { Server } = require("socket.io")
const http = require("http")
const port = process.env.PORT;
const cors = require('cors')
const authRoutes = require("./routes/authRoutes")
const issueRoutes = require("./routes/issueRoutes")
const statsRoutes = require("./routes/statsRoutes")
require("./workers/scheduler")
const { initSocket } = require("./socket")

app.use(express.json())
app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))

app.use('/', authRoutes)
app.use("/", issueRoutes)
app.use("/", statsRoutes)

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => console.log("connected to MongoDb"))
  .catch((error) => console.error("error conneting to mongodb", error));

const server = http.createServer(app)

initSocket(server)


server.listen(port, () => {
  console.log(`Listening on PORT:${port}`);
});

