import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

import {
  FaEdit,
  FaTrash,
  FaCheck,
  FaPlus
} from "react-icons/fa";

import {
  getTasks,
  createTask,
  deleteTask,
  updateTask
} from "./api/taskApi";

import "./App.css";


function App() {

  const [tasks, setTasks] = useState([]);

  const [editId, setEditId] = useState(null);

  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    status: "Pending",
    priority: "Medium"
  });


  const fetchTasks = async () => {
    try {

      const response = await getTasks();

      setTasks(response.data);

    } catch (error) {

      toast.error("Unable to load tasks");

    }
  };


  useEffect(() => {

    fetchTasks();

  }, []);



  const addTask = async () => {

    if (!newTask.title) {

      toast.error("Enter task title");

      return;

    }


    try {

      if (editId) {

        await updateTask(editId, newTask);

        toast.success("Task updated");

        setEditId(null);

      } 
      else {

        await createTask(newTask);

        toast.success("Task added");

      }


      setNewTask({
        title: "",
        description: "",
        status: "Pending",
        priority: "Medium"
      });


      fetchTasks();


    } catch {

      toast.error("Something went wrong");

    }

  };



  const removeTask = async (id) => {

    await deleteTask(id);

    toast.success("Task deleted");

    fetchTasks();

  };



  const completeTask = async (id) => {

    await updateTask(id, {
      status: "Completed"
    });


    toast.success("Task completed");

    fetchTasks();

  };



  const editTask = (task) => {

    setNewTask({

      title: task.title,

      description: task.description,

      status: task.status,

      priority: task.priority || "Medium"

    });


    setEditId(task._id);

  };



  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;


  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;


  const highPriorityTasks = tasks.filter(
    (task) => task.priority === "High"
  ).length;



  return (

    <div className="container">


      <Toaster position="top-right" />



      <h1>
        🚀 TaskMaster Pro
      </h1>


      <p>
        Manage your daily tasks efficiently
      </p>



      <div className="input-box">


        <input
          placeholder="Task title"
          value={newTask.title}
          onChange={(e) =>
            setNewTask({
              ...newTask,
              title: e.target.value
            })
          }
        />



        <input
          placeholder="Description"
          value={newTask.description}
          onChange={(e) =>
            setNewTask({
              ...newTask,
              description: e.target.value
            })
          }
        />



        <select
          value={newTask.priority}
          onChange={(e) =>
            setNewTask({
              ...newTask,
              priority: e.target.value
            })
          }
        >

          <option value="High">
            High
          </option>

          <option value="Medium">
            Medium
          </option>

          <option value="Low">
            Low
          </option>


        </select>



        <button onClick={addTask}>

          <FaPlus />

          {editId ? "Update Task" : "Add Task"}

        </button>


      </div>





      <div className="dashboard">


        <div className="card">
          📋 Total: {tasks.length}
        </div>


        <div className="card">
          ✅ Completed: {completedTasks}
        </div>


        <div className="card">
          ⏳ Pending: {pendingTasks}
        </div>


        <div className="card">
          🔥 High Priority: {highPriorityTasks}
        </div>


      </div>





      <h2>
        Tasks
      </h2>





      {tasks.map((task) => (

        <div
          className="task-card"
          key={task._id}
        >


          <h3>
            {task.title}
          </h3>


          <p>
            {task.description}
          </p>


          <p>
            📌 Status: {task.status}
          </p>


          <p>
            🔥 Priority: {task.priority}
          </p>



          <button onClick={() => editTask(task)}>

            <FaEdit />

            Edit

          </button>



          <button onClick={() => completeTask(task._id)}>

            <FaCheck />

            Complete

          </button>



          <button onClick={() => removeTask(task._id)}>

            <FaTrash />

            Delete

          </button>


        </div>

      ))}



    </div>

  );

}


export default App;