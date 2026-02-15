document.addEventListener('DOMContentLoaded', () => {
    console.log('level.js старт, пользователь:', getCurrentUser());
    requireAuth();

    const levelId = getUrlParam('levelId');
    console.log('levelId из URL:', levelId);

    if (!levelId) {
        console.error('❌ levelId отсутствует в URL, редирект на index');
        window.location.href = 'index.html';
        return;
    }

    const data = getData();
    console.log('Все уровни (id):', data.levels.map(l => l.id));

    const level = data.levels.find(l => l.id === levelId);
    console.log('Найденный уровень:', level);

    if (!level) {
        console.error(`❌ Уровень с id=${levelId} не найден, редирект на index`);
        alert('Уровень не найден');
        window.location.href = 'index.html';
        return;
    }

    // Дальше идёт отрисовка...
    document.getElementById('level-title').textContent = level.title;
    document.getElementById('level-description').textContent = level.description;

    const lessons = data.lessons.filter(l => l.levelId === levelId).sort((a,b) => a.order - b.order);
    const container = document.getElementById('lessons-container');

    lessons.forEach(lesson => {
        const taskIds = data.tasks.filter(t => t.lessonId === lesson.id).map(t => t.id);
        const completed = getProgress().completedTasks;
        const doneCount = taskIds.filter(id => completed.includes(id)).length;
        const total = taskIds.length;

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3>${lesson.title}</h3>
            <p>Прогресс: ${doneCount}/${total} заданий</p>
            <a href="lesson.html?lessonId=${lesson.id}" class="button">К уроку</a>
        `;
        container.appendChild(card);
    });
});