import dotenenv from 'dotenv'

import monngoose from 'mongoose';   
import {DB_NAME} from './constants.js'

import exress from 'express'
import connectDB from './db/index.js';
const app = exress()

dotenenv.config({
    path: './.env'
})


connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running on port ${process.env.PORT || 8000}`)
    })
})
.catch((err) => {
    consle.log('Error connecting to database', err)
})