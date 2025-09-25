// EduConnect - Main Application Logic

// ========== STORAGE FUNCTIONS ==========

// Users management
function getUsers() {
    const users = localStorage.getItem('educonnect_users');
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem('educonnect_users', JSON.stringify(users));
}

function getCurrentUser() {
    const currentUser = localStorage.getItem('educonnect_currentUser');
    return currentUser ? JSON.parse(currentUser) : null;
}

function setCurrentUser(user) {
    if (user) {
        localStorage.setItem('educonnect_currentUser', JSON.stringify(user));
    } else {
        localStorage.removeItem('educonnect_currentUser');
    }
}

// Groups management
function getGrupos() {
    const grupos = localStorage.getItem('educonnect_grupos');
    return grupos ? JSON.parse(grupos) : [];
}

function saveGrupos(grupos) {
    localStorage.setItem('educonnect_grupos', JSON.stringify(grupos));
}

// ========== AUTHENTICATION ==========

function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim().toLowerCase();
    const password = document.getElementById('signupPassword').value;
    
    // Validation
    if (!name || !email || !password) {
        toast('Todos os campos são obrigatórios', 'error');
        return;
    }
    
    if (password.length < 6) {
        toast('A senha deve ter pelo menos 6 caracteres', 'error');
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        toast('Por favor, insira um e-mail válido', 'error');
        return;
    }
    
    const users = getUsers();
    
    // Check for duplicate email
    if (users.find(user => user.email === email)) {
        toast('Este e-mail já está cadastrado', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    saveUsers(users);
    
    toast('Cadastro realizado com sucesso!', 'success');
    setTimeout(() => {
        hashTo('#/login');
    }, 1500);
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        toast('E-mail e senha são obrigatórios', 'error');
        return;
    }
    
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        toast('E-mail ou senha incorretos', 'error');
        return;
    }
    
    setCurrentUser(user);
    toast(`Bem-vindo(a), ${user.name}!`, 'success');
    
    setTimeout(() => {
        hashTo('#/dashboard');
    }, 1000);
}

function handleLogout() {
    setCurrentUser(null);
    toast('Logout realizado com sucesso', 'info');
    setTimeout(() => {
        hashTo('#/login');
    }, 1000);
}

// ========== ROUTING ==========

function initRouter() {
    // Handle hash changes
    window.addEventListener('hashchange', handleRoute);
    
    // Handle initial load
    if (!window.location.hash) {
        window.location.hash = '#/welcome';
    } else {
        handleRoute();
    }
    
    // Setup logout buttons
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    document.getElementById('sideLogoutBtn').addEventListener('click', handleLogout);
    
    // Setup welcome page buttons
    document.getElementById('welcomeLoginBtn').addEventListener('click', () => {
        hashTo('#/login');
    });
    
    document.getElementById('welcomeSignupBtn').addEventListener('click', () => {
        hashTo('#/signup');
    });
    
    // Setup side menu functionality
    setupSideMenu();
}

function handleRoute() {
    const hash = window.location.hash;
    const currentUser = getCurrentUser();
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => page.classList.add('hidden'));
    
    // Close side menu if open
    closeSideMenu();
    
    // Check authentication for protected routes
    const protectedRoutes = ['#/dashboard', '#/grupos'];
    const isProtectedRoute = protectedRoutes.includes(hash);
    
    if (isProtectedRoute && !currentUser) {
        hashTo('#/welcome');
        return;
    }
    
    // Show/hide header based on authentication
    const header = document.getElementById('header');
    if (currentUser && isProtectedRoute) {
        header.classList.remove('hidden');
        updateUserWelcome(currentUser);
    } else {
        header.classList.add('hidden');
    }
    
    // Route handling
    switch (hash) {
        case '#/welcome':
            if (currentUser) {
                hashTo('#/dashboard');
                return;
            }
            renderWelcome();
            break;
        case '#/login':
            if (currentUser) {
                hashTo('#/dashboard');
                return;
            }
            renderLogin();
            break;
        case '#/signup':
            if (currentUser) {
                hashTo('#/dashboard');
                return;
            }
            renderSignup();
            break;
        case '#/dashboard':
            renderDashboard();
            break;
        case '#/grupos':
            renderGrupos();
            break;
        default:
            hashTo('#/welcome');
    }
}

function hashTo(route) {
    window.location.hash = route;
}

// ========== SIDE MENU FUNCTIONS ==========

function setupSideMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const closeSideMenuBtn = document.getElementById('closeSideMenu');
    const menuOverlay = document.getElementById('menuOverlay');
    
    menuToggle.addEventListener('click', openSideMenu);
    closeSideMenuBtn.addEventListener('click', closeSideMenu);
    menuOverlay.addEventListener('click', closeSideMenu);
    
    // Add event listeners to side menu links
    document.querySelectorAll('.side-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            closeSideMenu();
        });
    });
}

function openSideMenu() {
    const sideMenu = document.getElementById('sideMenu');
    const menuOverlay = document.getElementById('menuOverlay');
    
    sideMenu.classList.add('active');
    sideMenu.classList.remove('hidden');
    menuOverlay.classList.remove('hidden');
}

function closeSideMenu() {
    const sideMenu = document.getElementById('sideMenu');
    const menuOverlay = document.getElementById('menuOverlay');
    
    sideMenu.classList.remove('active');
    menuOverlay.classList.add('hidden');
    
    // Hide menu after animation completes
    setTimeout(() => {
        if (!sideMenu.classList.contains('active')) {
            sideMenu.classList.add('hidden');
        }
    }, 300);
}

function updateUserWelcome(user) {
    const userWelcome = document.getElementById('userWelcome');
    userWelcome.textContent = `Olá, ${user.name}!`;
}

// ========== PAGE RENDERING ==========

function renderWelcome() {
    document.getElementById('welcomePage').classList.remove('hidden');
}

function renderLogin() {
    document.getElementById('loginPage').classList.remove('hidden');
    
    // Setup form handler
    const form = document.getElementById('loginForm');
    form.onsubmit = handleLogin;
    
    // Clear form
    form.reset();
}

function renderSignup() {
    document.getElementById('signupPage').classList.remove('hidden');
    
    // Setup form handler
    const form = document.getElementById('signupForm');
    form.onsubmit = handleSignup;
    
    // Clear form
    form.reset();
}

function renderDashboard() {
    document.getElementById('dashboardPage').classList.remove('hidden');
    renderCardsMentorias(MENTORIAS);
}

function renderGrupos() {
    document.getElementById('gruposPage').classList.remove('hidden');
    
    // Setup create group button
    const createBtn = document.getElementById('createGroupBtn');
    const createForm = document.getElementById('createGroupForm');
    const cancelBtn = document.getElementById('cancelGroupBtn');
    const groupForm = document.getElementById('groupForm');
    
    createBtn.onclick = () => {
        createForm.classList.remove('hidden');
        populateMentoriaSelect();
        groupForm.reset();
    };
    
    cancelBtn.onclick = () => {
        createForm.classList.add('hidden');
    };
    
    groupForm.onsubmit = handleCreateGrupo;
    
    // Hide create form initially
    createForm.classList.add('hidden');
    
    // Render existing groups
    renderMeusGrupos();
}

// ========== MENTORING CARDS ==========

function renderCardsMentorias(mentorias) {
    const grid = document.getElementById('mentoriasGrid');
    
    if (!mentorias || mentorias.length === 0) {
        grid.innerHTML = '<p style="text-align: center; color: #666;">Nenhuma mentoria disponível no momento.</p>';
        return;
    }
    
    grid.innerHTML = mentorias.map(mentoria => `
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">${mentoria.titulo}</h3>
                <span class="card-area">${mentoria.area}</span>
            </div>
            <div class="card-info">
                <div class="card-mentor">👨‍🏫 ${mentoria.mentor}</div>
                <div class="card-schedule">🕒 ${mentoria.horario}</div>
            </div>
        </div>
    `).join('');
}

// ========== GROUPS MANAGEMENT ==========

function populateMentoriaSelect() {
    const select = document.getElementById('groupMentoria');
    select.innerHTML = '<option value="">Escolha uma mentoria...</option>';
    
    MENTORIAS.forEach(mentoria => {
        const option = document.createElement('option');
        option.value = mentoria.id;
        option.textContent = `${mentoria.titulo} - ${mentoria.mentor}`;
        select.appendChild(option);
    });
}

function handleCreateGrupo(event) {
    event.preventDefault();
    
    const groupName = document.getElementById('groupName').value.trim();
    const mentoriaId = parseInt(document.getElementById('groupMentoria').value);
    
    if (!groupName || !mentoriaId) {
        toast('Preencha todos os campos', 'error');
        return;
    }
    
    const currentUser = getCurrentUser();
    const grupos = getGrupos();
    
    // Find the mentoria details
    const mentoria = MENTORIAS.find(m => m.id === mentoriaId);
    
    const newGroup = {
        id: Date.now(),
        nome: groupName,
        mentoriaId: mentoriaId,
        mentoriaTitulo: mentoria.titulo,
        ownerId: currentUser.id,
        ownerName: currentUser.name,
        membros: [currentUser.id],
        createdAt: new Date().toISOString()
    };
    
    grupos.push(newGroup);
    saveGrupos(grupos);
    
    toast('Grupo criado com sucesso!', 'success');
    
    // Hide form and refresh groups list
    document.getElementById('createGroupForm').classList.add('hidden');
    renderMeusGrupos();
}

function renderMeusGrupos() {
    const currentUser = getCurrentUser();
    const grupos = getGrupos();
    const userGroups = grupos.filter(grupo => 
        grupo.membros.includes(currentUser.id)
    );
    
    const container = document.getElementById('gruposList');
    
    if (userGroups.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: #666;">
                <p>Você ainda não participa de nenhum grupo.</p>
                <p>Crie seu primeiro grupo de estudo!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = userGroups.map(grupo => `
        <div class="group-card">
            <div class="group-header">
                <h4 class="group-name">${grupo.nome}</h4>
                <span class="group-mentoria">${grupo.mentoriaTitulo}</span>
            </div>
            <div class="group-info">
                <div class="group-owner">👑 Criado por: ${grupo.ownerName}</div>
                <div class="group-members">👥 ${grupo.membros.length} membro(s)</div>
                <div class="group-date">📅 Criado em: ${new Date(grupo.createdAt).toLocaleDateString('pt-BR')}</div>
            </div>
        </div>
    `).join('');
}

// ========== UTILITIES ==========

function toast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    container.appendChild(toast);
    
    // Remove toast after 4 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 4000);
}

// ========== INITIALIZATION ==========

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initRouter();
    
    // Add some demo users for testing (remove in production)
    const users = getUsers();
    if (users.length === 0) {
        const demoUsers = [
            {
                id: 1,
                name: 'Demo User',
                email: 'demo@educonnect.com',
                password: '123456',
                createdAt: new Date().toISOString()
            }
        ];
        saveUsers(demoUsers);
    }
});

// ========== CACHE CONTROL FOR REPLIT ==========
// Add meta tag to prevent caching issues in Replit iframe
const metaNoCache = document.createElement('meta');
metaNoCache.httpEquiv = 'Cache-Control';
metaNoCache.content = 'no-cache, no-store, must-revalidate';
document.head.appendChild(metaNoCache);