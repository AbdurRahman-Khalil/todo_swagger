const todoRoutes = require('express').Router();

const { getTodos, createTodo, updateTodo, deleteTodo } = require('../controllers/TodoControllers');


todoRoutes.get("/todos", getTodos); 
todoRoutes.post("/todos", createTodo); 
todoRoutes.put("/todos/:id", updateTodo); 
todoRoutes.delete("/todos/:id", deleteTodo); 

module.exports = todoRoutes;