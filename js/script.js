let todoList = [];
let isSearchMode = false;

// Fungsi untuk menampilkan alert
function showAlert(message, type = 'error') {
    const alertCustom = document.getElementById('alert-custom');
    const alertText = alertCustom.querySelector('p');

    // Reset classes
    alertText.className = 'custom-alert';

    // Set warna dan ikon berdasarkan type
    if (type === 'success') {
        alertText.classList.add('bg-green-500');
        alertText.innerHTML = `<i class="fas fa-check-circle mr-2"></i>${message}`;
    } else {
        alertText.classList.add('bg-red-500');
        alertText.innerHTML = `<i class="fas fa-exclamation-triangle mr-2"></i>${message}`;
    }

    // Tampilkan alert
    alertCustom.classList.remove('hidden');

    // Sembunyikan setelah 3 detik
    setTimeout(() => {
        alertCustom.classList.add('hidden');
    }, 3000);
}

// Fungsi validasi input
function validateInput() {
    const todoInput = document.getElementById('todo-input').value.trim();
    const dateInput = document.getElementById('date-input').value.trim();

    if (todoInput === '' || dateInput === '') {
        showAlert('Please enter a task and a date', 'error');
        return false;
    }

    return true;
}

// Tambah task
function addTask() {
    const addButton = document.getElementById('add-button');
    addButton.addEventListener('click', function (e) {
        e.preventDefault();

        if (validateInput()) {
            const todoInput = document.getElementById('todo-input').value;
            const dateInput = document.getElementById('date-input').value;

            // Simpan ke array
            todoList.push({ task: todoInput, date: dateInput });

            // Tampilkan alert sukses
            showAlert('Task successfully added!', 'success');

            // Reset input
            document.getElementById('todo-input').value = "";
            document.getElementById('date-input').value = "";

            // Render tasks
            if (isSearchMode) {
                const searchTerm = document.getElementById('search-input').value;
                searchTasks(searchTerm);
            } else {
                renderTasks();
            }
        }
    });
}

// Render task ke layar
function renderTasks(tasks = todoList) {
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = `
                            <li class="text-center text-slate-400 py-8">
                                <i class="fas fa-clipboard-list text-3xl mb-2"></i>
                                <p>No task found</p>
                            </li>
                        `;
        return;
    }

    tasks.forEach((item, index) => {
        const listItem = document.createElement('li');
        listItem.className = 'task-item bg-slate-700 rounded-lg p-4 grid grid-cols-4 gap-4 items-center hover:bg-slate-600 transition-all duration-200';

        const displayDate = item.date ? new Date(item.date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        }) : 'No date';

        // Find the original index for delete functionality
        const originalIndex = todoList.findIndex(t => t.task === item.task && t.date === item.date);

        listItem.innerHTML = `
                            <div class="col-span-2 text-white">
                                <i class="fas fa-circle-check text-green-400 mr-2"></i>
                                ${item.task}
                            </div>
                            <div class="text-slate-300 text-sm">${displayDate}</div>
                            <div class="text-center">
                                <button onclick="deleteTask(${originalIndex})" 
                                        class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm btn-hover">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        `;

        taskList.appendChild(listItem);
    });
}

// Hapus task tertentu
function deleteTask(index) {
    todoList.splice(index, 1);

    // Tampilkan alert sukses hapus
    showAlert('Task deleted successfully!', 'error');

    if (isSearchMode) {
        const searchTerm = document.getElementById('search-input').value;
        searchTasks(searchTerm);
    } else {
        renderTasks();
    }
}

// Hapus semua task
function clearAllTasks() {
    if (todoList.length === 0) {
        showAlert('No tasks to clear!', 'error');
        return;
    }

    if (confirm('Are you sure you want to delete ALL tasks?')) {
        const taskCount = todoList.length;
        todoList = [];
        if (isSearchMode) {
            closeSearch();
        }
        renderTasks();
        showAlert(`All ${taskCount} tasks deleted successfully!`, 'success');
    }
}

// Cari task berdasarkan kata kunci
function searchTasks(searchTerm) {
    if (!searchTerm) {
        renderTasks(todoList);
        return;
    }

    const filteredTasks = todoList.filter(task =>
        task.task.toLowerCase().includes(searchTerm.toLowerCase())
    );
    renderTasks(filteredTasks);
}

// Tampilkan search bar
function showSearch() {
    const searchContainer = document.getElementById('search-container');
    const searchInput = document.getElementById('search-input');

    searchContainer.classList.remove('hidden');
    searchContainer.classList.remove('slide-up');
    searchContainer.classList.add('slide-down');

    isSearchMode = true;
    searchInput.focus();
}

// Sembunyikan search bar
function closeSearch() {
    const searchContainer = document.getElementById('search-container');
    const searchInput = document.getElementById('search-input');

    searchContainer.classList.remove('slide-down');
    searchContainer.classList.add('slide-up');

    setTimeout(() => {
        searchContainer.classList.add('hidden');
    }, 300);

    isSearchMode = false;
    searchInput.value = "";
    renderTasks();
}

// Setup event listeners
document.addEventListener('DOMContentLoaded', function () {
    addTask();

    // Filter button (now search) click event
    const filterButton = document.getElementById('filter-button');
    filterButton.addEventListener('click', function (e) {
        e.preventDefault();
        if (isSearchMode) {
            closeSearch();
            filterButton.innerHTML = '<i class="fas fa-search mr-2"></i>SEARCH';
            filterButton.classList.remove('filter-active');
        } else {
            showSearch();
            filterButton.innerHTML = '<i class="fas fa-times mr-2"></i>CLOSE SEARCH';
            filterButton.classList.add('filter-active');
        }
    });

    // Close search button
    document.getElementById('close-search').addEventListener('click', function (e) {
        e.preventDefault();
        closeSearch();
        filterButton.innerHTML = '<i class="fas fa-search mr-2"></i>SEARCH';
        filterButton.classList.remove('filter-active');
    });

    // Search input event
    document.getElementById('search-input').addEventListener('input', function (e) {
        searchTasks(e.target.value);
    });

    // Allow pressing Escape to exit search mode
    document.getElementById('search-input').addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeSearch();
            filterButton.innerHTML = '<i class="fas fa-search mr-2"></i>SEARCH';
            filterButton.classList.remove('filter-active');
        }
    });

    document.getElementById('delete-button').addEventListener('click', function (e) {
        e.preventDefault();
        clearAllTasks();
    });
});