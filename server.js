const app = require("./src/app")
const config = require("./src/config/config")

const PORT = config.Port

app.listen(PORT, ()=> {
    console.log(`server is running at http://localhost:${PORT}`)
})