const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const filterInput = document.getElementById("filter-input");

// Add To-Do
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const task = todoInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) {
    alert("Please fill in both fields!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    ${task} <span>(${date})</span>
    <button class="delete-btn">Delete</button>
  `;

  todoList.appendChild(li);

  // Reset form
  todoInput.value = "";
  dateInput.value = "";
});

// Delete To-Do
todoList.addEventListener("click", function(e) {
  if (e.target.classList.contains("delete-btn")) {
    e.target.parentElement.remove();
  }
});

// Filter To-Do
filterInput.addEventListener("keyup", function(e) {
  const filterText = e.target.value.toLowerCase();
  document.querySelectorAll("#todo-list li").forEach(function(item) {
    const text = item.textContent.toLowerCase();
    if (text.includes(filterText)) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
});
