class Task {
  constructor(title, description, category, dueDate) {
    this.title = title;
    this.description = description;
    this.category = category;
    this.dueDate = dueDate;
    this.completed = false;
  }
  markComplete() {
    this.completed = true;
  }
}

let tasks = [];

// Correct IDs as per your HTML
const addTaskBtn = document.getElementById("btnAdd");

addTaskBtn.addEventListener("click", () => {
  const title = document.getElementById("title").value;
  const description = document.getElementById("desc").value;
  const category = document.getElementById("cat").value;
  const dueDate = document.getElementById("date").value;

  if (!title || !description || !category || !dueDate) {
    alert("Please fill all fields");
    return;
  }

  const newTask = new Task(title, description, category, dueDate);
  tasks.push(newTask);

  clearInputs();
  renderTasks();
  updateDashboard();
});

function clearInputs() {
  document.getElementById("title").value = "";
  document.getElementById("desc").value = "";
  document.getElementById("cat").value = "";
  document.getElementById("date").value = "";
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  const search = document.getElementById("find").value.toLowerCase();
  const statusFilter = document.getElementById("filter").value;

  for (let task of tasks) {
    const isOverdue = new Date(task.dueDate) < new Date() && !task.completed;

    if (
      !task.title.toLowerCase().includes(search) &&
      !task.category.toLowerCase().includes(search)
    ) continue;

    if (statusFilter === "complete" && !task.completed) continue;
    if (statusFilter === "pending" && task.completed) continue;
    if (statusFilter === "overdue" && !isOverdue) continue;

    const card = document.createElement("div");
    card.classList.add("task-card");
    if (task.completed) card.classList.add("completed");
    if (isOverdue) card.classList.add("overdue");

    card.innerHTML = `
      <h3>${task.title}</h3>
      <p>${task.description}</p>
      <p><b>Category:</b> ${task.category}</p>
      <p><b>Due:</b> ${task.dueDate}</p>
    `;

    const completeBtn = document.createElement("button");
    completeBtn.innerText = "Complete";
    completeBtn.onclick = () => {
      task.markComplete();
      renderTasks();
      updateDashboard();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = () => {
      tasks = tasks.filter(t => t !== task);
      renderTasks();
      updateDashboard();
    };

    card.appendChild(completeBtn);
    card.appendChild(deleteBtn);

    list.appendChild(card);
  }
}

function updateDashboard() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const overdue = tasks.filter(t => new Date(t.dueDate) < new Date() && !t.completed).length;
  const pending = total - completed;

  document.getElementById("total").innerText = `Total: ${total}`;
  document.getElementById("done").innerText = `Completed: ${completed}`;
  document.getElementById("wait").innerText = `Pending: ${pending}`;
  document.getElementById("late").innerText = `Overdue: ${overdue}`;
}

document.getElementById("find").addEventListener("input", renderTasks);
document.getElementById("filter").addEventListener("change", renderTasks);
