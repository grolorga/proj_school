// Сохранение всех данных
function saveDataToStorage(data) {
    localStorage.setItem('pythonSchoolData', JSON.stringify(data));
}

// Загрузка данных
function loadDataFromStorage() {
    const stored = localStorage.getItem('pythonSchoolData');
    return stored ? JSON.parse(stored) : null;
}

// Сохранение прогресса пользователя (по email)
function saveProgress(email, progress) {
    const key = `progress_${email}`;
    localStorage.setItem(key, JSON.stringify(progress));
}

// Загрузка прогресса пользователя
function loadProgress(email) {
    const key = `progress_${email}`;
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : { completedTasks: [] };
}