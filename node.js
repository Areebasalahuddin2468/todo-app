 const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");
    const themeToggle = document.querySelector(".theme-toggle");

    window.onload = () => {
      loadTasks();
      if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        themeToggle.textContent = "☀️";
      }
    };

    function addTask() {
      const taskText = taskInput.value.trim();
      if (taskText === "") {
        alert("Please enter a task!");
        return;
      }
      createTaskElement(taskText, false);
      saveTasks();
      taskInput.value = "";
    }

    function createTaskElement(text, completed) {
      const li = document.createElement("li");
      li.innerHTML = `
        <span onclick="toggleComplete(this)">${text}</span>
        <div class="btn-group">
          <button class="edit-btn" onclick="editTask(this)">Edit</button>
          <button class="delete-btn" onclick="removeTask(this)">Delete</button>
        </div>
      `;
      if (completed) li.classList.add("completed");
      taskList.appendChild(li);
    }

    function toggleComplete(task) {
      task.parentElement.classList.toggle("completed");
      saveTasks();
    }

    function removeTask(button) {
      button.parentElement.parentElement.remove();
      saveTasks();
    }

    function editTask(button) {
      const li = button.parentElement.parentElement;
      const span = li.querySelector("span");
      const newTask = prompt("Edit your task:", span.innerText);
      if (newTask !== null && newTask.trim() !== "") {
        span.innerText = newTask.trim();
        saveTasks();
      }
    }

    function clearAll() {
      if (confirm("Are you sure you want to clear all tasks?")) {
        taskList.innerHTML = "";
        localStorage.removeItem("tasks");
      }
    }

    function saveTasks() {
      const tasks = [];
      document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
          text: li.querySelector("span").innerText,
          completed: li.classList.contains("completed")
        });
      });
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function loadTasks() {
      const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      tasks.forEach(task => {
        createTaskElement(task.text, task.completed);
      });
    }

    function toggleTheme() {
      document.body.classList.toggle("dark");
      if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
      } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
      }
    }