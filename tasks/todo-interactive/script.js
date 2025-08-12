function toggleTask(item) {
      item.classList.toggle("completed");
    }
    
     function addTask() {
      let input = document.getElementById("task-input");
      let taskText = input.value.trim();

      if (taskText !== "") {
        let li = document.createElement("li");
        li.innerHTML = `${taskText} <span class="tick">✔</span>`;
        li.onclick = function() {
          toggleTask(li);
        };
        document.getElementById("todo-list").appendChild(li);
        input.value = "";
      } else {
        alert("Please enter a task!");
      }
    }