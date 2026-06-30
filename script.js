// ==========================
// Select Elements
// ==========================

const inputBox = document.getElementById("input-box");
const addBtn = document.getElementById("add-btn");
const listContainer = document.getElementById("list-container");
const totalTask = document.getElementById("total-task");
const completedTask = document.getElementById("completed-task");
const clearBtn = document.getElementById("clear-btn");

// ==========================
// Add Task
// ==========================

function addTask() {

    if (inputBox.value.trim() === "") {

        alert("Please enter a task.");
        return;

    }

    let li = document.createElement("li");

    li.innerHTML = `
        <div class="task">
            <i class="fa-regular fa-circle"></i>
            <span>${inputBox.value}</span>
        </div>

        <button class="delete">
            <i class="fa-solid fa-trash"></i>
        </button>
    `;

    listContainer.appendChild(li);

    inputBox.value = "";

    saveData();
    updateCounter();

}

// ==========================
// Add Button
// ==========================

addBtn.addEventListener("click", addTask);

// ==========================
// Enter Key
// ==========================

inputBox.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addTask();

    }

});

// ==========================
// Click Events
// ==========================

listContainer.addEventListener("click", function (e) {

    // Delete Task

    if (e.target.closest(".delete")) {

        e.target.closest("li").remove();

        saveData();
        updateCounter();

    }

    // Complete Task

    else if (e.target.closest(".task")) {

        let task = e.target.closest("li");

        let icon = task.querySelector(".task i");

        let text = task.querySelector(".task span");

        task.classList.toggle("completed");

        if (task.classList.contains("completed")) {

            icon.className = "fa-solid fa-circle-check";
            text.style.textDecoration = "line-through";
            text.style.color = "gray";

        } else {

            icon.className = "fa-regular fa-circle";
            text.style.textDecoration = "none";
            text.style.color = "#000";

        }

        saveData();
        updateCounter();

    }

});

// ==========================
// Update Counter
// ==========================

function updateCounter() {

    let total = listContainer.querySelectorAll("li").length;

    let completed = listContainer.querySelectorAll(".completed").length;

    totalTask.innerText = total;

    completedTask.innerText = completed;

}

// ==========================
// Save Local Storage
// ==========================

function saveData() {

    localStorage.setItem("todo-data", listContainer.innerHTML);

}

// ==========================
// Load Local Storage
// ==========================

function showTask() {

    listContainer.innerHTML = localStorage.getItem("todo-data") || "";

    updateCounter();

}

showTask();

// ==========================
// Clear Completed Tasks
// ==========================

clearBtn.addEventListener("click", function () {

    let completedTasks = document.querySelectorAll(".completed");

    completedTasks.forEach(task => {

        task.remove();

    });

    saveData();
    updateCounter();

});