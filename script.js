let taskInput = document.getElementById("task-input")
let taskDate = document.getElementById("task-date")
const addTaskBtn = document.getElementById("add-task-btn")
const taskList = document.getElementById("task-list")

const modalBg = document.getElementById("modal-bg")
const modalTaskInput = document.getElementById("modal-task-input")
const modalTaskDate = document.getElementById("modal-task-date")
const closeBtn = document.getElementById("close-btn")
const saveBtn = document.getElementById("save-btn")

let taskItems;

function addTask()
{
    let taskText = taskInput.value.trim()
    let taskTextDate = taskDate.value.trim()
    if(taskText !== "" && taskTextDate !== "")
    {
        taskItems = document.createElement("li")
        taskItems.innerHTML = `<span>${taskText}<br>${taskTextDate}</span>
        <button class="edit-btn">Editar</button>
        <button class="delete-btn">Eliminar</button>`
        const deleteBtn = taskItems.querySelector(".delete-btn")
        const editBtn = taskItems.querySelector(".edit-btn")
        deleteBtn.addEventListener("click", deleteTask)
        editBtn.addEventListener("click", editTask)
        taskList.appendChild(taskItems)
        taskInput.value = ""
        taskDate.value = ""
    }
}
function toggleComplete()
{
    this.classList.toggle("complete")
}
function deleteTask()
{
    this.parentElement.remove();
}
function editTask()
{
    currentTask = this.parentElement.querySelector("span")
    let [nombre, fecha] = currentTask.innerHTML.split("<br>")
    modalTaskInput.value = nombre
    modalTaskDate.value = fecha
    modalBg.style.display = "flex"
}
saveBtn.addEventListener("click", () => 
    {
        if(currentTask)
        {
            currentTask.innerHTML = `${modalTaskInput.value}<br>${modalTaskDate.value}`
        }
        modalBg.style.display = "none"
    })
closeBtn.addEventListener("click", () =>
{
    modalBg.style.display = "none"
})
addTaskBtn.addEventListener("click", addTask)
taskInput.addEventListener("keypress", function(e)
{
    if(e.key === "Enter")
    {
        addTask()
    }
})
taskList.addEventListener("click", function(e)
{
    if(e.target.tagName === "SPAN") 
    {
        e.target.classList.toggle("complete")
    }
})
taskList.addEventListener("click", function(e)
{
    if(e.target.classList.contains("delete-btn"))
    {
        e.target.parentElement.remove()
    }
})