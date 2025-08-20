function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();
  
    if (taskText === "") {
      alert("Veuillez entrer une tâche !");
      return;
    }
  
    const taskList = document.getElementById("taskList");
    const li = document.createElement("li");
    li.innerHTML = `
      <span onclick="toggleComplete(this)">${taskText}</span>
      <button onclick="removeTask(this)">❌</button>
    `;
  
    taskList.appendChild(li);
    taskInput.value = "";
  }
  
  function toggleComplete(element) {
    element.parentElement.classList.toggle("completed");
  }
  
  function removeTask(button) {
    const li = button.parentElement;
    li.remove();
  }
  