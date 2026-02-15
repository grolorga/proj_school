// Фейковые пользователи
const users = {
    'admin@admin.com': { password: 'admin', role: 'admin', name: 'Админ' },
    'user@user.com': { password: 'user', role: 'student', name: 'Ученик' }
};

// Проверка логина
function login(email, password) {
    const user = users[email];
    if (user && user.password === password) {
        const userData = { email, role: user.role, name: user.name };
        localStorage.setItem('user', JSON.stringify(userData));
        console.log('✅ login: пользователь сохранён', userData);
        return true;
    }
    console.log('❌ login: неверные данные');
    return false;
}

// Выход
function logout() {
    localStorage.removeItem('user');
    console.log('🚪 logout: пользователь удалён');
    window.location.href = 'index.html';
}

// Получить текущего пользователя
function getCurrentUser() {
    const userJson = localStorage.getItem('user');
    const user = userJson ? JSON.parse(userJson) : null;
    console.log('👤 getCurrentUser:', user);
    return user;
}

// Проверка, админ ли текущий пользователь
function isAdmin() {
    const user = getCurrentUser();
    return user && user.role === 'admin';
}

// Защита страницы: если пользователь не авторизован, редирект на login с параметром redirect
function requireAuth() {
    const user = getCurrentUser();
    console.log('🛡️ requireAuth: пользователь =', user);
    if (!user) {
        const currentUrl = encodeURIComponent(window.location.href);
        const redirectUrl = `login.html?redirect=${currentUrl}`;
        console.log('🔄 requireAuth: редирект на', redirectUrl);
        window.location.href = redirectUrl;
    } else {
        console.log('✅ requireAuth: доступ разрешён');
    }
}

// Защита страницы для админа
function requireAdmin() {
    if (!isAdmin()) {
        alert('Доступ запрещён');
        window.location.href = 'index.html';
    }
}

// Обновление навигации (показывает ссылки в зависимости от роли)
function updateNav() {
    const user = getCurrentUser();
    const loginLink = document.getElementById('login-link');
    const logoutBtn = document.getElementById('logout-btn');
    const adminLink = document.getElementById('admin-link');

    if (user) {
        if (loginLink) loginLink.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'inline';
        if (adminLink) {
            if (user.role === 'admin') {
                adminLink.style.display = 'inline';
                adminLink.href = 'admin.html';
            } else {
                adminLink.style.display = 'none';
            }
        }
    } else {
        if (loginLink) loginLink.style.display = 'inline';
        if (logoutBtn) logoutBtn.style.display = 'none';
        if (adminLink) adminLink.style.display = 'none';
    }
}

// Приветствие пользователя
function displayUserName() {
    const span = document.getElementById('user-name');
    const user = getCurrentUser();
    if (span) {
        span.textContent = user ? user.name : 'Гость';
    }
}