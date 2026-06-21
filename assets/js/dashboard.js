// /* Dashboard Charts & Stats */

// const DashboardManager = {
//   init(page) {
//     this.page = page;
//     if (page === 'admin') this.initAdminDashboard();
//     else if (page === 'manager') this.initManagerDashboard();
//     else if (page === 'frontdesk') this.initFrontDeskDashboard();
//     else if (page === 'housekeeping') this.initHousekeepingDashboard();
//     else if (page === 'reports') this.initReports();
//   },

//   getStats() {
//     const rooms = HotelApp.getData('hotelRooms') || [];
//     const reservations = HotelApp.getData('hotelReservations') || [];
//     const tasks = HotelApp.getData('hotelTasks') || [];
//     const bills = HotelApp.getData('hotelBills') || [];
//     const stays = HotelApp.getData('hotelStays') || [];

//     const today = new Date().toISOString().split('T')[0];
//     const todayRevenue = bills.filter(b => b.date === today && b.status === 'paid')
//       .reduce((sum, b) => sum + b.amount, 0);

//     return {
//       totalRooms: rooms.length,
//       availableRooms: rooms.filter(r => r.status === 'available').length,
//       occupiedRooms: rooms.filter(r => r.status === 'occupied').length,
//       maintenanceRooms: rooms.filter(r => r.status === 'maintenance').length,
//       activeReservations: reservations.filter(r => r.status === 'confirmed').length,
//       pendingTasks: tasks.filter(t => t.status === 'pending').length,
//       inProgressTasks: tasks.filter(t => t.status === 'in-progress').length,
//       completedTasks: tasks.filter(t => t.status === 'completed').length,
//       todayRevenue,
//       totalRevenue: bills.filter(b => b.status === 'paid').reduce((s, b) => s + b.amount, 0),
//       occupancyRate: rooms.length ? Math.round((rooms.filter(r => r.status === 'occupied').length / rooms.length) * 100) : 0,
//       activeStays: stays.filter(s => s.status === 'active').length,
//       todayCheckIns: reservations.filter(r => r.checkIn === today).length,
//       todayCheckOuts: reservations.filter(r => r.checkOut === today).length
//     };
//   },

//   initAdminDashboard() {
//     const stats = this.getStats();
//     this.setStatValues({
//       totalRooms: stats.totalRooms,
//       availableRooms: stats.availableRooms,
//       occupiedRooms: stats.occupiedRooms,
//       todayRevenue: stats.todayRevenue,
//       activeReservations: stats.activeReservations,
//       pendingTasks: stats.pendingTasks
//     });

//     this.renderRecentActivity();
//     this.createRevenueChart('revenueChart');
//     this.createOccupancyChart('occupancyChart');
//   },

//   initManagerDashboard() {
//     const stats = this.getStats();
//     this.setStatValues({
//       occupancyRate: stats.occupancyRate,
//       totalRevenue: stats.totalRevenue,
//       activeReservations: stats.activeReservations,
//       totalRooms: stats.totalRooms
//     });

//     this.createRevenueChart('managerRevenueChart');
//     this.createBookingChart('bookingChart');
//     this.renderEmployeeActivity();
//   },

//   initFrontDeskDashboard() {
//     const stats = this.getStats();
//     this.setStatValues({
//       activeReservations: stats.activeReservations,
//       todayCheckIns: stats.todayCheckIns,
//       todayCheckOuts: stats.todayCheckOuts,
//       activeStays: stats.activeStays
//     });

//     this.renderTodayReservations();
//   },

//   initHousekeepingDashboard() {
//     const stats = this.getStats();
//     this.setStatValues({
//       pendingTasks: stats.pendingTasks,
//       inProgressTasks: stats.inProgressTasks,
//       completedTasks: stats.completedTasks,
//       totalRooms: stats.totalRooms
//     });

//     this.createTaskProgressChart('taskProgressChart');
//   },

//   initReports() {
//     this.createRevenueChart('reportRevenueChart');
//     this.createOccupancyChart('reportOccupancyChart');
//     this.createTaskProgressChart('reportHousekeepingChart');
//   },

//   setStatValues(values) {
//     Object.entries(values).forEach(([key, value]) => {
//       const el = document.querySelector(`[data-stat="${key}"]`);
//       if (el) {
//         el.dataset.counter = value;
//         el.dataset.prefix = key.includes('Revenue') ? '$' : '';
//         el.dataset.suffix = key === 'occupancyRate' ? '%' : '';
//         el.textContent = key.includes('Revenue') ? '$0' : '0';
//       }
//     });
//     HotelApp.animateCounters();
//   },

//   renderRecentActivity() {
//     const container = document.getElementById('recentActivity');
//     if (!container) return;

//     const activities = [
//       { icon: 'fa-user-check', color: 'green', text: 'John Smith checked in to Room 102', time: '2 hours ago' },
//       { icon: 'fa-calendar-plus', color: 'cyan', text: 'New reservation RES-003 created', time: '3 hours ago' },
//       { icon: 'fa-broom', color: 'orange', text: 'Room 202 cleaning in progress', time: '4 hours ago' },
//       { icon: 'fa-credit-card', color: 'green', text: 'Payment received - BILL-001 ($600)', time: '5 hours ago' },
//       { icon: 'fa-door-open', color: 'red', text: 'Room 401 pre-arrival prep completed', time: '6 hours ago' }
//     ];

//     container.innerHTML = activities.map(a => `
//       <div class="activity-item animate-fade-in-up">
//         <div class="activity-icon stat-icon ${a.color}"><i class="fas ${a.icon}"></i></div>
//         <div class="activity-content">
//           <p>${a.text}</p>
//           <small>${a.time}</small>
//         </div>
//       </div>
//     `).join('');
//   },

//   renderEmployeeActivity() {
//     const container = document.getElementById('employeeActivity');
//     if (!container) return;

//     const employees = [
//       { name: 'Alice Chen', role: 'Front Desk', action: 'Processed 5 check-ins', time: 'Today' },
//       { name: 'Bob Wilson', role: 'Housekeeping', action: 'Completed 8 room cleanings', time: 'Today' },
//       { name: 'Carol Martinez', role: 'Manager', action: 'Approved 3 rate changes', time: 'Today' },
//       { name: 'David Lee', role: 'Front Desk', action: 'Created 4 reservations', time: 'Today' }
//     ];

//     container.innerHTML = employees.map(e => `
//       <div class="activity-item">
//         <div class="activity-icon stat-icon cyan"><i class="fas fa-user"></i></div>
//         <div class="activity-content">
//           <p><strong>${e.name}</strong> (${e.role})</p>
//           <p>${e.action}</p>
//           <small>${e.time}</small>
//         </div>
//       </div>
//     `).join('');
//   },

//   renderTodayReservations() {
//     const container = document.getElementById('todayReservations');
//     if (!container) return;

//     const reservations = HotelApp.getData('hotelReservations') || [];
//     const today = new Date().toISOString().split('T')[0];
//     const todayRes = reservations.filter(r => r.checkIn === today || r.checkOut === today);

//     if (!todayRes.length) {
//       container.innerHTML = '<div class="empty-state"><i class="fas fa-calendar"></i><p>No reservations for today</p></div>';
//       return;
//     }

//     container.innerHTML = `
//       <div class="table-wrapper">
//         <table class="data-table">
//           <thead><tr><th>ID</th><th>Guest</th><th>Room</th><th>Check-In</th><th>Check-Out</th><th>Status</th></tr></thead>
//           <tbody>${todayRes.map(r => `
//             <tr>
//               <td>${r.id}</td><td>${r.guestName}</td><td>${r.roomNumber}</td>
//               <td>${HotelApp.formatDate(r.checkIn)}</td><td>${HotelApp.formatDate(r.checkOut)}</td>
//               <td>${HotelApp.getStatusBadge(r.status)}</td>
//             </tr>
//           `).join('')}</tbody>
//         </table>
//       </div>`;
//   },

//   createRevenueChart(canvasId) {
//     const canvas = document.getElementById(canvasId);
//     if (!canvas || typeof Chart === 'undefined') return;

//     new Chart(canvas, {
//       type: 'line',
//       data: {
//         labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
//         datasets: [{
//           label: 'Revenue ($)',
//           data: [45000, 52000, 48000, 61000, 55000, 67000],
//           borderColor: '#06B6D4',
//           backgroundColor: 'rgba(6, 182, 212, 0.1)',
//           fill: true,
//           tension: 0.4,
//           pointBackgroundColor: '#06B6D4',
//           pointRadius: 5
//         }]
//       },
//       options: {
//         responsive: true,
//         maintainAspectRatio: false,
//         plugins: { legend: { display: false } },
//         scales: {
//           y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
//           x: { grid: { display: false } }
//         }
//       }
//     });
//   },

//   createOccupancyChart(canvasId) {
//     const canvas = document.getElementById(canvasId);
//     if (!canvas || typeof Chart === 'undefined') return;

//     const stats = this.getStats();

//     new Chart(canvas, {
//       type: 'doughnut',
//       data: {
//         labels: ['Occupied', 'Available', 'Maintenance'],
//         datasets: [{
//           data: [stats.occupiedRooms, stats.availableRooms, stats.maintenanceRooms],
//           backgroundColor: ['#EF4444', '#10B981', '#F59E0B'],
//           borderWidth: 0
//         }]
//       },
//       options: {
//         responsive: true,
//         maintainAspectRatio: false,
//         cutout: '65%',
//         plugins: { legend: { position: 'bottom' } }
//       }
//     });
//   },

//   createBookingChart(canvasId) {
//     const canvas = document.getElementById(canvasId);
//     if (!canvas || typeof Chart === 'undefined') return;

//     new Chart(canvas, {
//       type: 'bar',
//       data: {
//         labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
//         datasets: [{
//           label: 'Bookings',
//           data: [12, 19, 15, 22, 28, 35, 30],
//           backgroundColor: 'rgba(6, 182, 212, 0.8)',
//           borderRadius: 8
//         }]
//       },
//       options: {
//         responsive: true,
//         maintainAspectRatio: false,
//         plugins: { legend: { display: false } },
//         scales: {
//           y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
//           x: { grid: { display: false } }
//         }
//       }
//     });
//   },

//   createTaskProgressChart(canvasId) {
//     const canvas = document.getElementById(canvasId);
//     if (!canvas || typeof Chart === 'undefined') return;

//     const stats = this.getStats();

//     new Chart(canvas, {
//       type: 'bar',
//       data: {
//         labels: ['Pending', 'In Progress', 'Completed'],
//         datasets: [{
//           label: 'Tasks',
//           data: [stats.pendingTasks, stats.inProgressTasks, stats.completedTasks],
//           backgroundColor: ['#F59E0B', '#06B6D4', '#10B981'],
//           borderRadius: 8
//         }]
//       },
//       options: {
//         responsive: true,
//         maintainAspectRatio: false,
//         plugins: { legend: { display: false } },
//         scales: {
//           y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
//           x: { grid: { display: false } }
//         }
//       }
//     });
//   }
// };
