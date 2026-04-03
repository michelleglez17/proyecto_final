// Elementos del DOM
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const tasksList = document.getElementById('tasks-list');
const progressText = document.getElementById('progress-text');
const progressBar = document.querySelector('.progress-bar');
const displayDate = document.getElementById('display-date');
const daySelectBtn = document.getElementById('day-select-btn');
const monthSelectBtn = document.getElementById('month-select-btn');
const dayModal = document.getElementById('day-modal');
const monthModal = document.getElementById('month-modal');
const dayOptions = document.getElementById('day-options');
const monthOptions = document.getElementById('month-options');
const confirmDayBtn = document.getElementById('confirm-day-btn');
const confirmMonthBtn = document.getElementById('confirm-month-btn');

// Datos iniciales
let selectedDay = 13;
let selectedMonth = "Agosto";
const weekDay = "Miércoles"; // Nota: Podrías calcular esto dinámicamente en el futuro
const months = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

// --- FUNCIONES ---

function updateDisplayDate() {
    displayDate.innerHTML = `${weekDay}<br>${selectedDay}<br>${selectedMonth}`;
}

function updateProgress() {
    const totalTasks = document.querySelectorAll('.task-item').length;
    const completedTasks = document.querySelectorAll('.task-checkbox:checked').length;
    const progressPercent = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
    
    progressText.textContent = `${completedTasks} / ${totalTasks} tareas completadas`;
    progressBar.style.width = `${progressPercent}%`;
}

function loadDayOptions() {
    dayOptions.innerHTML = '';
    for (let i = 1; i <= 31; i++) {
        const btn = document.createElement('button');
        btn.className = `option-btn ${i === selectedDay ? 'selected' : ''}`;
        btn.textContent = i;
        btn.onclick = () => {
            document.querySelectorAll('#day-options .option-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedDay = i;
        };
        dayOptions.appendChild(btn);
    }
}

function loadMonthOptions() {
    monthOptions.innerHTML = '';
    months.forEach(month => {
        const btn = document.createElement('button');
        btn.className = `option-btn ${month === selectedMonth ? 'selected' : ''}`;
        btn.textContent = month;
        btn.onclick = () => {
            document.querySelectorAll('#month-options .option-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedMonth = month;
        };
        monthOptions.appendChild(btn);
    });
}

function createNotification(text) {
    const taskItem = document.createElement('div');
    taskItem.className = 'task-item';
    taskItem.innerHTML = `
        <input type="checkbox" class="task-checkbox">
        <span class="task-text">${text}</span>
        <button class="delete-btn">&times;</button>
    `;
    
    // Listeners para elementos dinámicos
    taskItem.querySelector('.task-checkbox').addEventListener('change', updateProgress);
    taskItem.querySelector('.delete-btn').addEventListener('click', () => {
        taskItem.remove();
        updateProgress();
    });

    return taskItem;
}

// --- EVENTOS ---

addTaskBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text) {
        tasksList.appendChild(createNotification(text));
        taskInput.value = '';
        updateProgress();
    }
});

daySelectBtn.addEventListener('click', () => {
    loadDayOptions();
    dayModal.style.display = 'flex';
});

monthSelectBtn.addEventListener('click', () => {
    loadMonthOptions();
    monthModal.style.display = 'flex';
});

confirmDayBtn.addEventListener('click', () => {
    updateDisplayDate();
    dayModal.style.display = 'none';
});

confirmMonthBtn.addEventListener('click', () => {
    updateDisplayDate();
    monthModal.style.display = 'none';
});

// Cerrar modales al hacer clic fuera del contenido
window.onclick = (e) => {
    if (e.target == dayModal) dayModal.style.display = 'none';
    if (e.target == monthModal) monthModal.style.display = 'none';
};

// Inicializar listeners de tareas estáticas (las que vienen por defecto)
document.querySelectorAll('.task-item').forEach(item => {
    item.querySelector('.task-checkbox').addEventListener('change', updateProgress);
    item.querySelector('.delete-btn').addEventListener('click', () => {
        item.remove();
        updateProgress();
    });
});

// Arrancar App
updateDisplayDate();
updateProgress();