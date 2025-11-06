const mongoose = require("mongoose")

const mongoDB = () => {
    try {
        const DB = mongoose.connect(`${process.env.ConnectDB}`)
            .then(() => {
                console.log(`connection sucessfull with DB`)
            })
    } catch (error) {
        console.log(error)
    }
}
module.exports = mongoDB