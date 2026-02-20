require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT;

// Middleware
 app.use(express.json());

//  Bonus
 app.use((req, res, next) => {
        console.log(`Request from Method: ${req.method} Url: ${req.url}`);
        next();
    });

// GET Method
app.get('/', (req, res) => {
    res.send('My week two API');
});

app.get('/user/:id', (req, res) => {
    const id = req.params.id;
    res.send(`User ${id} profile`);
});

// POST Method
app.post('/user', (req, res) => {
    // Error Handling
    const {name, email} = req.body;
    if (!name || !email) return res.status(400).json({message: 'missing data'});
     res.send(`Hello! ${name}`);
}); 

app.listen(port , () => {
    console.log(`App is listening to port ${port}`);
});