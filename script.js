let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
    let input = document.getElementById("task");

    if (input.value.trim() === "") return;

    tasks.push(input.value.trim());
    input.value = "";
    save();
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    show();
}

function show() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    tasks.forEach((task, i) => {
        let li = document.createElement("li");
        let span = document.createElement("span");

        span.textContent = task;

        span.onclick = () => {
            span.classList.toggle("done");
        };

        let btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.className = "delete";

        btn.onclick = () => {
            tasks.splice(i, 1);
            save();
        };

        li.append(span, btn);
        list.appendChild(li);
    });
}

show();