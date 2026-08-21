const express = require('express'); 
const db = require('./config/db');
const Router = require('./router/restaurantsRouter');
const app = express();

app.use(express.json());
app.use('/', Router);

app.listen(4000, () => {
    console.log('Server is running on port 4000');
})