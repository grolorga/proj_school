// Получить прогресс текущего пользователя
function getProgress() {
    const user = getCurrentUser();
    if (!user) return { completedTasks: [] };
    return loadProgress(user.email);
}

// Сохранить прогресс
function setProgress(progress) {
    const user = getCurrentUser();
    if (user) {
        saveProgress(user.email, progress);
    }
}

// Отметить задание выполненным
function completeTask(taskId) {
    const progress = getProgress();
    if (!progress.completedTasks.includes(taskId)) {
        progress.completedTasks.push(taskId);
        setProgress(progress);
    }
}

// Проверить, выполнено ли задание
function isTaskCompleted(taskId) {
    const progress = getProgress();
    return progress.completedTasks.includes(taskId);
}

// Получить процент выполнения по уровню (по всем заданиям уроков уровня)
function getLevelProgress(levelId) {
    const data = getData();
    const lessonIds = data.lessons.filter(l => l.levelId === levelId).map(l => l.id);
    const taskIds = data.tasks.filter(t => lessonIds.includes(t.lessonId)).map(t => t.id);
    const completed = getProgress().completedTasks;
    const total = taskIds.length;
    if (total === 0) return 0;
    const done = taskIds.filter(id => completed.includes(id)).length;
    return Math.round((done / total) * 100);
}