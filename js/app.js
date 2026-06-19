/* ═══════════════════════════════════════════════════════════════
   Application Logic — Academic Reporting System
   ═══════════════════════════════════════════════════════════════ */

// ═══ State Management ═══
const state = {
  theme: localStorage.getItem('theme') || 'light',
  currentUser: null,
  currentPage: 'auth',
  messages: [],
  users: []
};

// ═══ Mock Database ═══
const DB = {
  users: JSON.parse(localStorage.getItem('users')) || [
    { id: 1, name: 'مدیر سیستم', username: 'ADMIN', password: 'Ahmad@2654', role: 'admin' }
  ],
  messages: JSON.parse(localStorage.getItem('messages')) || []
};

// Save DB to localStorage
function saveDB() {
  localStorage.setItem('users', JSON.stringify(DB.users));
  localStorage.setItem('messages', JSON.stringify(DB.messages));
}

// ═══ Theme Management ═══
function initTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('theme', state.theme);
  document.documentElement.setAttribute('data-theme', state.theme);
  showToast('تم با موفقیت تغییر کرد', 'success');
}

// ═══ Navigation ═══
function showPage(pageName) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  
  const targetPage = document.getElementById(`page-${pageName}`);
  if (targetPage) {
    targetPage.classList.add('active');
    state.currentPage = pageName;
  }
  
  // Update active nav items
  document.querySelectorAll('.sidebar-nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.page === pageName) {
      item.classList.add('active');
    }
  });
}

// ═══ Authentication ═══
function showLoginForm() {
  document.getElementById('auth-login-form').style.display = 'block';
  document.getElementById('auth-register-form').style.display = 'none';
}

function showRegisterForm() {
  document.getElementById('auth-login-form').style.display = 'none';
  document.getElementById('auth-register-form').style.display = 'block';
}

function login() {
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  
  if (!username || !password) {
    showToast('لطفا نام کاربری و رمز عبور را وارد کنید', 'error');
    return;
  }
  
  const user = DB.users.find(u => u.username === username && u.password === password);
  
  if (user) {
    state.currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    showToast(`خوش آمدید ${user.name}`, 'success');
    showPage('dashboard');
    renderDashboard();
  } else {
    showToast('نام کاربری یا رمز عبور اشتباه است', 'error');
  }
}

function register() {
  const fullName = document.getElementById('register-fullname').value.trim();
  const studentId = document.getElementById('register-studentid').value.trim();
  const email = document.getElementById('register-email').value.trim();
  const phone = document.getElementById('register-phone').value.trim();
  const password = document.getElementById('register-password').value;
  const confirmPassword = document.getElementById('register-confirm-password').value;
  
  // Validation
  if (!fullName || !studentId || !email || !phone || !password || !confirmPassword) {
    showToast('لطفا تمام فیلدها را پر کنید', 'error');
    return;
  }
  
  // Check student ID format (9 digits)
  if (!/^\d{9}$/.test(studentId)) {
    showToast('شماره دانشجویی باید 9 رقم باشد', 'error');
    return;
  }
  
  // Check email format
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('ایمیل نامعتبر است', 'error');
    return;
  }
  
  // Check phone format (11 digits starting with 09)
  if (!/^09\d{9}$/.test(phone)) {
    showToast('شماره موبایل باید 11 رقم و با 09 شروع شود', 'error');
    return;
  }
  
  // Check password length
  if (password.length < 6) {
    showToast('رمز عبور باید حداقل 6 کاراکتر باشد', 'error');
    return;
  }
  
  // Check password match
  if (password !== confirmPassword) {
    showToast('رمز عبور و تکرار آن یکسان نیستند', 'error');
    return;
  }
  
  // Check if student ID already exists
  if (DB.users.find(u => u.studentId === studentId)) {
    showToast('این شماره دانشجویی قبلا ثبت شده است', 'error');
    return;
  }
  
  // Check if email already exists
  if (DB.users.find(u => u.email === email)) {
    showToast('این ایمیل قبلا ثبت شده است', 'error');
    return;
  }
  
  // Create new user
  const newUser = {
    id: Date.now(),
    name: fullName,
    username: studentId, // Use student ID as username
    password: password,
    role: 'student',
    studentId: studentId,
    email: email,
    phone: phone,
    createdAt: new Date().toISOString()
  };
  
  DB.users.push(newUser);
  saveDB();
  
  showToast('ثبت‌نام با موفقیت انجام شد! لطفا وارد شوید', 'success');
  
  // Clear form
  document.getElementById('register-fullname').value = '';
  document.getElementById('register-studentid').value = '';
  document.getElementById('register-email').value = '';
  document.getElementById('register-phone').value = '';
  document.getElementById('register-password').value = '';
  document.getElementById('register-confirm-password').value = '';
  
  // Switch to login form
  showLoginForm();
}

function logout() {
  state.currentUser = null;
  localStorage.removeItem('currentUser');
  showToast('با موفقیت خارج شدید', 'info');
  showPage('auth');
  
  // Clear form inputs
  document.getElementById('login-username').value = '';
  document.getElementById('login-password').value = '';
}

// ═══ Dashboard Rendering ═══
function renderDashboard() {
  if (!state.currentUser) return;
  
  // Update user info in topbar
  document.getElementById('user-name').textContent = state.currentUser.name;
  document.getElementById('user-role').textContent = getRoleLabel(state.currentUser.role);
  document.getElementById('user-avatar').textContent = state.currentUser.name.charAt(0);
  
  // Render role-specific dashboard
  const dashboardContent = document.getElementById('dashboard-content');
  
  if (state.currentUser.role === 'student') {
    renderStudentDashboard(dashboardContent);
  } else if (state.currentUser.role === 'professor') {
    renderProfessorDashboard(dashboardContent);
  } else if (state.currentUser.role === 'admin') {
    renderAdminDashboard(dashboardContent);
  }
}

function renderStudentDashboard(container) {
  const myMessages = DB.messages.filter(m => m.studentId === state.currentUser.id);
  const pendingCount = myMessages.filter(m => m.status === 'pending').length;
  const answeredCount = myMessages.filter(m => m.status === 'answered').length;
  
  container.innerHTML = `
    <div class="content-header">
      <h1 class="content-title">داشبورد دانشجویی</h1>
      <p class="content-subtitle">خوش آمدید ${state.currentUser.name}</p>
    </div>
    
    <div class="grid-3" style="margin-bottom: var(--space-8);">
      <div class="stat-card">
        <div class="stat-card-header">
          <div class="stat-card-icon" style="background: linear-gradient(135deg, var(--color-primary-500), var(--color-primary-700)); color: white;">
            📨
          </div>
        </div>
        <div class="stat-card-value">${myMessages.length}</div>
        <div class="stat-card-label">کل پیام‌ها</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-card-header">
          <div class="stat-card-icon" style="background: linear-gradient(135deg, var(--color-warning-500), var(--color-warning-600)); color: white;">
            ⏳
          </div>
        </div>
        <div class="stat-card-value">${pendingCount}</div>
        <div class="stat-card-label">در انتظار پاسخ</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-card-header">
          <div class="stat-card-icon" style="background: linear-gradient(135deg, var(--color-success-500), var(--color-success-600)); color: white;">
            ✅
          </div>
        </div>
        <div class="stat-card-value">${answeredCount}</div>
        <div class="stat-card-label">پاسخ داده شده</div>
      </div>
    </div>
    
    <div class="glass-card">
      <h2 style="font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); margin-bottom: var(--space-6);">
        پیام‌های اخیر
      </h2>
      ${myMessages.length > 0 ? renderMessagesList(myMessages) : `
        <div class="empty-state">
          <div class="empty-state-icon">📭</div>
          <div class="empty-state-text">هنوز پیامی ارسال نکرده‌اید</div>
        </div>
      `}
    </div>
  `;
}

function renderProfessorDashboard(container) {
  const myMessages = DB.messages.filter(m => m.professorId === state.currentUser.id);
  const pendingCount = myMessages.filter(m => m.status === 'pending').length;
  const answeredCount = myMessages.filter(m => m.status === 'answered').length;
  
  container.innerHTML = `
    <div class="content-header">
      <h1 class="content-title">داشبورد استاد</h1>
      <p class="content-subtitle">خوش آمدید ${state.currentUser.name}</p>
    </div>
    
    <div class="grid-3" style="margin-bottom: var(--space-8);">
      <div class="stat-card">
        <div class="stat-card-header">
          <div class="stat-card-icon" style="background: linear-gradient(135deg, var(--color-primary-500), var(--color-primary-700)); color: white;">
            📥
          </div>
        </div>
        <div class="stat-card-value">${myMessages.length}</div>
        <div class="stat-card-label">کل پیام‌های دریافتی</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-card-header">
          <div class="stat-card-icon" style="background: linear-gradient(135deg, var(--color-error-500), var(--color-error-600)); color: white;">
            🔔
          </div>
        </div>
        <div class="stat-card-value">${pendingCount}</div>
        <div class="stat-card-label">نیاز به پاسخ</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-card-header">
          <div class="stat-card-icon" style="background: linear-gradient(135deg, var(--color-success-500), var(--color-success-600)); color: white;">
            ✅
          </div>
        </div>
        <div class="stat-card-value">${answeredCount}</div>
        <div class="stat-card-label">پاسخ داده شده</div>
      </div>
    </div>
    
    <div class="glass-card">
      <h2 style="font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); margin-bottom: var(--space-6);">
        پیام‌های دانشجویان
      </h2>
      ${myMessages.length > 0 ? renderProfessorMessages(myMessages) : `
        <div class="empty-state">
          <div class="empty-state-icon">📭</div>
          <div class="empty-state-text">پیامی وجود ندارد</div>
        </div>
      `}
    </div>
  `;
}

function renderAdminDashboard(container) {
  container.innerHTML = `
    <div class="content-header">
      <h1 class="content-title">داشبورد مدیریت</h1>
      <p class="content-subtitle">خوش آمدید ${state.currentUser.name}</p>
    </div>
    
    <div class="grid-4" style="margin-bottom: var(--space-8);">
      <div class="stat-card">
        <div class="stat-card-header">
          <div class="stat-card-icon" style="background: linear-gradient(135deg, var(--color-info-500), var(--color-info-600)); color: white;">
            👥
          </div>
        </div>
        <div class="stat-card-value">${DB.users.length}</div>
        <div class="stat-card-label">کل کاربران</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-card-header">
          <div class="stat-card-icon" style="background: linear-gradient(135deg, var(--color-primary-500), var(--color-primary-700)); color: white;">
            🎓
          </div>
        </div>
        <div class="stat-card-value">${DB.users.filter(u => u.role === 'student').length}</div>
        <div class="stat-card-label">دانشجویان</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-card-header">
          <div class="stat-card-icon" style="background: linear-gradient(135deg, var(--color-accent-500), var(--color-accent-600)); color: white;">
            👨‍🏫
          </div>
        </div>
        <div class="stat-card-value">${DB.users.filter(u => u.role === 'professor').length}</div>
        <div class="stat-card-label">اساتید</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-card-header">
          <div class="stat-card-icon" style="background: linear-gradient(135deg, var(--color-success-500), var(--color-success-600)); color: white;">
            📊
          </div>
        </div>
        <div class="stat-card-value">${DB.messages.length}</div>
        <div class="stat-card-label">کل گزارش‌ها</div>
      </div>
    </div>
    
    <div class="glass-card">
      <h2 style="font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); margin-bottom: var(--space-6);">
        آمار کلی سیستم
      </h2>
      <div style="display: grid; gap: var(--space-4);">
        <div style="padding: var(--space-4); background: var(--bg-tertiary); border-radius: var(--radius-lg);">
          <div style="color: var(--text-secondary); font-size: var(--font-size-sm); margin-bottom: var(--space-2);">میانگین زمان پاسخگویی</div>
          <div style="font-size: var(--font-size-2xl); font-weight: var(--font-weight-bold);">2.5 روز</div>
        </div>
        <div style="padding: var(--space-4); background: var(--bg-tertiary); border-radius: var(--radius-lg);">
          <div style="color: var(--text-secondary); font-size: var(--font-size-sm); margin-bottom: var(--space-2);">نرخ پاسخگویی</div>
          <div style="font-size: var(--font-size-2xl); font-weight: var(--font-weight-bold);">75%</div>
        </div>
      </div>
    </div>
  `;
}

function renderMessagesList(messages) {
  return messages.map(msg => {
    const student = DB.users.find(u => u.id === msg.studentId);
    const professor = DB.users.find(u => u.id === msg.professorId);
    
    return `
      <div style="padding: var(--space-4); border-bottom: 1px solid var(--border-subtle); display: flex; gap: var(--space-4); align-items: start;">
        <div class="avatar">${professor?.name.charAt(0) || '؟'}</div>
        <div style="flex: 1;">
          <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-2);">
            <h3 style="font-weight: var(--font-weight-semibold);">${msg.title}</h3>
            <span class="badge badge-${msg.status === 'pending' ? 'warning' : 'success'}">
              ${msg.status === 'pending' ? 'در انتظار' : 'پاسخ داده شده'}
            </span>
          </div>
          <p style="color: var(--text-secondary); font-size: var(--font-size-sm); margin-bottom: var(--space-2);">${msg.content}</p>
          ${msg.response ? `<div style="padding: var(--space-3); background: var(--bg-tertiary); border-radius: var(--radius-md); margin-top: var(--space-2);">
            <div style="font-size: var(--font-size-xs); color: var(--text-tertiary); margin-bottom: var(--space-1);">پاسخ استاد:</div>
            <div style="color: var(--text-secondary); font-size: var(--font-size-sm);">${msg.response}</div>
          </div>` : ''}
          <div style="color: var(--text-tertiary); font-size: var(--font-size-xs); margin-top: var(--space-2);">
            به: ${professor?.name || 'نامشخص'} • ${msg.date}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderProfessorMessages(messages) {
  return messages.map(msg => {
    const student = DB.users.find(u => u.id === msg.studentId);
    
    return `
      <div style="padding: var(--space-4); border-bottom: 1px solid var(--border-subtle); display: flex; gap: var(--space-4); align-items: start;">
        <div class="avatar">${student?.name.charAt(0) || '؟'}</div>
        <div style="flex: 1;">
          <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-2);">
            <h3 style="font-weight: var(--font-weight-semibold);">${msg.title}</h3>
            <span class="badge badge-${msg.status === 'pending' ? 'error' : 'success'}">
              ${msg.status === 'pending' ? 'نیاز به پاسخ' : 'پاسخ داده شده'}
            </span>
          </div>
          <p style="color: var(--text-secondary); font-size: var(--font-size-sm); margin-bottom: var(--space-2);">${msg.content}</p>
          ${msg.status === 'pending' ? `
            <button class="btn btn-primary" onclick="answerMessage(${msg.id})" style="margin-top: var(--space-3);">
              پاسخ دادن
            </button>
          ` : `
            <div style="padding: var(--space-3); background: var(--color-success-50); border-radius: var(--radius-md); margin-top: var(--space-2);">
              <div style="font-size: var(--font-size-xs); color: var(--color-success-700); margin-bottom: var(--space-1);">پاسخ شما:</div>
              <div style="color: var(--color-success-700); font-size: var(--font-size-sm);">${msg.response}</div>
            </div>
          `}
          <div style="color: var(--text-tertiary); font-size: var(--font-size-xs); margin-top: var(--space-2);">
            از: ${student?.name || 'نامشخص'} • ${msg.date}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ═══ Modal Management ═══
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
  }
}

function answerMessage(messageId) {
  const message = DB.messages.find(m => m.id === messageId);
  if (!message) return;
  
  const response = prompt('پاسخ خود را وارد کنید:');
  if (response && response.trim()) {
    message.status = 'answered';
    message.response = response.trim();
    showToast('پاسخ با موفقیت ثبت شد', 'success');
    renderDashboard();
  }
}

// ═══ Toast Notifications ═══
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️'
  };
  
  toast.innerHTML = `
    <span style="font-size: var(--font-size-lg);">${icons[type] || icons.info}</span>
    <span>${message}</span>
  `;
  
  const container = document.getElementById('toast-container');
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ═══ Utility Functions ═══
function getRoleLabel(role) {
  const labels = {
    student: 'دانشجو',
    professor: 'استاد',
    admin: 'مدیر سیستم'
  };
  return labels[role] || role;
}

// ═══ Keyboard Shortcuts ═══
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(modal => {
      modal.classList.remove('active');
    });
  }
  
  if (e.key === 'Enter' && state.currentPage === 'auth') {
    login();
  }
});

// ═══ Initialization ═══
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  
  // Check for saved user session
  const savedUser = localStorage.getItem('currentUser');
  if (savedUser) {
    try {
      state.currentUser = JSON.parse(savedUser);
      showPage('dashboard');
      renderDashboard();
    } catch (e) {
      localStorage.removeItem('currentUser');
    }
  }
});

// Add keyframe for toast exit
const style = document.createElement('style');
style.textContent = `
  @keyframes slideOut {
    to {
      transform: translateX(-100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
