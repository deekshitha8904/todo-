
// Getting HTML elements

const taskInput = document.getElementById("taskInput");

const addButton = document.getElementById("addButton");

const taskList = document.getElementById("taskList");


// Function to add a new task

function addTask() {

    // Get the text entered by the user

    const taskText = taskInput.value.trim();

    // Check if input is empty

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item

    const li = document.createElement("li");

    // Create task text

    const span = document.createElement("span");

    span.textContent = taskText;


    // Mark task as completed when clicked

    span.addEventListener("click", function() {

        li.classList.toggle("completed");

    });


    // Create delete button

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.classList.add("delete-btn");


    // Delete task when button is clicked

    deleteButton.addEventListener("click", function() {

        li.remove();

    });


    // Add elements to list item

    li.appendChild(span);

    li.appendChild(deleteButton);


    // Add task to the task list

    taskList.appendChild(li);


    // Clear input field

    taskInput.value = "";

}


// Add task when button is clicked

addButton.addEventListener("click", addTask);


// Add task when Enter key is pressed

taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});
