import dotenenv from 'dotenv'

import monngoose from 'mongoose';   
import {DB_NAME} from './constants.js'

import express from 'express'
import connectDB from './db/index.js';
import {app} from './app.js'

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
    console.log('Error connecting to database', err)
})