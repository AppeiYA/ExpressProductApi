const dotenv = require("dotenv")
dotenv.config()

module.exports = {
    Port: process.env.PORT || 5000,
    JwtSecret: process.env.JWT_SECRET
}