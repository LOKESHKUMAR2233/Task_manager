const api = "http://localhost:3000/tasks";

async function loadTasks() {
    const response = await fetch(api);
    const tasks = await response.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        list.innerHTML += `
            <li>
                <b>${task.title}</b> -
                ${task.description}
                [${task.status}]
                <button onclick="completeTask('${task._id}')">
                    Complete
                </button>
                <button onclick="deleteTask('${task._id}')">
                    Delete
                </button>
            </li>
        `;
    });
}

async function addTask() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    await fetch(api, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title,
            description
        })
    });

    loadTasks();
}

async function completeTask(id) {
    await fetch(`${api}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            status: "Completed"
        })
    });

    loadTasks();
}

async function deleteTask(id) {
    await fetch(`${api}/${id}`, {
        method: "DELETE"
    });

    loadTasks();
}

loadTasks();