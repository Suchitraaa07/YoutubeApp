import dotenv from 'dotenv';

dotenv.config({
    path: './.env'
});

const { app } = await import('./app.js');
const { default: connectDB } = await import('./db/index.js');


connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running on port ${process.env.PORT || 8000}`)
    })
})
.catch((err) => {
    console.log('Error connecting to database', err)
})
