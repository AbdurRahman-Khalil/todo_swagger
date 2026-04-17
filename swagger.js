const swaggerAutogen = require("swagger-autogen")();

const doc = {
    info: {
        title: "Todo API",
        description: "A simple API for managing todos",        
    },
    host: "localhost:5000",
    schemes: ["http"],
};

const outputFile = "./swagger_output.json";
const endpointFiles = ["./server.js"];

swaggerAutogen(outputFile, endpointFiles, doc);