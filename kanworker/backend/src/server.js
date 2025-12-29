import 'reflect-metadata'
import app from './app.js'
import { AppDataSource } from './database/data-source.js'

AppDataSource.initialize()
  .then(() => {
    app.listen(3000, () => {
      console.log('🚀 Backend rodando em http://localhost:3000')
    })
  })
  .catch(err => console.error(err))
