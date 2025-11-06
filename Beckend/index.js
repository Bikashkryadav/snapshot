const express = require('express')
const app = express()
const body_Parser = require("body-parser")
const cookie_parser = require("cookie-parser")
const express_session = require("express-session")
const cors = require("cors")
require("dotenv").config()
const port = process.env.PORT

//router start
const customer = require("./routes/customers")
//router ends

const ConnectDB = require("./middleware/connection")
ConnectDB()
app.use(body_Parser.json());
app.use(body_Parser.urlencoded({ extended: true }));
app.use(cors({
    origin: [`${process.env.FONT}`],
    methods: ["POST,GET"],
    credentials: true
}))
app.use(cookie_parser())
app.use(cookie_parser(`${process.env.SECRET_KEYF}`))
app.use(express_session({
    secret: `${process.env.SECRET_KEYF}`,
    resave: false,
    saveUninitialized: false
}))

app.use("/customer", customer)
app.listen(port, () => {
    console.log(`http://localhost:${port}`)
})