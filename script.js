const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Функція для створення нового завдання
function addTask() {
    const taskText = input.value.trim();
    
    if (taskText === "") {
        alert("Будь ласка, введіть завдання!");
        return;
    }

    const li = document.createElement('li');
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn">Видалити</button>
    `;

    // Додаємо можливість відмічати виконане
    li.querySelector('span').onclick = function() {
        li.classList.toggle('completed');
    };

    li.querySelector('.delete-btn').onclick = function() {
        li.remove();
    };

    todoList.appendChild(li);

    input.value = "";
}

// Клік по кнопці
addBtn.addEventListener('click', addTask);

// Можливість натискання клавіші Enter
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});