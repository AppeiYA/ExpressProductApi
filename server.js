const app = require("./src/app")

const PORT = 3000

app.listen(PORT, ()=> {
    console.log(`server is running at http://localhost:${PORT}`)
})