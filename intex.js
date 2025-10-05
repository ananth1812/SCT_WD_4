document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const taskDate = document.getElementById("taskDate");
  const addBtn = document.getElementById("addBtn");
  const taskList = document.getElementById("taskList");

  addBtn.addEventListener("click", addTask);

  function addTask() {
    const taskText = taskInput.value.trim();
    const dateValue = taskDate.value;

    if (!taskText) {
      alert("Please enter a task!");
      return;
    }

    const li = document.createElement("li");

    const taskSpan = document.createElement("span");
    taskSpan.classList.add("task-text");
    taskSpan.textContent = `${taskText} ${dateValue ? `(${new Date(dateValue).toLocaleString()})` : ""}`;

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.classList.add("complete");
    completeBtn.onclick = () => taskSpan.classList.toggle("completed");

    const editBtn = document.createElement("button");
    editBtn.textContent = "✎";
    editBtn.classList.add("edit");
    editBtn.onclick = () => {
      const newTask = prompt("Edit your task:", taskText);
      if (newTask) taskSpan.textContent = newTask;
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.classList.add("delete");
    deleteBtn.onclick = () => li.remove();

    actions.append(completeBtn, editBtn, deleteBtn);
    li.append(taskSpan, actions);
    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
  }
});
