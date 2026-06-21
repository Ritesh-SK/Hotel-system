// /* Reservation & Guest Management */

// const ReservationManager = {
//   init() {
//     this.reservations = HotelApp.getData('hotelReservations') || [];
//     this.stays = HotelApp.getData('hotelStays') || [];
//     this.rooms = HotelApp.getData('hotelRooms') || [];
//     this.renderReservations();
//     this.initCreateForm();
//     this.initReservationDetails();
//     this.initCheckInForm();
//     this.initCheckOutForm();
//     this.renderActiveStays();
//   },

//   renderReservations(filter = {}) {
//     const container = document.getElementById('reservationsTable');
//     if (!container) return;

//     let filtered = [...this.reservations];

//     if (filter.status && filter.status !== 'all') {
//       filtered = filtered.filter(r => r.status === filter.status);
//     }
//     if (filter.search) {
//       const q = filter.search.toLowerCase();
//       filtered = filtered.filter(r =>
//         r.guestName.toLowerCase().includes(q) ||
//         r.id.toLowerCase().includes(q) ||
//         r.roomNumber.includes(q)
//       );
//     }

//     container.innerHTML = `
//       <table class="data-table">
//         <thead>
//           <tr>
//             <th>Reservation ID</th><th>Guest Name</th><th>Room</th>
//             <th>Check-In</th><th>Check-Out</th><th>Status</th><th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           ${filtered.length ? filtered.map(r => `
//             <tr>
//               <td><strong>${r.id}</strong></td>
//               <td>${r.guestName}</td>
//               <td>${r.roomNumber}</td>
//               <td>${HotelApp.formatDate(r.checkIn)}</td>
//               <td>${HotelApp.formatDate(r.checkOut)}</td>
//               <td>${HotelApp.getStatusBadge(r.status)}</td>
//               <td class="table-actions">
//                 <a href="reservation-details.html?id=${r.id}" class="btn btn-sm btn-outline"><i class="fas fa-eye"></i></a>
//                 <button class="btn btn-sm btn-warning" onclick="ReservationManager.editReservation('${r.id}')"><i class="fas fa-edit"></i></button>
//                 <button class="btn btn-sm btn-danger" onclick="ReservationManager.cancelReservation('${r.id}')"><i class="fas fa-times"></i></button>
//               </td>
//             </tr>
//           `).join('') : '<tr><td colspan="7" style="text-align:center;padding:2rem">No reservations found</td></tr>'}
//         </tbody>
//       </table>`;

//     const searchInput = document.getElementById('reservationSearch');
//     const statusFilter = document.getElementById('reservationStatusFilter');

//     if (searchInput && !searchInput.dataset.bound) {
//       searchInput.dataset.bound = 'true';
//       searchInput.addEventListener('input', () => this.renderReservations({
//         search: searchInput.value,
//         status: statusFilter?.value
//       }));
//     }
//     if (statusFilter && !statusFilter.dataset.bound) {
//       statusFilter.dataset.bound = 'true';
//       statusFilter.addEventListener('change', () => this.renderReservations({
//         search: searchInput?.value,
//         status: statusFilter.value
//       }));
//     }
//   },

//   initCreateForm() {
//     const form = document.getElementById('createReservationForm');
//     if (!form) return;

//     const roomSelect = document.getElementById('resRoom');
//     if (roomSelect) {
//       const available = this.rooms.filter(r => r.status === 'available');
//       roomSelect.innerHTML = '<option value="">Select Room</option>' +
//         available.map(r => `<option value="${r.number}">Room ${r.number} - ${r.type} (${HotelApp.formatCurrency(r.price)}/night)</option>`).join('');
//     }

//     const params = new URLSearchParams(window.location.search);
//     const preRoom = params.get('room');
//     if (preRoom && roomSelect) roomSelect.value = preRoom;

//     form.addEventListener('submit', (e) => {
//       e.preventDefault();
//       if (!HotelApp.validateForm(form)) {
//         HotelApp.showToast('Please fill in all required fields', 'error');
//         return;
//       }

//       const checkIn = document.getElementById('resCheckIn').value;
//       const checkOut = document.getElementById('resCheckOut').value;

//       if (new Date(checkOut) <= new Date(checkIn)) {
//         HotelApp.showToast('Check-out must be after check-in', 'error');
//         return;
//       }

//       const newRes = {
//         id: 'RES-' + String(this.reservations.length + 1).padStart(3, '0'),
//         guestName: document.getElementById('resGuestName').value.trim(),
//         roomNumber: document.getElementById('resRoom').value,
//         checkIn,
//         checkOut,
//         status: 'confirmed',
//         email: document.getElementById('resEmail')?.value || '',
//         phone: document.getElementById('resPhone')?.value || ''
//       };

//       this.reservations.push(newRes);
//       HotelApp.setData('hotelReservations', this.reservations);
//       HotelApp.showToast('Reservation created successfully!', 'success');
//       setTimeout(() => { window.location.href = 'reservations.html'; }, 1000);
//     });
//   },

//   initReservationDetails() {
//     const container = document.getElementById('reservationDetailsContent');
//     if (!container) return;

//     const params = new URLSearchParams(window.location.search);
//     const id = params.get('id');
//     const res = this.reservations.find(r => r.id === id);

//     if (!res) {
//       container.innerHTML = '<div class="empty-state"><p>Reservation not found</p><a href="reservations.html" class="btn btn-primary">Back</a></div>';
//       return;
//     }

//     const room = this.rooms.find(r => r.number === res.roomNumber);
//     const nights = Math.ceil((new Date(res.checkOut) - new Date(res.checkIn)) / (1000 * 60 * 60 * 24));
//     const total = room ? room.price * nights : 0;

//     container.innerHTML = `
//       <div class="glass-card animate-fade-in-up">
//         <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:2rem">
//           <div><h2>${res.id}</h2><p style="color:var(--text-secondary)">Reservation Details</p></div>
//           ${HotelApp.getStatusBadge(res.status)}
//         </div>
//         <div class="form-grid dashboard-form">
//           <div class="form-group"><label>Guest Name</label><input class="form-control" value="${res.guestName}" readonly></div>
//           <div class="form-group"><label>Room Number</label><input class="form-control" value="${res.roomNumber}" readonly></div>
//           <div class="form-group"><label>Check-In Date</label><input class="form-control" value="${HotelApp.formatDate(res.checkIn)}" readonly></div>
//           <div class="form-group"><label>Check-Out Date</label><input class="form-control" value="${HotelApp.formatDate(res.checkOut)}" readonly></div>
//           <div class="form-group"><label>Email</label><input class="form-control" value="${res.email || 'N/A'}" readonly></div>
//           <div class="form-group"><label>Phone</label><input class="form-control" value="${res.phone || 'N/A'}" readonly></div>
//           <div class="form-group"><label>Nights</label><input class="form-control" value="${nights}" readonly></div>
//           <div class="form-group"><label>Estimated Total</label><input class="form-control" value="${HotelApp.formatCurrency(total)}" readonly></div>
//         </div>
//         <div style="margin-top:1.5rem;display:flex;gap:0.75rem;flex-wrap:wrap">
//           <a href="reservations.html" class="btn btn-secondary"><i class="fas fa-arrow-left"></i> Back</a>
//           <a href="checkin.html?res=${res.id}" class="btn btn-success"><i class="fas fa-sign-in-alt"></i> Check In</a>
//           <a href="billing.html" class="btn btn-primary"><i class="fas fa-file-invoice"></i> View Billing</a>
//         </div>
//       </div>`;
//   },

//   cancelReservation(id) {
//     const res = this.reservations.find(r => r.id === id);
//     if (!res) return;
//     if (confirm(`Cancel reservation ${id} for ${res.guestName}?`)) {
//       res.status = 'cancelled';
//       HotelApp.setData('hotelReservations', this.reservations);
//       HotelApp.showToast('Reservation cancelled', 'warning');
//       this.renderReservations();
//     }
//   },

//   editReservation(id) {
//     HotelApp.showToast('Edit feature - redirect to create form with pre-filled data', 'info');
//   },

//   initCheckInForm() {
//     const form = document.getElementById('checkInForm');
//     if (!form) return;

//     const resSelect = document.getElementById('checkInReservation');
//     if (resSelect) {
//       const pending = this.reservations.filter(r => r.status === 'confirmed');
//       resSelect.innerHTML = '<option value="">Select Reservation</option>' +
//         pending.map(r => `<option value="${r.id}">${r.id} - ${r.guestName} (Room ${r.roomNumber})</option>`).join('');
//     }

//     const params = new URLSearchParams(window.location.search);
//     const preRes = params.get('res');
//     if (preRes && resSelect) resSelect.value = preRes;

//     form.addEventListener('submit', (e) => {
//       e.preventDefault();
//       if (!HotelApp.validateForm(form)) {
//         HotelApp.showToast('Please fill in all fields', 'error');
//         return;
//       }

//       const resId = document.getElementById('checkInReservation').value;
//       const res = this.reservations.find(r => r.id === resId);
//       if (!res) return;

//       const stay = {
//         id: 'STAY-' + String(this.stays.length + 1).padStart(3, '0'),
//         guestName: res.guestName,
//         roomNumber: res.roomNumber,
//         checkIn: new Date().toISOString().split('T')[0],
//         checkOut: res.checkOut,
//         status: 'active'
//       };

//       this.stays.push(stay);
//       const room = this.rooms.find(r => r.number === res.roomNumber);
//       if (room) room.status = 'occupied';

//       HotelApp.setData('hotelStays', this.stays);
//       HotelApp.setData('hotelRooms', this.rooms);
//       HotelApp.showToast(`${res.guestName} checked in successfully!`, 'success');
//       setTimeout(() => { window.location.href = 'active-stays.html'; }, 1000);
//     });
//   },

//   initCheckOutForm() {
//     const form = document.getElementById('checkOutForm');
//     if (!form) return;

//     const staySelect = document.getElementById('checkOutStay');
//     if (staySelect) {
//       const active = this.stays.filter(s => s.status === 'active');
//       staySelect.innerHTML = '<option value="">Select Active Stay</option>' +
//         active.map(s => `<option value="${s.id}">${s.guestName} - Room ${s.roomNumber}</option>`).join('');
//     }

//     form.addEventListener('submit', (e) => {
//       e.preventDefault();
//       if (!HotelApp.validateForm(form)) {
//         HotelApp.showToast('Please select a guest', 'error');
//         return;
//       }

//       const stayId = document.getElementById('checkOutStay').value;
//       const stay = this.stays.find(s => s.id === stayId);
//       if (!stay) return;

//       stay.status = 'checked-out';
//       stay.checkOut = new Date().toISOString().split('T')[0];

//       const room = this.rooms.find(r => r.number === stay.roomNumber);
//       if (room) room.status = 'available';

//       HotelApp.setData('hotelStays', this.stays);
//       HotelApp.setData('hotelRooms', this.rooms);
//       HotelApp.showToast(`${stay.guestName} checked out successfully!`, 'success');
//       setTimeout(() => { window.location.href = 'billing.html'; }, 1000);
//     });
//   },

//   renderActiveStays() {
//     const container = document.getElementById('activeStaysTable');
//     if (!container) return;

//     const active = this.stays.filter(s => s.status === 'active');

//     container.innerHTML = `
//       <table class="data-table">
//         <thead>
//           <tr><th>Stay ID</th><th>Guest Name</th><th>Room</th><th>Check-In</th><th>Check-Out</th><th>Status</th><th>Actions</th></tr>
//         </thead>
//         <tbody>
//           ${active.length ? active.map(s => `
//             <tr>
//               <td>${s.id}</td><td>${s.guestName}</td><td>${s.roomNumber}</td>
//               <td>${HotelApp.formatDate(s.checkIn)}</td><td>${HotelApp.formatDate(s.checkOut)}</td>
//               <td>${HotelApp.getStatusBadge(s.status)}</td>
//               <td><a href="checkout.html?stay=${s.id}" class="btn btn-sm btn-warning"><i class="fas fa-sign-out-alt"></i> Check Out</a></td>
//             </tr>
//           `).join('') : '<tr><td colspan="7" style="text-align:center;padding:2rem">No active stays</td></tr>'}
//         </tbody>
//       </table>`;
//   }
// };

// /* Housekeeping Tasks */
// const HousekeepingManager = {
//   init() {
//     this.tasks = HotelApp.getData('hotelTasks') || [];
//     this.renderKanban();
//     this.initDragDrop();
//     this.initTaskDetails();
//   },

//   renderKanban() {
//     ['pending', 'in-progress', 'completed'].forEach(status => {
//       const col = document.getElementById(`kanban-${status}`);
//       if (!col) return;

//       const tasks = this.tasks.filter(t => t.status === status);
//       const countEl = document.querySelector(`[data-kanban-count="${status}"]`);
//       if (countEl) countEl.textContent = tasks.length;

//       col.innerHTML = tasks.map(t => `
//         <div class="task-card" draggable="true" data-task-id="${t.id}">
//           <strong>Room ${t.roomNumber}</strong>
//           <p style="font-size:0.85rem;color:var(--text-secondary);margin:0.5rem 0">${t.description}</p>
//           <a href="task-details.html?id=${t.id}" style="font-size:0.8rem;color:var(--accent)">View Details</a>
//         </div>
//       `).join('');
//     });
//   },

//   initDragDrop() {
//     document.querySelectorAll('.task-card').forEach(card => {
//       card.addEventListener('dragstart', (e) => {
//         e.dataTransfer.setData('text/plain', card.dataset.taskId);
//         card.classList.add('dragging');
//       });
//       card.addEventListener('dragend', () => card.classList.remove('dragging'));
//     });

//     document.querySelectorAll('.kanban-column').forEach(col => {
//       col.addEventListener('dragover', (e) => {
//         e.preventDefault();
//         col.classList.add('drag-over');
//       });
//       col.addEventListener('dragleave', () => col.classList.remove('drag-over'));
//       col.addEventListener('drop', (e) => {
//         e.preventDefault();
//         col.classList.remove('drag-over');
//         const taskId = e.dataTransfer.getData('text/plain');
//         const newStatus = col.dataset.status;
//         const task = this.tasks.find(t => t.id === taskId);
//         if (task && task.status !== newStatus) {
//           task.status = newStatus;
//           HotelApp.setData('hotelTasks', this.tasks);
//           HotelApp.showToast(`Task moved to ${newStatus.replace('-', ' ')}`, 'success');
//           this.renderKanban();
//           this.initDragDrop();
//         }
//       });
//     });
//   },

//   initTaskDetails() {
//     const container = document.getElementById('taskDetailsContent');
//     if (!container) return;

//     const params = new URLSearchParams(window.location.search);
//     const id = params.get('id');
//     const task = this.tasks.find(t => t.id === id);

//     if (!task) {
//       container.innerHTML = '<div class="empty-state"><p>Task not found</p></div>';
//       return;
//     }

//     container.innerHTML = `
//       <div class="glass-card animate-fade-in-up">
//         <div style="display:flex;justify-content:space-between;margin-bottom:1.5rem">
//           <h2>Task ${task.id}</h2>
//           ${HotelApp.getStatusBadge(task.status)}
//         </div>
//         <div class="form-grid dashboard-form">
//           <div class="form-group"><label>Room Number</label><input class="form-control" value="${task.roomNumber}" readonly></div>
//           <div class="form-group"><label>Status</label><input class="form-control" value="${task.status}" readonly></div>
//           <div class="form-group" style="grid-column:1/-1"><label>Description</label>
//             <textarea class="form-control" rows="3" readonly>${task.description}</textarea></div>
//         </div>
//         <div style="margin-top:1.5rem;display:flex;gap:0.75rem">
//           <a href="housekeeping-tasks.html" class="btn btn-secondary"><i class="fas fa-arrow-left"></i> Back</a>
//         </div>
//       </div>`;
//   }
// };

// document.addEventListener('DOMContentLoaded', () => {
//   if (document.getElementById('reservationsTable') || document.getElementById('createReservationForm') ||
//       document.getElementById('checkInForm') || document.getElementById('checkOutForm') ||
//       document.getElementById('activeStaysTable') || document.getElementById('reservationDetailsContent')) {
//     ReservationManager.init();
//   }
//   if (document.getElementById('kanban-pending') || document.getElementById('taskDetailsContent')) {
//     HousekeepingManager.init();
//   }
// });
