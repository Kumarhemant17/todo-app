// Selecting input box and list container from DOM
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// Function to add a new task
function addTask() {
  // Check if input is empty
  if (inputBox.value === "") {
    alert("You must add a new task!!");
  } else {
    // Create a new <li> element
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li); // Add the task to the list
    let span = document.createElement("span"); // Create delete button (×)
    span.innerHTML = "\u00d7";
    // Append delete button inside the task
    li.appendChild(span);
  }
  inputBox.value = ""; // Clear input box after adding task
  saveData(); // Save updated list to localStorage
}
// Event delegation to handle click events on list items
listContainer.addEventListener(
  "click",
  function (e) {
    // If user clicks on task → mark as completed
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
      saveData();
      // If user clicks on delete button → remove task
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      saveData();
    }
  },
  false,
);
// Save tasks in browser localStorage
function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}
// Load saved tasks when page reloads
function showTask() {
  listContainer.innerHTML = localStorage.getItem("data");
}
showTask(); // Call function on page load
