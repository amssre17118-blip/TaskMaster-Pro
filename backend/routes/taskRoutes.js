const express = require("express");
const router = express.Router();

const Task = require("../models/Task");


// Get all tasks
router.get("/", async (req, res) => {

    try {
        const tasks = await Task.find();
        res.json(tasks);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }

});


// Create a new task
router.post("/", async (req, res) => {

    try {

        const task = new Task(req.body);

        const savedTask = await task.save();

        res.json(savedTask);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

// Delete a task
router.delete("/:id", async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(req.params.id);

        res.json({
            message: "Task deleted successfully",
            task: deletedTask
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
// Update task status
router.put("/:id", async (req, res) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedTask);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
// Update task
router.put("/:id", async (req, res) => {
    try {

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedTask);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});
module.exports = router;