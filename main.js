const express = require("express");
const cors = require("cors");
const app = express();

require("dotenv").config();

const dbConnection = require ("./config/dbConnection.config");
const userRouters = require ("./router/user.router");
const productRouters = require ("./router/product.router");

app.use(
   cors({
    origin: process.env.client_origin ? process.env.client_origin.split(",") : true,
    credentials: true,
   })
);

app.use(express.json);
app.use("/api/user", userRouters);

dbConnection();

const port = process.env.port;

app.listen (port, () => {
    console.log(`Server running on port ${port}`);
} );