//part 1 and 2 erd and schema
https://drive.google.com/file/d/1ZeQNJn9SWc7DPbHx7SG6rB4FaoQL9zv8/view?usp=sharing
//open with Draw.io☝️☝️

//part 3 create data base on xampp 👇👇

CREATE DATABASE retail_store;
CREATE TABLE Suppliers (
    SupplierID    INT AUTO_INCREMENT PRIMARY KEY,
    SupplierName  VARCHAR(100) NOT NULL,
    ContactNumber VARCHAR(20)
);

CREATE TABLE Products (
    ProductID     INT AUTO_INCREMENT PRIMARY KEY,
    ProductName   VARCHAR(100)  NOT NULL,
    Price         DECIMAL(10,2) NOT NULL,
    StockQuantity INT           NOT NULL DEFAULT 0,
    SupplierID    INT,
    FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
);

CREATE TABLE Sales (
    SaleID       INT AUTO_INCREMENT PRIMARY KEY,
    ProductID    INT  NOT NULL,
    QuantitySold INT  NOT NULL,
    SaleDate     DATE NOT NULL,
    FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
);
