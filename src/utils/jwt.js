const jwt = require("jsonwebtoken")
const { JwtSecret } = require("../config/config")

const secret = JwtSecret

const SignToken = async (userData) => {
    try{
        return await jwt.sign(userData, secret, {expiresIn: "1d"})
    }catch(err){
        console.log("Error signing token : ", err)
        throw err
    }
}

const VerifyToken = async (token) => {
    try {
        const decoded = await jwt.verify(token, secret);
        return {valid: true, user: decoded}
    } catch (error) {
        console.log("Error decoding token ", error)
        return {valid: false, user: null}
    }
}

module.exports={SignToken, VerifyToken}