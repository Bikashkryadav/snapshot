const express = require("express")
const router = express.Router()
const customer = require("../model/customers")
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken')
const auth = require("../middleware/auth")
router.post("/check", async (req, res) => {
    const token = req.cookies.token
    if (!token) {
        return res.status(400).json({
            "value": false
        })
    }
    else if (token) {
        jwt.verify(token, `${process.env.SECRET_KEY}`, (err, decoded) => {
            if (err) {
                return res.status(400).json({
                    "value": false
                })
            }
            else {
                res.status(200).json({
                    "value": true
                })
                return
            }
        })
    }
})
router.post("/signup", async (req, res) => {
    try {
        const { email, password, name } = req.body
        if (!email || !password || !name) {
            res.status(400).json({
                "message": "incomplete information"
            })
            return
        }
        if (email.length <= 12) {
            res.status(400).json({
                "message": "Invalid Email Please Enter valid Email"
            })
            return
        }
        if (password.length <= 8) {
            res.status(400).json({
                "message": "Password length must be greater than 8"
            })
            return
        }
        if (name.length < 3) {
            res.status(400).json({
                "message": "Name lenght must be greater then 3"
            })
            return
        }
        const finduser = await customer.findOne({ email })
        if (finduser) {
            if (finduser.verify === true) {
                return res.status(400).json({ "message": "Email already registered!" });
            } else {
                const verifyPin = Math.floor(Math.random() * 9000) + 1000;
                await customer.updateOne({ email }, { $set: { verify: verifyPin } });
                return res.status(200).json({
                    message: "Unverified account. Verification pin updated.",
                    value: true,
                });
            }
        }
        const verifyPin = Math.floor(Math.random() * 9000) + 1000;
        const hashpassword = await bcrypt.hash(password, 12)
        const createuser = await customer.create({
            name: name,
            email: email,
            password: hashpassword,
            verify: verifyPin,
        })
        //await createuser.save()
        res.status(200).json({
            "message": "Successfuly create your accound",
            "value": true
        })
    } catch (error) {
        res.status(400).json({
            "message": error
        })

    }
})

router.post("/login", async (req, res) => {
    try {
        const { Lemail, Lpassword } = req.body
        const email = Lemail
        const password = Lpassword
        if (!email || !password) {
            res.status(400).json({
                "message": "incomplete information"
            })
            return
        }
        const finduser = await customer.findOne({ email })
        if (!finduser) {
            res.status(400).json({
                "message": "Email not found"
            })
            return
        }
        const passcompare = await bcrypt.compare(password, finduser.password)
        if (!passcompare) {
            res.status(400).json({
                "failmessage": "Incorrect email or password"
            })
            return
        }
        if (passcompare) {
            const token = jwt.sign({ name: finduser.name, email: finduser.email }, process.env.SECRET_KEY)
            res.cookie("token", token)
            res.status(200).json({
                "message": "Login sucessfuly",
                "value": true
            })
            return
        }
    } catch (error) {
        res.status(400).json({
            "message": error
        })

    }
})
router.post("/verify", async (req, res) => {
    try {
        const { email, pin } = req.body
        const finduser = await customer.findOne({ email })
        if (!email) {
            res.status(400).json({
                "message": "Email could not found !! sign up again"
            })
            return
        }
        if (finduser) {
            if (finduser.verify != pin) {
                return res.status(400).json({
                    "message": "Incorrect Pin !!"
                })
            }
            else if (finduser.verify == pin) {
                finduser.verifyed = true
                await finduser.save()
                return res.status(200).json({
                    "message": "Verification sucessfuly",
                    "value": false
                })
            }
        }
    } catch (error) {
        res.status(400).json({
            "message": error
        })
    }
})
router.get("/logout", (req, res) => {
    try {
        res.clearCookie("token")
        res.status(200).json({
            "message": "Successfully Logout"
        })
    } catch (error) {
        res.status(500).json(error)
    }
})
module.exports = router