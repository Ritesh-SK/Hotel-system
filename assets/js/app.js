// /* Hotel Management System - Core Application */

// const HotelApp = {
//   roles: {
//     admin: { name: 'Admin', dashboard: 'admin-dashboard.html', icon: 'fa-user-shield' },
//     manager: { name: 'Manager', dashboard: 'manager-dashboard.html', icon: 'fa-user-tie' },
//     frontdesk: { name: 'Front Desk Staff', dashboard: 'frontdesk-dashboard.html', icon: 'fa-concierge-bell' },
//     housekeeping: { name: 'Housekeeping Staff', dashboard: 'housekeeping-dashboard.html', icon: 'fa-broom' }
//   },

//   init() {
//     this.initTheme();
//     this.initLogin();
//     this.initSidebar();
//     this.initNavbar();
//     this.initModals();
//     this.initPageTransition();
//     this.checkAuth();
//     this.setActiveNav();
//   },

//   /* ===== Theme ===== */
//   initTheme() {
//     const saved = localStorage.getItem('hotelTheme') || 'light';
//     document.documentElement.setAttribute('data-theme', saved);

//     document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
//       btn.addEventListener('change', (e) => {
//         const theme = e.target.checked ? 'dark' : 'light';
//         document.documentElement.setAttribute('data-theme', theme);
//         localStorage.setItem('hotelTheme', theme);
//         this.showToast('Theme updated', 'success');
//       });
//       btn.checked = saved === 'dark';
//     });
//   },

//   /* ===== Auth ===== */
//   initLogin() {
//     const loginForm = document.getElementById('loginForm');
//     if (!loginForm) return;

//     let selectedRole = 'admin';

//     document.querySelectorAll('.role-card').forEach(card => {
//       card.addEventListener('click', () => {
//         document.querySelectorAll('.role-card').forEach(c => c.classList.remove('active'));
//         card.classList.add('active');
//         selectedRole = card.dataset.role;
//       });
//     });

//     const firstRole = document.querySelector('.role-card');
//     if (firstRole) firstRole.classList.add('active');

//     loginForm.addEventListener('submit', (e) => {
//       e.preventDefault();
//       const username = document.getElementById('username');
//       const password = document.getElementById('password');
//       let valid = true;

//       [username, password].forEach(field => {
//         const group = field.closest('.form-group');
//         if (!field.value.trim()) {
//           group.classList.add('error');
//           valid = false;
//         } else {
//           group.classList.remove('error');
//         }
//       });

//       if (!valid) {
//         this.showToast('Please fill in all fields', 'error');
//         return;
//       }

//       const btn = loginForm.querySelector('.btn-primary');
//       btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing in...';
//       btn.disabled = true;

//       setTimeout(() => {
//         const user = {
//           username: username.value.trim(),
//           role: selectedRole,
//           roleName: this.roles[selectedRole].name,
//           email: `${username.value.trim().toLowerCase()}@grandluxehotel.com`,
//           loginTime: new Date().toISOString()
//         };

//         if (document.getElementById('rememberMe')?.checked) {
//           localStorage.setItem('hotelUser', JSON.stringify(user));
//         } else {
//           sessionStorage.setItem('hotelUser', JSON.stringify(user));
//         }

//         this.showLoading();
//         setTimeout(() => {
//           window.location.href = this.roles[selectedRole].dashboard;
//         }, 800);
//       }, 1000);
//     });
//   },

//   checkAuth() {
//     const path = window.location.pathname;
//     const isLoginPage = path.endsWith('index.html') || path.endsWith('/') ||
//       path.endsWith('Hotel-System') || path.endsWith('Hotel-System/');

//     const user = JSON.parse(localStorage.getItem('hotelUser') || sessionStorage.getItem('hotelUser') || 'null');

//     if (isLoginPage) {
//       if (user) {
//         window.location.href = HotelApp.roles[user.role]?.dashboard || 'admin-dashboard.html';
//       }
//       return;
//     }

//     if (!user) {
//       window.location.href = 'index.html';
//       return;
//     }

//     const userNameEl = document.getElementById('navUserName');
//     const userRoleEl = document.getElementById('navUserRole');
//     if (userNameEl) userNameEl.textContent = user.username;
//     if (userRoleEl) userRoleEl.textContent = user.roleName;

//     const profileName = document.getElementById('profileName');
//     const profileRole = document.getElementById('profileRole');
//     const profileEmail = document.getElementById('profileEmail');
//     if (profileName) profileName.textContent = user.username;
//     if (profileRole) profileRole.textContent = user.roleName;
//     if (profileEmail) profileEmail.textContent = user.email;
//   },

//   logout() {
//     localStorage.removeItem('hotelUser');
//     sessionStorage.removeItem('hotelUser');
//     this.showToast('Logged out successfully', 'success');
//     setTimeout(() => { window.location.href = 'index.html'; }, 500);
//   },

//   getUser() {
//     return JSON.parse(localStorage.getItem('hotelUser') || sessionStorage.getItem('hotelUser') || 'null');
//   },

//   /* ===== Sidebar ===== */
//   initSidebar() {
//     const sidebar = document.getElementById('sidebar');
//     const toggle = document.getElementById('sidebarToggle');
//     const hamburger = document.getElementById('hamburger');
//     const overlay = document.getElementById('sidebarOverlay');
//     const mainContent = document.querySelector('.main-content');

//     if (!sidebar) return;

//     const collapsed = localStorage.getItem('sidebarCollapsed') === 'true';
//     if (collapsed && window.innerWidth > 768) {
//       sidebar.classList.add('collapsed');
//       mainContent?.classList.add('sidebar-collapsed');
//     }

//     toggle?.addEventListener('click', () => {
//       sidebar.classList.toggle('collapsed');
//       mainContent?.classList.toggle('sidebar-collapsed');
//       localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('collapsed'));
//     });

//     hamburger?.addEventListener('click', () => {
//       sidebar.classList.toggle('mobile-open');
//       overlay?.classList.toggle('active');
//     });

//     overlay?.addEventListener('click', () => {
//       sidebar.classList.remove('mobile-open');
//       overlay.classList.remove('active');
//     });
//   },

//   setActiveNav() {
//     const currentPage = window.location.pathname.split('/').pop() || 'index.html';
//     document.querySelectorAll('.sidebar-nav a, .top-nav-links a').forEach(link => {
//       const href = link.getAttribute('href');
//       if (href === currentPage) link.classList.add('active');
//     });
//   },

//   /* ===== Navbar ===== */
//   initNavbar() {
//     document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
//       e.preventDefault();
//       this.logout();
//     });

//     document.getElementById('navLogout')?.addEventListener('click', (e) => {
//       e.preventDefault();
//       this.logout();
//     });
//   },

//   /* ===== Modals ===== */
//   initModals() {
//     document.querySelectorAll('[data-modal]').forEach(trigger => {
//       trigger.addEventListener('click', () => {
//         const modalId = trigger.dataset.modal;
//         document.getElementById(modalId)?.classList.add('active');
//       });
//     });

//     document.querySelectorAll('.modal-close, [data-modal-close]').forEach(btn => {
//       btn.addEventListener('click', () => {
//         btn.closest('.modal-overlay')?.classList.remove('active');
//       });
//     });

//     document.querySelectorAll('.modal-overlay').forEach(overlay => {
//       overlay.addEventListener('click', (e) => {
//         if (e.target === overlay) overlay.classList.remove('active');
//       });
//     });
//   },

//   /* ===== Page Transition ===== */
//   initPageTransition() {
//     document.querySelectorAll('a[href]:not([target="_blank"])').forEach(link => {
//       const href = link.getAttribute('href');
//       if (!href || href.startsWith('#') || href.startsWith('http')) return;
//       link.addEventListener('click', (e) => {
//         if (e.ctrlKey || e.metaKey) return;
//         e.preventDefault();
//         document.body.style.opacity = '0';
//         document.body.style.transition = 'opacity 0.3s';
//         setTimeout(() => { window.location.href = href; }, 300);
//       });
//     });
//   },

//   /* ===== Toast Notifications ===== */
//   showToast(message, type = 'info') {
//     let container = document.querySelector('.toast-container');
//     if (!container) {
//       container = document.createElement('div');
//       container.className = 'toast-container';
//       document.body.appendChild(container);
//     }

//     const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
//     const toast = document.createElement('div');
//     toast.className = `toast ${type}`;
//     toast.innerHTML = `
//       <i class="fas ${icons[type] || icons.info}"></i>
//       <div class="toast-content"><p>${message}</p></div>
//     `;
//     container.appendChild(toast);

//     setTimeout(() => {
//       toast.classList.add('removing');
//       setTimeout(() => toast.remove(), 300);
//     }, 3000);
//   },

//   /* ===== Loading ===== */
//   showLoading() {
//     let overlay = document.querySelector('.loading-overlay');
//     if (!overlay) {
//       overlay = document.createElement('div');
//       overlay.className = 'loading-overlay';
//       overlay.innerHTML = '<div class="loading-spinner"></div>';
//       document.body.appendChild(overlay);
//     }
//     overlay.classList.remove('hidden');
//   },

//   hideLoading() {
//     document.querySelector('.loading-overlay')?.classList.add('hidden');
//   },

//   /* ===== Form Validation ===== */
//   validateForm(form) {
//     let valid = true;
//     form.querySelectorAll('[required]').forEach(field => {
//       const group = field.closest('.form-group');
//       if (!field.value.trim()) {
//         group?.classList.add('error');
//         valid = false;
//       } else {
//         group?.classList.remove('error');
//       }
//     });
//     return valid;
//   },

//   /* ===== Animated Counters ===== */
//   animateCounters() {
//     document.querySelectorAll('[data-counter]').forEach(el => {
//       const target = parseInt(el.dataset.counter, 10);
//       const prefix = el.dataset.prefix || '';
//       const suffix = el.dataset.suffix || '';
//       const duration = 1500;
//       const start = performance.now();

//       const update = (now) => {
//         const progress = Math.min((now - start) / duration, 1);
//         const eased = 1 - Math.pow(1 - progress, 3);
//         const current = Math.floor(eased * target);
//         el.textContent = prefix + current.toLocaleString() + suffix;
//         if (progress < 1) requestAnimationFrame(update);
//       };
//       requestAnimationFrame(update);
//     });
//   },

//   /* ===== Data Store ===== */
//   getData(key) {
//     return JSON.parse(localStorage.getItem(key) || 'null');
//   },

//   setData(key, data) {
//     localStorage.setItem(key, JSON.stringify(data));
//   },

//   initDefaultData() {
//     if (!this.getData('hotelRooms')) {
//       this.setData('hotelRooms', [
//         { id: 101, number: '101', type: 'Standard', price: 120, status: 'available', floor: 1 },
//         { id: 102, number: '102', type: 'Standard', price: 120, status: 'occupied', floor: 1 },
//         { id: 201, number: '201', type: 'Deluxe', price: 200, status: 'available', floor: 2 },
//         { id: 202, number: '202', type: 'Deluxe', price: 200, status: 'maintenance', floor: 2 },
//         { id: 301, number: '301', type: 'Suite', price: 350, status: 'available', floor: 3 },
//         { id: 302, number: '302', type: 'Suite', price: 350, status: 'occupied', floor: 3 },
//         { id: 401, number: '401', type: 'Presidential', price: 800, status: 'available', floor: 4 },
//         { id: 402, number: '402', type: 'Presidential', price: 800, status: 'available', floor: 4 }
//       ]);
//     }

//     if (!this.getData('hotelReservations')) {
//       this.setData('hotelReservations', [
//         { id: 'RES-001', guestName: 'John Smith', roomNumber: '102', checkIn: '2026-06-20', checkOut: '2026-06-25', status: 'confirmed', email: 'john@email.com', phone: '555-0101' },
//         { id: 'RES-002', guestName: 'Sarah Johnson', roomNumber: '302', checkIn: '2026-06-22', checkOut: '2026-06-28', status: 'confirmed', email: 'sarah@email.com', phone: '555-0102' },
//         { id: 'RES-003', guestName: 'Michael Brown', roomNumber: '201', checkIn: '2026-06-23', checkOut: '2026-06-26', status: 'pending', email: 'michael@email.com', phone: '555-0103' },
//         { id: 'RES-004', guestName: 'Emily Davis', roomNumber: '401', checkIn: '2026-06-18', checkOut: '2026-06-22', status: 'cancelled', email: 'emily@email.com', phone: '555-0104' }
//       ]);
//     }

//     if (!this.getData('hotelStays')) {
//       this.setData('hotelStays', [
//         { id: 'STAY-001', guestName: 'John Smith', roomNumber: '102', checkIn: '2026-06-20', checkOut: '2026-06-25', status: 'active' },
//         { id: 'STAY-002', guestName: 'Sarah Johnson', roomNumber: '302', checkIn: '2026-06-22', checkOut: '2026-06-28', status: 'active' }
//       ]);
//     }

//     if (!this.getData('hotelTasks')) {
//       this.setData('hotelTasks', [
//         { id: 'TSK-001', roomNumber: '101', description: 'Standard cleaning after checkout', status: 'pending' },
//         { id: 'TSK-002', roomNumber: '202', description: 'Deep clean - maintenance complete', status: 'in-progress' },
//         { id: 'TSK-003', roomNumber: '301', description: 'Turn down service', status: 'pending' },
//         { id: 'TSK-004', roomNumber: '102', description: 'Daily housekeeping', status: 'in-progress' },
//         { id: 'TSK-005', roomNumber: '401', description: 'Pre-arrival preparation', status: 'completed' },
//         { id: 'TSK-006', roomNumber: '302', description: 'Fresh towels and amenities', status: 'completed' }
//       ]);
//     }

//     if (!this.getData('hotelBills')) {
//       this.setData('hotelBills', [
//         { id: 'BILL-001', guest: 'John Smith', roomNumber: '102', amount: 600, status: 'paid', date: '2026-06-20' },
//         { id: 'BILL-002', guest: 'Sarah Johnson', roomNumber: '302', amount: 2100, status: 'unpaid', date: '2026-06-22' },
//         { id: 'BILL-003', guest: 'Michael Brown', roomNumber: '201', amount: 600, status: 'partial', date: '2026-06-23' },
//         { id: 'BILL-004', guest: 'Emily Davis', roomNumber: '401', amount: 3200, status: 'paid', date: '2026-06-18' }
//       ]);
//     }
//   },

//   formatDate(dateStr) {
//     return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
//   },

//   formatCurrency(amount) {
//     return '$' + amount.toLocaleString('en-US', { minimumFractionDigits: 2 });
//   },

//   getStatusBadge(status) {
//     const map = {
//       available: 'badge-available', occupied: 'badge-occupied', maintenance: 'badge-maintenance',
//       pending: 'badge-pending', 'in-progress': 'badge-in-progress', completed: 'badge-completed',
//       confirmed: 'badge-confirmed', cancelled: 'badge-cancelled',
//       paid: 'badge-paid', unpaid: 'badge-unpaid', partial: 'badge-partial', active: 'badge-confirmed'
//     };
//     return `<span class="badge ${map[status] || ''}">${status.replace('-', ' ')}</span>`;
//   }
// };

// document.addEventListener('DOMContentLoaded', () => {
//   HotelApp.initDefaultData();
//   HotelApp.init();
//   HotelApp.animateCounters();
// });
