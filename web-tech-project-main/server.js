const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json())

// Serve static files from current directory
app.use(express.static(path.join(__dirname, 'public')));

// Optional: explicitly serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/api/order', (req, res) => {
    try{
        console.log('An order was posted:');
        console.log(req.body);
        return res.status(200).json({success: true});
    } catch (err){
        console.log(err);
        res.status(500).json({message: 'Internal Server Error!'});
    }
})

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
