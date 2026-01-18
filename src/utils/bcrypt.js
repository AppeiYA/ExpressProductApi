const bcrypt = require("bcrypt")

const saltRounds = 10

const HashPassword = async (password) => {
    try {
        const salt = await bcrypt.genSalt(saltRounds)
        return bcrypt.hash(password, salt)
    } catch (error) {
        console.log("Error hashing password :", error)
        throw error
    }
}

const ComparePassword = async (hashedPassword, password) => {
    try {
        const match = bcrypt.compare(password, hashedPassword)
        return match
    } catch (error) {
        console.log("Error comparing password : ", error)
    }
}

module.exports = {HashPassword, ComparePassword}