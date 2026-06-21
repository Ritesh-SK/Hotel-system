// /* Room Management */

// const RoomManager = {
//   init() {
//     this.rooms = HotelApp.getData('hotelRooms') || [];
//     this.renderRooms();
//     this.initFilters();
//     this.initAddRoomForm();
//     this.initRoomDetails();
//   },

//   renderRooms(filter = {}) {
//     const container = document.getElementById('roomsGrid');
//     if (!container) return;

//     let filtered = [...this.rooms];

//     if (filter.type && filter.type !== 'all') {
//       filtered = filtered.filter(r => r.type.toLowerCase() === filter.type.toLowerCase());
//     }
//     if (filter.status && filter.status !== 'all') {
//       filtered = filtered.filter(r => r.status === filter.status);
//     }
//     if (filter.search) {
//       const q = filter.search.toLowerCase();
//       filtered = filtered.filter(r =>
//         r.number.includes(q) || r.type.toLowerCase().includes(q)
//       );
//     }

//     if (!filtered.length) {
//       container.innerHTML = '<div class="empty-state"><i class="fas fa-bed"></i><p>No rooms found</p></div>';
//       return;
//     }

//     container.innerHTML = filtered.map((room, i) => `
//       <div class="room-card animate-fade-in-up stagger-${(i % 6) + 1}">
//         <div class="room-card-image">
//           <i class="fas fa-bed"></i>
//           ${HotelApp.getStatusBadge(room.status)}
//         </div>
//         <div class="room-card-body">
//           <h3>Room ${room.number}</h3>
//           <p class="room-type">${room.type} · Floor ${room.floor}</p>
//           <div class="room-card-footer">
//             <div class="room-price">${HotelApp.formatCurrency(room.price)}<small>/night</small></div>
//             <a href="room-details.html?id=${room.id}" class="btn btn-sm btn-outline">View</a>
//           </div>
//         </div>
//       </div>
//     `).join('');
//   },

//   initFilters() {
//     const searchInput = document.getElementById('roomSearch');
//     const typeFilter = document.getElementById('roomTypeFilter');
//     const statusFilter = document.getElementById('roomStatusFilter');

//     const applyFilters = () => {
//       this.renderRooms({
//         search: searchInput?.value || '',
//         type: typeFilter?.value || 'all',
//         status: statusFilter?.value || 'all'
//       });
//     };

//     searchInput?.addEventListener('input', applyFilters);
//     typeFilter?.addEventListener('change', applyFilters);
//     statusFilter?.addEventListener('change', applyFilters);
//   },

//   initAddRoomForm() {
//     const form = document.getElementById('addRoomForm');
//     if (!form) return;

//     form.addEventListener('submit', (e) => {
//       e.preventDefault();
//       if (!HotelApp.validateForm(form)) {
//         HotelApp.showToast('Please fill in all required fields', 'error');
//         return;
//       }

//       const newRoom = {
//         id: Date.now(),
//         number: document.getElementById('roomNumber').value.trim(),
//         type: document.getElementById('roomType').value,
//         price: parseFloat(document.getElementById('roomPrice').value),
//         status: document.getElementById('roomStatus').value,
//         floor: parseInt(document.getElementById('roomFloor')?.value || '1', 10)
//       };

//       this.rooms.push(newRoom);
//       HotelApp.setData('hotelRooms', this.rooms);
//       HotelApp.showToast('Room added successfully!', 'success');

//       setTimeout(() => { window.location.href = 'rooms.html'; }, 1000);
//     });
//   },

//   initRoomDetails() {
//     const container = document.getElementById('roomDetailsContent');
//     if (!container) return;

//     const params = new URLSearchParams(window.location.search);
//     const id = parseInt(params.get('id'), 10);
//     const room = this.rooms.find(r => r.id === id);

//     if (!room) {
//       container.innerHTML = '<div class="empty-state"><i class="fas fa-exclamation-triangle"></i><p>Room not found</p><a href="rooms.html" class="btn btn-primary" style="margin-top:1rem">Back to Rooms</a></div>';
//       return;
//     }

//     container.innerHTML = `
//       <div class="glass-card animate-fade-in-up">
//         <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;margin-bottom:2rem">
//           <div>
//             <h2>Room ${room.number}</h2>
//             <p style="color:var(--text-secondary)">${room.type} Suite · Floor ${room.floor}</p>
//           </div>
//           ${HotelApp.getStatusBadge(room.status)}
//         </div>
//         <div class="stats-grid" style="margin-bottom:2rem">
//           <div class="stat-card"><div class="stat-icon cyan"><i class="fas fa-dollar-sign"></i></div>
//             <div class="stat-info"><h3>${HotelApp.formatCurrency(room.price)}</h3><p>Per Night</p></div></div>
//           <div class="stat-card"><div class="stat-icon navy"><i class="fas fa-building"></i></div>
//             <div class="stat-info"><h3>Floor ${room.floor}</h3><p>Location</p></div></div>
//           <div class="stat-card"><div class="stat-icon green"><i class="fas fa-bed"></i></div>
//             <div class="stat-info"><h3>${room.type}</h3><p>Room Type</p></div></div>
//         </div>
//         <div class="form-grid dashboard-form">
//           <div class="form-group"><label>Room Number</label><input class="form-control" value="${room.number}" readonly></div>
//           <div class="form-group"><label>Room Type</label><input class="form-control" value="${room.type}" readonly></div>
//           <div class="form-group"><label>Price Per Night</label><input class="form-control" value="${HotelApp.formatCurrency(room.price)}" readonly></div>
//           <div class="form-group"><label>Status</label><input class="form-control" value="${room.status}" readonly></div>
//         </div>
//         <div style="margin-top:1.5rem;display:flex;gap:0.75rem">
//           <a href="rooms.html" class="btn btn-secondary"><i class="fas fa-arrow-left"></i> Back</a>
//           <a href="create-reservation.html?room=${room.number}" class="btn btn-primary"><i class="fas fa-calendar-plus"></i> Book Room</a>
//         </div>
//       </div>`;
//   }
// };

// document.addEventListener('DOMContentLoaded', () => {
//   if (document.getElementById('roomsGrid') || document.getElementById('addRoomForm') || document.getElementById('roomDetailsContent')) {
//     RoomManager.init();
//   }
// });
