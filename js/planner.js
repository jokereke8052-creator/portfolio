let tasks = [];

function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value;

    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push(task);

    const li = document.createElement("li");
    li.textContent = task;

    li.addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    const btn = document.createElement("button");
    btn.textContent = "Delete";

    btn.onclick = function () {
        li.remove();
    };

    li.appendChild(btn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}