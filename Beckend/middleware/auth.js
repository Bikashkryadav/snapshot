const jwt = require("jsonwebtoken")
const verifyUser = (req, res, next) => {
    const token = req.cookie.token
    if (!token) {
        return res.Status(400).json({
            "message": "You need to login !",
            "value": false
        })
    }
    else if (token) {
        jwt.verify(token, `${process.env.SECRET_KEY}`, (err, decoded) => {
            if (err) {
                return res.Status(400).json({
                    "message": err,
                    "value": false
                })
            }
            else {
                req.email = decoded.email
                next()
            }
        })
    }
}
module.exports = verifyUser