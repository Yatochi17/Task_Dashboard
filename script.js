var tasks = [];
var currentFilter = 'all';
var taskIdCounter = 1;
var taskInput = document.getElementById('taskInput');
var prioritySelect = document.getElementById('prioritySelect');
var addBtn = document.getElementById('addBtn');
var tasksContainer = document.getElementById('tasksContainer');
function updateStats() {
    var total = tasks.length;
    var completed = tasks.filter(function (t) { return t.completed; }).length;
    var pending = total - completed;
    var rate = total > 0 ? Math.round((completed / total) * 100) : 0;
    document.getElementById('totalTasks').textContent = total.toString();
    document.getElementById('completedTasks').textContent = completed.toString();
    document.getElementById('pendingTasks').textContent = pending.toString();
    document.getElementById('completionRate').textContent = "".concat(rate, "%");
}
function addTask() {
    var title = taskInput.value.trim();
    if (!title)
        return;
    var priority = prioritySelect.value;
    var newTask = {
        id: taskIdCounter++,
        title: title,
        priority: priority,
        completed: false,
        createdAt: new Date()
    };
    tasks.push(newTask);
    taskInput.value = '';
    renderTasks();
    updateStats();
}
function toggleTask(id) {
    var task = tasks.find(function (t) { return t.id === id; });
    if (task) {
        task.completed = !task.completed;
        renderTasks();
        updateStats();
    }
}
function deleteTask(id) {
    tasks = tasks.filter(function (t) { return t.id !== id; });
    renderTasks();
    updateStats();
}
function filterTasks() {
    switch (currentFilter) {
        case 'pending':
            return tasks.filter(function (t) { return !t.completed; });
        case 'completed':
            return tasks.filter(function (t) { return t.completed; });
        case 'high':
            return tasks.filter(function (t) { return t.priority === 'high'; });
        default:
            return tasks;
    }
}
function renderTasks() {
    var filteredTasks = filterTasks();
    if (filteredTasks.length === 0) {
        tasksContainer.innerHTML = '<div class="empty-state">No tasks to display.</div>';
        return;
    }
    tasksContainer.innerHTML = filteredTasks.map(function (task) { return "\n        <div class=\"task-card\">\n            <input type=\"checkbox\" class=\"task-checkbox\" \n                   ".concat(task.completed ? 'checked' : '', " \n                   onchange=\"toggleTask(").concat(task.id, ")\">\n            <div class=\"task-content\">\n                <div class=\"task-title ").concat(task.completed ? 'completed' : '', "\">").concat(task.title, "</div>\n                <div class=\"task-meta\">\n                    <span class=\"priority-badge priority-").concat(task.priority, "\">\n                        ").concat(task.priority.toUpperCase(), "\n                    </span>\n                    <span>").concat(task.createdAt.toLocaleDateString(), "</span>\n                </div>\n            </div>\n            <button class=\"delete-btn\" onclick=\"deleteTask(").concat(task.id, ")\">Delete</button>\n        </div>\n    "); }).join('');
}
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter')
        addTask();
});
var filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { return b.classList.remove('active'); });
        this.classList.add('active');
        currentFilter = this.dataset.filter || 'all';
        renderTasks();
    });
});
window.toggleTask = toggleTask;
window.deleteTask = deleteTask;
