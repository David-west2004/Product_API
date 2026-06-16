// Import the Express library
const express = require('express');


// Create an Express application
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());


let products = [];


app.get('/', (req, res) => {
    res.send("Welcome to the Product API!");
});


// Endpoint to create a new product
app.post('/products', (req, res) => {
    const { name, price, size, } = req.body;

    if (!name || !price || !size) {
        return res.status(400).send("Missing required fields: name, price, and size are all required.");
    }

    const product = {
        id: Date.now().toString(), // Simple unique ID based on timestamp
        name,
        price,
        size
    };

    products.push(product);

    res.status(201).send("Product created successfully!");

})


// Endpoint to get a product by ID
app.get('/products/:id', (req, res) => {
    const { id } = req.params;
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).send("Product not found.");
    }
    res.json(product);
});

// Endpoint to get all products
app.get('/all_products', (req, res) => {
    res.json(products);
}) 


// Endpoint to update a product by ID
app.put('/update_products/:id', (req, res) => {
    const { id } = req.params;
    const { name, price, size } = req.body;
    const product = products.find(p => p.id === id);
    
    if (!product) {
        return res.status(404).send("Product not found.");
    }

    // Update the product with new values
    product.name = name || product.name;
    product.price = price || product.price;
    product.size = size || product.size;

    res.send("Product updated successfully!");
});


// Endpoint to delete a product by ID
app.delete('/delete_products/:id', (req, res) => {
    const { id } = req.params;
    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).send("Product not found.");
    }

    products.splice(productIndex, 1);
    return res.send("Product deleted successfully!");
});
         
    
        









app.listen(8080, () => {
    console.log('Server is running on port http://localhost:8080');
});