document.addEventListener("DOMContentLoaded", () => {
  loadBoard();

  const taskLists = document.querySelectorAll(".task-list");
  taskLists.forEach(list => {
    list.addEventListener("dragover", e => {
      e.preventDefault();
      const dragging = document.querySelector(".dragging");
      if (dragging) {
        list.appendChild(dragging);
      }
    });
  });
});

function addTask(status) {
  const taskText = prompt("Enter task description:");
  if (!taskText) return;

  const task = createTaskElement(taskText);
  document.getElementById(status).appendChild(task);
  saveBoard();
}

function createTaskElement(text) {
  const task = document.createElement("div");
  task.className = "task";
  task.textContent = text;
  task.draggable = true;

  task.addEventListener("dragstart", () => {
    task.classList.add("dragging");
  });

  task.addEventListener("dragend", () => {
    task.classList.remove("dragging");
    saveBoard();
  });

  task.addEventListener("dblclick", () => {
    if (confirm("Remove this task?")) {
      task.remove();
      saveBoard();
    }
  });

  return task;
}

function saveBoard() {
  const boardState = {
    todo: getTasks("todo"),
    doing: getTasks("doing"),
    done: getTasks("done")
  };
  localStorage.setItem("kanbanBoard", JSON.stringify(boardState));
}

function loadBoard() {
  const saved = localStorage.getItem("kanbanBoard");
  if (!saved) return;

  const boardState = JSON.parse(saved);
  ["todo", "doing", "done"].forEach(status => {
    const list = document.getElementById(status);
    list.innerHTML = "";
    boardState[status].forEach(text => {
      const task = createTaskElement(text);
      list.appendChild(task);
    });
  });
}

function getTasks(status) {
  return Array.from(document.getElementById(status).children).map(task => task.textContent);
}