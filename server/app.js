const express = require('express');
const app = express();
const router = require('./routes/route');

// Middleware & Routes
app.use(express.json());
app.use(router);

module.exports = app;
