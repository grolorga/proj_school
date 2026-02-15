document.addEventListener('DOMContentLoaded', async () => {
    requireAuth();

    const lessonId = getUrlParam('lessonId');
    if (!lessonId) {
        window.location.href = 'index.html';
        return;
    }

    const data = getData();
    const lesson = data.lessons.find(l => l.id === lessonId);
    if (!lesson) {
        alert('Урок не найден');
        window.location.href = 'index.html';
        return;
    }

    document.getElementById('lesson-title').textContent = lesson.title;
    document.getElementById('lesson-theory').innerHTML = lesson.theory;
    if (lesson.videoUrl) {
        document.getElementById('lesson-video').innerHTML = `<iframe src="${lesson.videoUrl}" allowfullscreen></iframe>`;
    }

    const tasks = data.tasks.filter(t => t.lessonId === lessonId).sort((a,b) => a.order - b.order);
    const container = document.getElementById('tasks-container');

    for (const task of tasks) {
        const taskDiv = document.createElement('div');
        taskDiv.className = 'task';
        taskDiv.dataset.taskId = task.id;

        if (task.type === 'quiz') {
            taskDiv.innerHTML = `
                <h3>Тест</h3>
                <p>${task.question}</p>
                <div class="task-options">
                    ${task.options.map(opt => `<label><input type="radio" name="quiz-${task.id}" value="${opt}"> ${opt}</label>`).join('')}
                </div>
                <button class="check-quiz" data-taskid="${task.id}" data-correct="${task.correct}">Проверить</button>
                <div class="output" id="output-${task.id}"></div>
            `;
        } else if (task.type === 'code') {
            taskDiv.innerHTML = `
                <h3>Задание по коду</h3>
                <p>${task.description}</p>
                <textarea id="code-${task.id}" placeholder="Введите код Python..."></textarea>
                <button class="run-code" data-taskid="${task.id}">Запустить</button>
                <button class="check-code" data-taskid="${task.id}" data-expected="${task.expectedOutput}">Проверить</button>
                <div class="output" id="output-${task.id}"></div>
            `;
        }

        container.appendChild(taskDiv);
    }

    // Обработчики для заданий
    document.querySelectorAll('.check-quiz').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const taskId = e.target.dataset.taskid;
            const correct = e.target.dataset.correct;
            const selected = document.querySelector(`input[name="quiz-${taskId}"]:checked`);
            const outputDiv = document.getElementById(`output-${taskId}`);
            if (!selected) {
                outputDiv.textContent = 'Выберите ответ!';
                return;
            }
            if (selected.value === correct) {
                outputDiv.textContent = '✅ Правильно!';
                completeTask(taskId);
                e.target.disabled = true;
            } else {
                outputDiv.textContent = '❌ Неправильно. Попробуйте ещё.';
            }
        });
    });

    document.querySelectorAll('.run-code').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const taskId = e.target.dataset.taskid;
            const code = document.getElementById(`code-${taskId}`).value;
            const outputDiv = document.getElementById(`output-${taskId}`);
            outputDiv.textContent = 'Выполнение...';
            const result = await runPython(code);
            outputDiv.textContent = result;
        });
    });

    document.querySelectorAll('.check-code').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const taskId = e.target.dataset.taskid;
            const expected = e.target.dataset.expected;
            const code = document.getElementById(`code-${taskId}`).value;
            const outputDiv = document.getElementById(`output-${taskId}`);
            outputDiv.textContent = 'Проверка...';
            const result = await runPython(code);
            if (result.trim() === expected.trim()) {
                outputDiv.textContent = '✅ Задание выполнено!';
                completeTask(taskId);
                e.target.disabled = true;
            } else {
                outputDiv.textContent = `❌ Не совпадает. Ожидалось: "${expected}", получено: "${result}"`;
            }
        });
    });
});