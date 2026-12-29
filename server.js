//part 1 and 2 erd and schema
// https://drive.google.com/file/d/1ZeQNJn9SWc7DPbHx7SG6rB4FaoQL9zv8/view?usp=sharing
//open with Draw.io☝️☝️

//part 3 create data base on xampp 👇👇

// CREATE DATABASE retail_store;


// CREATE TABLE Products (
//     ProductID     INT AUTO_INCREMENT PRIMARY KEY,
//     ProductName   VARCHAR(100)  NOT NULL,
//     Price         DECIMAL(10,2) NOT NULL,
//     StockQuantity INT           NOT NULL DEFAULT 0,
//     SupplierID    INT,
//     FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
// );


// CREATE TABLE Suppliers (
//     SupplierID    INT AUTO_INCREMENT PRIMARY KEY,
//     SupplierName  VARCHAR(100) NOT NULL,
//     ContactNumber VARCHAR(20)
// );


// CREATE TABLE Sales (
//     SaleID       INT AUTO_INCREMENT PRIMARY KEY,
//     ProductID    INT  NOT NULL,
//     QuantitySold INT  NOT NULL,
//     SaleDate     DATE NOT NULL,
//     FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
// );

const express = require('express');
const mysql = require('mysql2/promise');
const { error } = require('node:console');

const app = express();
app.use(express.json());

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'retail_store',
    port: 3000,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

app.post('/products', async (req,res)=>{

    try {
        const { ProductName, Price, StockQuantity, SupplierID } = req.body;

        const [result] = await pool.query(
            `INSERT INTO Products
            (ProductName, Price, StockQuantity, SupplierID)
            VALUES (?, ?, ?, ?)`,
            [ProductName, Price, StockQuantity, SupplierID]
        );

        res.json({
            ProductID: result.insertId ,
            message: 'Product added successfully'
            
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/products', async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM Products'
        );

        res.json(rows);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/products/:id', async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM Products WHERE ProductID = ?',
            [req.params.id]
        );

        res.json(rows);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.patch('/products/:id', async (req, res) => {
    try {
        const id = req.params.id;

        const { ProductName, Price, StockQuantity, SupplierID } = req.body;

        const [result] = await pool.query(
            `UPDATE Products
             SET ProductName = COALESCE(?, ProductName),
                 Price = COALESCE(?, Price),
                 StockQuantity = COALESCE(?, StockQuantity),
                 SupplierID = COALESCE(?, SupplierID)
             WHERE ProductID = ?`,
            [ProductName ?? null, Price ?? null,
             StockQuantity ?? null, SupplierID ?? null, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.json({ message: 'Product updated successfully' });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.delete('/products/:id', async (req, res) => {
    try {
        const id = req.params.id;

        const [result] = await pool.query(
            'DELETE FROM Products WHERE ProductID = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.json({ message: 'Product deleted successfully' });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/suppliers', async (req, res) => {
    try {
        const { SupplierName, ContactNumber } = req.body;

        const [result] = await pool.query(
            `INSERT INTO Suppliers
            (SupplierName, ContactNumber)
            VALUES (?, ?)`,
            [SupplierName, ContactNumber]
        );

        res.status(201).json({
            SupplierID: result.insertId,
            message: 'Supplier added successfully'
            
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/suppliers', async(req,res)=>{
    try {
        const [rows] = await pool.query(`select * from supp;iers`);
        
        res.json(rows);

        
    } catch (error) {
        res.status(500).json({error:err.message})
    }

});

app.patch('/suppliers/:id', async (req, res) => {
    try {
        const id = req.params.id;

        const { SupplierName, ContactNumber } = req.body;

        const [result] = await pool.query(
            `UPDATE Suppliers
             SET SupplierName = COALESCE(?, SupplierName),
                 ContactNumber = COALESCE(?, ContactNumber)
             WHERE SupplierID = ?`,
            [SupplierName ?? null, ContactNumber ?? null, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Supplier not found'
            });
        }

        res.json({
            message: 'Supplier updated successfully'
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.delete('/suppliers/:id', async (req , res)=>{
    try {
        const id = req.params.id
        const [result] = await pool.query (
            'DELETE FROM suppliers WHERE suppllierID = ?',
            [id]
        )
        if (result.affectedRows ===0) {
            return res.status (404).json({
                message: 'Product not found'
            });
        }
        res.json ({message:'suppliers deleted successfully'})
        
    } catch (error) {
        res.status(500).json({err:error.message})
    }
});

app.post('/sales',async (req , res)=>{
    try {
        const {ProductID, QuantitySold, SaleDate }=req.body;
        const [result] = await pool.query(
            `INSERT INTO Sales
            (ProductID, QuantitySold, SaleDate)
            VALUES (?, ?, ?)`,
            [ProductID, QuantitySold, SaleDate]
        );
            res.status(201).json({
                SaleId: result.insertId,
                message: 'Sale recorded successfully'
        })
    } catch (err) {
        res.status(500).json ({error:err.message})

    }
});
app.get('/sales', async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM Sales'
        );

        res.json(rows);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.get('/sales/product/:id', async (req, res) => {
    try {
        const id = req.params.id;

        const [rows] = await pool.query(
            'SELECT * FROM Sales WHERE ProductID = ?',
            [id]
        );

        res.json(rows);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.post('/add-category', async (req, res) => {
    try {
        await pool.query(
            'ALTER TABLE Products ADD Category VARCHAR(100)'
        );

        res.json({
            message: 'Category added successfully'
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.delete('/admin/remove-category', async (req, res) => {
    try {
        await pool.query(
            'ALTER TABLE Products DROP COLUMN Category'
        );

        res.json({
            message: 'Category removed successfully'
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.patch('/admin/contact-number', async (req, res) => {
    try {
        await pool.query(
            'ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)'
        );

        res.json({
            message: 'ContactNumber modified successfully'
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.patch('/admin/product-name', async (req, res) => {
    try {
        await pool.query(
            'ALTER TABLE Products MODIFY ProductName VARCHAR(100) NOT NULL'
        );

        res.json({
            message: 'ProductName is now NOT NULL'
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.post('/insert-data', async (req, res) => {
    try {

        
        const [supplier] = await pool.query(
            `INSERT INTO Suppliers (SupplierName, ContactNumber)
             VALUES (?, ?)`,
            ['FreshFoods', '01001234567']
        );

        const supplierID = supplier.insertId;

        
        const [milk] = await pool.query(
            `INSERT INTO Products
             (ProductName, Price, StockQuantity, SupplierID)
             VALUES (?, ?, ?, ?)`,
            ['Milk', 15, 50, supplierID]
        );

        
        await pool.query(
            `INSERT INTO Products
             (ProductName, Price, StockQuantity, SupplierID)
             VALUES (?, ?, ?, ?)`,
            ['Bread', 10, 30, supplierID]
        );

        
        await pool.query(
            `INSERT INTO Products
             (ProductName, Price, StockQuantity, SupplierID)
             VALUES (?, ?, ?, ?)`,
            ['Eggs', 20, 40, supplierID]
        );

        
        await pool.query(
            `INSERT INTO Sales
             (ProductID, QuantitySold, SaleDate)
             VALUES (?, ?, ?)`,
            [milk.insertId, 2, '2025-05-20']
        );

        res.status(201).json({
            message: 'Data inserted successfully'
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.patch('/update-bread', async (req, res) => {
    try {

        const [result] = await pool.query(
            `UPDATE Products
             SET Price = ?
             WHERE ProductName = ?`,
            [25, 'Bread']
        );

        res.json({
            message: 'Bread price updated successfully'
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.delete('/delete-eggs', async (req, res) => {
    try {

        const [result] = await pool.query(
            `DELETE FROM Products
             WHERE ProductName = ?`,
            ['Eggs']
        );

        res.json({
            message: 'Eggs deleted successfully'
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.get('/reports/total-sold', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT
                Products.ProductName,
                COALESCE(SUM(Sales.QuantitySold), 0) AS TotalSold
            FROM Products
            LEFT JOIN Sales
            ON Products.ProductID = Sales.ProductID
            GROUP BY Products.ProductID, Products.ProductName
        `);

        res.json(rows);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.get('/reports/highest-stock', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT *
            FROM Products
            ORDER BY StockQuantity DESC
            LIMIT 1
        `);

        res.json(rows);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.get('/reports/suppliers-f', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT *
            FROM Suppliers
            WHERE SupplierName LIKE 'F%'
        `);

        res.json(rows);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.get('/reports/never-sold', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT Products.*
            FROM Products
            LEFT JOIN Sales
            ON Products.ProductID = Sales.ProductID
            WHERE Sales.SaleID IS NULL
        `);

        res.json(rows);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.get('/reports/sales-details', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT
                Products.ProductName,
                Sales.QuantitySold,
                Sales.SaleDate
            FROM Sales
            INNER JOIN Products
            ON Sales.ProductID = Products.ProductID
        `);

        res.json(rows);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



const port = 3000
app.listen(port, () => {
    console.log('Server running on port 3000');
});

//Q 14,15,16 👇👇👇
// CREATE USER 'store_manager'@'localhost'
// IDENTIFIED BY 'Store@123';
////////////////////////////////////////
//GRANT SELECT, INSERT, UPDATE
// ON retail_store.*
// TO 'store_manager'@'localhost';
/////////////////////////////////////////
// REVOKE UPDATE
// ON retail_store.*
// FROM 'store_manager'@'localhost';
/////////////////////////////////////////
// GRANT DELETE
// ON retail_store.Sales
// TO 'store_manager'@'localhost';