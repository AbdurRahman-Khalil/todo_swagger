const express = require('express');
const cors = require('cors');
require('dotenv').config();

const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require("./swagger_output.json");

const connectDB = require('./config/db');

const TodoRoutes = require('./routes/TodoRoutes');


// App
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Connection to DB
connectDB();


// Routes
app.use("/api", TodoRoutes);


// Server Listen
const PORT = process.env.PORT || 5000;

app.listen(
    PORT,
    () => console.log("🚀 Server is running on port:", PORT)
);