const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Função para adicionar tarefa
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Digite uma tarefa!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${taskText}</span>
    <div>
      <button class="doneBtn">✔</button>
      <button class="deleteBtn">✖</button>
    </div>
  `;

  // Botão concluir
  li.querySelector(".doneBtn").addEventListener("click", () => {
    li.classList.toggle("done");
  });

  // Botão excluir
  li.querySelector(".deleteBtn").addEventListener("click", () => {
    li.remove();
  });

  taskList.appendChild(li);
  taskInput.value = "";
  taskInput.focus();
}

// Evento no botão
addBtn.addEventListener("click", addTask);

// Adicionar com Enter
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});
