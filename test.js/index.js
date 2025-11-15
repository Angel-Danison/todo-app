let form = document.getElementById("form");
let tbody = document.querySelector("tbody");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


window.addEventListener("load", function () {
  displayTasks(tasks);
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let task = document.getElementById("task").value.trim();
  let priority = document.getElementById("priority").value;

  if (task === "" || priority === "") {
    alert("Please enter the necessary details");
    return;
  }

  let taskObj = {
    task: task,
    priority: priority,
  };

  tasks.push(taskObj);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks(tasks);

  document.getElementById("task").value = "";
  document.getElementById("priority").value = "";
});

function displayTasks(tasks) {
  tbody.innerHTML = "";

  tasks.forEach(function (elem, index) {
    let tr = document.createElement("tr");

    let tdTask = document.createElement("td");
    tdTask.innerText = elem.task;

    let tdPriority = document.createElement("td");
    tdPriority.innerText = elem.priority;

    let tdDelete = document.createElement("td");
    let btn = document.createElement("button");
    btn.innerText = "Delete";
    btn.style.backgroundColor = "red";
    btn.style.color = "white";
    btn.addEventListener("click", function () {
      deleteTask(index);
    });

    tdDelete.appendChild(btn);

    tr.append(tdTask, tdPriority, tdDelete);
    tbody.appendChild(tr);
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks(tasks);
}
