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
// 4. POST - Add a new item to the inventory
app.post('/items', (req, res) => {
    // The "Package" arrives in req.body
    const newItem = {
        name: req.body.name,
        type: req.body.type,
        effect: req.body.effect,
        price: req.body.price
    };

    // Validation: Make sure the user actually sent a name
    if (!newItem.name) {
        return res.status(400).json({ message: "Item name is required!" });
    }

    // Add it to our "items" array
    items.push(newItem);

    // Send back the updated item as a "Receipt"
    res.status(201).json({
        message: "Item added to inventory!",
        data: newItem
    });
});
// 5. DELETE - Remove an item by name
app.delete('/items/:itemName', (req, res) => {
    const nameFromUrl = req.params.itemName.toLowerCase();
    const itemIndex = items.findIndex(i => i.name.toLowerCase() === nameFromUrl);      
    if (itemIndex !== -1) {
        const deletedItem = items.splice(itemIndex, 1);
        res.json({
            message: "Item deleted from inventory!",
            data: deletedItem[0]
        });
    } else {
        res.status(404).json({ message: "Item not found!" });
    }
});
// Start Server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
  console.log(`View items at http://localhost:${port}/items`);
});