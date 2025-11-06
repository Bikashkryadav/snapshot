const mongoose = require("mongoose")

const customersSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    forget: {
        type: Number,
        default: null
    },
    // address: {
    //     type: String,
    //     default: null
    // },
    verify: Number,
    jwt: String,
    verifyed: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now()
    },
})
const customersmodel = mongoose.model("customer", customersSchema)
module.exports = customersmodel;