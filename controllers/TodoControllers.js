const Todo = require('../models/Todo');


const getTodos = () => async (req, res) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createTodo = () => async (req, res) => {
    try {
        const todo = new Todo({
            title: req.body.title,
        });
        const newTodo = await todo.save();
        res.status(201).json(newTodo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateTodo = () => async (req, res) => {
    try {
        const todo = await Todo.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title,
                completed: req.body.completed,
            },
            { new: true }
        );
        res.json(todo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteTodo = () => async (req, res) => {
    try {
        await Todo.findByIdAndDelete(req.params.id);
        res.json({ message: 'Todo deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getTodos,
    createTodo,
    updateTodo,
    deleteTodo
};