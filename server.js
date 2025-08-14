const mongoose = require('mongoose');
const dotEnv = require('dotenv');
dotEnv.config({
    path: './config.env',
});

process.on('unhandledRejection', err => {
    console.log('unhandledRejection', err.name, err.message);
    process.exit();
});

process.on('uncaughtException', err => {
    console.log('uncaughtException', err.name, err.message);
    process.exit();
})


const DB = process.env.DATABASE.replace('<PASSWORD>', process.env.DATABASE_PASSWORD);
mongoose.connect(DB)
    .then(() => console.log('db connected'))
// .catch(() => console.log('some error occurred'));


const app = require('./app');
const port = process.env.PORT || 3000;
const server = app.listen(port, () => {
    console.log(`App running on port: ${port}`);
});


