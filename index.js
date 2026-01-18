// index.js
const express = require('express');
const items = require('./items.js'); // Import the inventory array

const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- ROUTES ---

// 1. Home Route
app.get('/', (req, res) => {
  res.send('Welcome to the Game API! Navigate to /items to see inventory.');
});

// 2. Get ALL Items
app.get('/items', (req, res) => {
    res.json(items);
});

// 3. Get a SINGLE Item by name (Dynamic Route)
// Example: http://localhost:3000/items/Health%20Potion
app.get('/items/:itemName', (req, res) => {
    const nameFromUrl = req.params.itemName.toLowerCase();
    const foundItem = items.find(i => i.name.toLowerCase() === nameFromUrl);

    if (foundItem) {
        res.json(foundItem);
    } else {
        res.status(404).json({ message: "Item not found!" });
    }
});
app.post('/item/:itemName',(req, res)=>{
    
})

// Start Server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
  console.log(`View items at http://localhost:${port}/items`);
});