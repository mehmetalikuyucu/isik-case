const app = require('./app')
const sequelize = require('./config/database')
require('dotenv').config()
const port = process.env.PORT || 3000

app.listen(port, () => {

  console.log(`Example app listening on port ${port}`)
   sequelize.authenticate().then(() => {
    console.log('Connection has been established successfully.')
  }).catch(err => {
    console.error('Unable to connect to the database:', err)
  })
  sequelize.sync({ alter: process.env.IS_DEVELOPMENT === 'true' }).then(() => {
    console.log('All models were synchronized successfully.')
  }).catch(err => {
    console.error('An error occurred while synchronizing the models:', err)
  })
})