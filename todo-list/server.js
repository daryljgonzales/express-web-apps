const express = require('express');
const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({extended:true}))

let TASKS = [];

app.get("/", (req, res) => {
  console.log("Request received at the / endpoint");
  const incompleteTasks = TASKS.filter(task => task.isCompleted === false);
  const completedTasks = TASKS.filter(task => task.isCompleted === true);
  return res.render("home.ejs", {incTaskList:incompleteTasks, comTaskList:completedTasks, numTasks:TASKS.length
  });
});

app.get("/completed-tasks", (req, res) => {
  console.log("Request received at the /completed-tasks endpoint");
  const incompleteTasks = [];
  const completedTasks = TASKS.filter(task => task.isCompleted === true);
  return res.render("home.ejs", {incTaskList:incompleteTasks, comTaskList:completedTasks, numTasks:TASKS.length});
});

app.post("/add-task", (req, res) => {
  console.log("POST request received at the /add-task endpoint");
  console.log("New task added:");
  console.log(req.body);

  const task = {
    id: TASKS.length,
    name: req.body.tbTaskName,
    isCompleted: false
  }

  TASKS.push(task);
  return res.redirect("/");
});

app.post("/update-task/:id", (req, res) => {
  console.log("POST request received at the /update-task endpoint");
  const updatedId = Number(req.params.id);
  const updatedStatus = req.body.cbIsCompleted === "on";
  for (let task of TASKS) {
    if (task.id === updatedId) {
      task.isCompleted = updatedStatus;
    }
  }
  return res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
