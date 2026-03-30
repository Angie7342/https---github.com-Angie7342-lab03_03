const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

function addTask() {
    const taskText = input.value.trim();
    if (taskText === "") return;

    const li = document.createElement('li');
    
    // Створюємо внутрішню структуру завдання
    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <button class="edit-btn">Редагувати</button>
        <button class="delete-btn">Видалити</button>
    `;

    const textSpan = li.querySelector('.task-text');
    const editBtn = li.querySelector('.edit-btn');
    const deleteBtn = li.querySelector('.delete-btn');

    // Логіка виконання (викреслення)
    textSpan.addEventListener('click', () => {
        if (!li.classList.contains('editing')) {
            li.classList.toggle('completed');
        }
    });

    // Логіка видалення
    deleteBtn.addEventListener('click', () => li.remove());

    // Логіка редагування
    editBtn.addEventListener('click', () => {
        if (li.classList.contains('editing')) {
            // Збереження 
            const editInput = li.querySelector('.edit-input');
            const newText = editInput.value.trim();
            
            if (newText !== "") {
                textSpan.textContent = newText;
                textSpan.style.display = "block";
                editInput.remove();
                li.classList.remove('editing');
                editBtn.textContent = "Редагувати";
                editBtn.style.backgroundColor = "#ffc107";
            }
        } else {
            const currentText = textSpan.textContent;
            const editInput = document.createElement('input');
            editInput.type = "text";
            editInput.className = "edit-input";
            editInput.value = currentText;

            textSpan.style.display = "none";
            li.insertBefore(editInput, editBtn);
            li.classList.add('editing');
            editBtn.textContent = "Зберегти";
            editBtn.style.backgroundColor = "#28a745";
            editBtn.style.color = "white";

            // Збереження по Enter всередині інпуту
            editInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') editBtn.click();
            });
            
            editInput.focus();
        }
    });

    todoList.appendChild(li);
    input.value = "";
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});