document.addEventListener('DOMContentLoaded', () => {
    if (!isAdmin()) {
        alert('Доступ запрещён');
        window.location.href = 'index.html';
        return;
    }

    // Переключение вкладок
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(btn.dataset.tab + '-tab').classList.add('active');
        });
    });

    // Кнопки добавления
    document.getElementById('add-level').addEventListener('click', () => addLevel());
    document.getElementById('add-lesson').addEventListener('click', () => addLesson());
    document.getElementById('add-task').addEventListener('click', () => addTask());
    document.getElementById('add-news').addEventListener('click', () => addNews());

    // Первоначальный рендер
    renderLevels();
    renderLessons();
    renderTasks();
    renderNews();
});

function renderLevels() {
    const data = getData();
    const container = document.getElementById('levels-list');
    container.innerHTML = '';
    data.levels.sort((a,b) => a.order - b.order).forEach(level => {
        const div = document.createElement('div');
        div.className = 'edit-form';
        div.innerHTML = `
            <input type="text" class="level-title" value="${escapeHtml(level.title)}" placeholder="Название">
            <textarea class="level-desc" placeholder="Описание">${escapeHtml(level.description)}</textarea>
            <input type="number" class="level-order" value="${level.order}" placeholder="Порядок">
            <button class="save-level" data-id="${level.id}">Сохранить</button>
            <button class="delete-level" data-id="${level.id}">Удалить</button>
        `;
        container.appendChild(div);
    });

    // Обработчики сохранения/удаления
    document.querySelectorAll('.save-level').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            const parent = e.target.closest('.edit-form');
            const title = parent.querySelector('.level-title').value;
            const desc = parent.querySelector('.level-desc').value;
            const order = parseInt(parent.querySelector('.level-order').value);
            updateLevel(id, title, desc, order);
            renderLevels();
        });
    });

    document.querySelectorAll('.delete-level').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            if (confirm('Удалить уровень?')) {
                deleteLevel(id);
                renderLevels();
                renderLessons(); // уроки этого уровня тоже надо перерисовать
            }
        });
    });
}

function addLevel() {
    const data = getData();
    const newId = 'l' + Date.now();
    const newLevel = {
        id: newId,
        title: 'Новый уровень',
        description: 'Описание',
        order: data.levels.length + 1
    };
    data.levels.push(newLevel);
    updateData(data);
    renderLevels();
}

function updateLevel(id, title, description, order) {
    const data = getData();
    const level = data.levels.find(l => l.id === id);
    if (level) {
        level.title = title;
        level.description = description;
        level.order = order;
        updateData(data);
    }
}

function deleteLevel(id) {
    let data = getData();
    data.levels = data.levels.filter(l => l.id !== id);
    // Удаляем также уроки этого уровня и их задания
    const lessonsToDelete = data.lessons.filter(l => l.levelId === id).map(l => l.id);
    data.lessons = data.lessons.filter(l => l.levelId !== id);
    data.tasks = data.tasks.filter(t => !lessonsToDelete.includes(t.lessonId));
    updateData(data);
}

function renderLessons() {
    const data = getData();
    const container = document.getElementById('lessons-list');
    container.innerHTML = '';
    const levels = data.levels.reduce((acc, l) => { acc[l.id] = l.title; return acc; }, {});
    data.lessons.sort((a,b) => a.order - b.order).forEach(lesson => {
        const div = document.createElement('div');
        div.className = 'edit-form';
        div.innerHTML = `
            <input type="text" class="lesson-title" value="${escapeHtml(lesson.title)}" placeholder="Название">
            <textarea class="lesson-theory" placeholder="Теория (можно HTML)">${escapeHtml(lesson.theory)}</textarea>
            <input type="text" class="lesson-video" value="${escapeHtml(lesson.videoUrl || '')}" placeholder="URL видео (YouTube embed)">
            <select class="lesson-level">
                ${data.levels.map(l => `<option value="${l.id}" ${l.id === lesson.levelId ? 'selected' : ''}>${l.title}</option>`).join('')}
            </select>
            <input type="number" class="lesson-order" value="${lesson.order}" placeholder="Порядок">
            <button class="save-lesson" data-id="${lesson.id}">Сохранить</button>
            <button class="delete-lesson" data-id="${lesson.id}">Удалить</button>
        `;
        container.appendChild(div);
    });

    document.querySelectorAll('.save-lesson').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            const parent = e.target.closest('.edit-form');
            const title = parent.querySelector('.lesson-title').value;
            const theory = parent.querySelector('.lesson-theory').value;
            const videoUrl = parent.querySelector('.lesson-video').value;
            const levelId = parent.querySelector('.lesson-level').value;
            const order = parseInt(parent.querySelector('.lesson-order').value);
            updateLesson(id, title, theory, videoUrl, levelId, order);
            renderLessons();
        });
    });

    document.querySelectorAll('.delete-lesson').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            if (confirm('Удалить урок?')) {
                deleteLesson(id);
                renderLessons();
                renderTasks();
            }
        });
    });
}

function addLesson() {
    const data = getData();
    const firstLevelId = data.levels[0]?.id;
    if (!firstLevelId) { alert('Сначала создайте уровень'); return; }
    const newId = 'les' + Date.now();
    const newLesson = {
        id: newId,
        levelId: firstLevelId,
        title: 'Новый урок',
        theory: 'Теория',
        videoUrl: '',
        order: data.lessons.filter(l => l.levelId === firstLevelId).length + 1
    };
    data.lessons.push(newLesson);
    updateData(data);
    renderLessons();
}

function updateLesson(id, title, theory, videoUrl, levelId, order) {
    const data = getData();
    const lesson = data.lessons.find(l => l.id === id);
    if (lesson) {
        lesson.title = title;
        lesson.theory = theory;
        lesson.videoUrl = videoUrl;
        lesson.levelId = levelId;
        lesson.order = order;
        updateData(data);
    }
}

function deleteLesson(id) {
    let data = getData();
    data.lessons = data.lessons.filter(l => l.id !== id);
    data.tasks = data.tasks.filter(t => t.lessonId !== id);
    updateData(data);
}

function renderTasks() {
    const data = getData();
    const container = document.getElementById('tasks-list');
    container.innerHTML = '';
    const lessons = data.lessons.reduce((acc, l) => { acc[l.id] = l.title; return acc; }, {});
    data.tasks.sort((a,b) => a.order - b.order).forEach(task => {
        const div = document.createElement('div');
        div.className = 'edit-form';
        let extraFields = '';
        if (task.type === 'quiz') {
            extraFields = `
                <input type="text" class="task-question" value="${escapeHtml(task.question)}" placeholder="Вопрос">
                <input type="text" class="task-options" value="${escapeHtml(task.options.join('|'))}" placeholder="Варианты через |">
                <input type="text" class="task-correct" value="${escapeHtml(task.correct)}" placeholder="Правильный ответ">
            `;
        } else if (task.type === 'code') {
            extraFields = `
                <textarea class="task-description" placeholder="Описание задания">${escapeHtml(task.description)}</textarea>
                <input type="text" class="task-expected" value="${escapeHtml(task.expectedOutput)}" placeholder="Ожидаемый вывод">
            `;
        }
        div.innerHTML = `
            <select class="task-type">
                <option value="quiz" ${task.type === 'quiz' ? 'selected' : ''}>Тест</option>
                <option value="code" ${task.type === 'code' ? 'selected' : ''}>Код</option>
            </select>
            <select class="task-lesson">
                ${data.lessons.map(l => `<option value="${l.id}" ${l.id === task.lessonId ? 'selected' : ''}>${l.title}</option>`).join('')}
            </select>
            <input type="number" class="task-order" value="${task.order}" placeholder="Порядок">
            ${extraFields}
            <button class="save-task" data-id="${task.id}">Сохранить</button>
            <button class="delete-task" data-id="${task.id}">Удалить</button>
        `;
        container.appendChild(div);
    });

    document.querySelectorAll('.save-task').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            const parent = e.target.closest('.edit-form');
            const type = parent.querySelector('.task-type').value;
            const lessonId = parent.querySelector('.task-lesson').value;
            const order = parseInt(parent.querySelector('.task-order').value);
            let taskData = { id, type, lessonId, order };
            if (type === 'quiz') {
                taskData.question = parent.querySelector('.task-question').value;
                taskData.options = parent.querySelector('.task-options').value.split('|').map(s => s.trim());
                taskData.correct = parent.querySelector('.task-correct').value;
            } else {
                taskData.description = parent.querySelector('.task-description').value;
                taskData.expectedOutput = parent.querySelector('.task-expected').value;
            }
            updateTask(id, taskData);
            renderTasks();
        });
    });

    document.querySelectorAll('.delete-task').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            if (confirm('Удалить задание?')) {
                deleteTask(id);
                renderTasks();
            }
        });
    });
}

function addTask() {
    const data = getData();
    const firstLessonId = data.lessons[0]?.id;
    if (!firstLessonId) { alert('Сначала создайте урок'); return; }
    const newId = 't' + Date.now();
    const newTask = {
        id: newId,
        lessonId: firstLessonId,
        type: 'quiz',
        question: 'Новый вопрос',
        options: ['Вариант1', 'Вариант2'],
        correct: 'Вариант1',
        order: data.tasks.filter(t => t.lessonId === firstLessonId).length + 1
    };
    data.tasks.push(newTask);
    updateData(data);
    renderTasks();
}

function updateTask(id, taskData) {
    const data = getData();
    const index = data.tasks.findIndex(t => t.id === id);
    if (index !== -1) {
        data.tasks[index] = { ...data.tasks[index], ...taskData };
        updateData(data);
    }
}

function deleteTask(id) {
    let data = getData();
    data.tasks = data.tasks.filter(t => t.id !== id);
    updateData(data);
}

function renderNews() {
    const data = getData();
    const container = document.getElementById('news-list');
    container.innerHTML = '';
    data.news.sort((a,b) => new Date(b.date) - new Date(a.date)).forEach(news => {
        const div = document.createElement('div');
        div.className = 'edit-form';
        div.innerHTML = `
            <input type="text" class="news-title" value="${escapeHtml(news.title)}" placeholder="Заголовок">
            <textarea class="news-content" placeholder="Содержание">${escapeHtml(news.content)}</textarea>
            <input type="date" class="news-date" value="${news.date}" placeholder="Дата">
            <button class="save-news" data-id="${news.id}">Сохранить</button>
            <button class="delete-news" data-id="${news.id}">Удалить</button>
        `;
        container.appendChild(div);
    });

    document.querySelectorAll('.save-news').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            const parent = e.target.closest('.edit-form');
            const title = parent.querySelector('.news-title').value;
            const content = parent.querySelector('.news-content').value;
            const date = parent.querySelector('.news-date').value;
            updateNews(id, title, content, date);
            renderNews();
        });
    });

    document.querySelectorAll('.delete-news').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            if (confirm('Удалить новость?')) {
                deleteNews(id);
                renderNews();
            }
        });
    });
}

function addNews() {
    const data = getData();
    const newId = 'n' + Date.now();
    const today = new Date().toISOString().split('T')[0];
    const newNews = {
        id: newId,
        title: 'Новая новость',
        content: 'Текст новости',
        date: today
    };
    data.news.push(newNews);
    updateData(data);
    renderNews();
}

function updateNews(id, title, content, date) {
    const data = getData();
    const news = data.news.find(n => n.id === id);
    if (news) {
        news.title = title;
        news.content = content;
        news.date = date;
        updateData(data);
    }
}

function deleteNews(id) {
    let data = getData();
    data.news = data.news.filter(n => n.id !== id);
    updateData(data);
}

// Вспомогательная функция для экранирования HTML (чтобы избежать XSS, но в админке можно упростить)
function escapeHtml(unsafe) {
    if (!unsafe) return '';
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}