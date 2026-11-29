// require("dotenv").config();
import dotenv from "dotenv"
// const express = require('express');
import express from "express"
const app = express();
const port = process.env.PORT || 3000
// const { dbConnection } = require("./config/dbConnection")
import { dbConnection } from "./config/dbConnection.js";
import router from "./route/router.js"
// const router = require('./route/router')

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }))


//db connection
dbConnection();
//routes
app.use("/", router)

// app.use("/", (req, res) => {
//     res.send("Hello world")
// })
//server port running
app.listen(port, () => {
    console.log(`Server is working on http://localhost:${port}`)
})