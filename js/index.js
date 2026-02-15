document.addEventListener('DOMContentLoaded', () => {
    const data = getData();
    const user = getCurrentUser();
    const progress = user ? getProgress() : { completedTasks: [] };

    // Прогресс
    const totalTasks = data.tasks.length;
    const completedCount = progress.completedTasks.length;
    const percent = totalTasks ? Math.round((completedCount / totalTasks) * 100) : 0;
    const progressFill = document.getElementById('progress-fill');
    if (progressFill) {
        progressFill.style.width = percent + '%';
        progressFill.textContent = percent + '%';
    }

    // Уровни
    const levelsContainer = document.getElementById('levels-container');
    if (levelsContainer) {
        data.levels.sort((a,b) => a.order - b.order).forEach(level => {
            const levelProgress = getLevelProgress(level.id);
            const card = document.createElement('div');
            card.className = 'card';
            let link;
            if (user) {
                link = `level.html?levelId=${level.id}`;
            } else {
                const target = encodeURIComponent(`level.html?levelId=${level.id}`);
                link = `login.html?redirect=${target}`;
            }
            card.innerHTML = `
                <h3>${level.title}</h3>
                <p>${level.description}</p>
                <div class="progress-bar" style="height:10px;">
                    <div class="progress-fill" style="width:${levelProgress}%;"></div>
                </div>
                <p>Прогресс: ${levelProgress}%</p>
                <a href="${link}" class="button">Перейти</a>
            `;
            levelsContainer.appendChild(card);
        });
    }

    // Новости
    const newsContainer = document.getElementById('news-container');
    if (newsContainer) {
        data.news.slice(-3).reverse().forEach(news => {
            const div = document.createElement('div');
            div.className = 'news-item';
            div.innerHTML = `<strong>${news.date}</strong> <h3>${news.title}</h3><p>${news.content}</p>`;
            newsContainer.appendChild(div);
        });
    }
});