const express = require ('express')
const app = express()

const PORT = 3005

const db = require('./models')

db.sequelize.sync().then9(() => {
app. listen(PORT,
    () => console.log ('Sever Running at http://localhost:${PORT}')



)
})

 