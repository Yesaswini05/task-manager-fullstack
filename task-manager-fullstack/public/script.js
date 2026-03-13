function loadTasks() {
  fetch("/tasks")
    .then(res => res.json())
    .then(tasks => {
      const list = document.getElementById("taskList");
      list.innerHTML = "";

      tasks.forEach(t => {
        list.innerHTML += `
          <tr>
            <td>${t.task}</td>
            <td class="${t.priority.toLowerCase()}">${t.priority}</td>
            <td>
              <button class="delete-btn" onclick="del('${t._id}')">
                Delete
              </button>
            </td>
          </tr>`;
      });
    });
}

function addTask() {
  fetch("/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      task: document.getElementById("task").value,
      priority: document.getElementById("priority").value
    })
  }).then(loadTasks);
}

function del(id) {
  fetch("/tasks/" + id, { method: "DELETE" })
    .then(loadTasks);
}

loadTasks();