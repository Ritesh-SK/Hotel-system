// /* Billing Management */

// const BillingManager = {
//   init() {
//     this.bills = HotelApp.getData('hotelBills') || [];
//     this.renderBills();
//     this.initInvoice();
//     this.initPayment();
//   },

//   renderBills(filter = {}) {
//     const container = document.getElementById('billingTable');
//     if (!container) return;

//     let filtered = [...this.bills];

//     if (filter.status && filter.status !== 'all') {
//       filtered = filtered.filter(b => b.status === filter.status);
//     }
//     if (filter.search) {
//       const q = filter.search.toLowerCase();
//       filtered = filtered.filter(b =>
//         b.guest.toLowerCase().includes(q) || b.id.toLowerCase().includes(q)
//       );
//     }

//     container.innerHTML = `
//       <table class="data-table">
//         <thead>
//           <tr><th>Bill ID</th><th>Guest</th><th>Room</th><th>Amount</th><th>Date</th><th>Status</th><th>Actions</th></tr>
//         </thead>
//         <tbody>
//           ${filtered.length ? filtered.map(b => `
//             <tr>
//               <td><strong>${b.id}</strong></td>
//               <td>${b.guest}</td>
//               <td>${b.roomNumber || 'N/A'}</td>
//               <td>${HotelApp.formatCurrency(b.amount)}</td>
//               <td>${HotelApp.formatDate(b.date)}</td>
//               <td>${HotelApp.getStatusBadge(b.status)}</td>
//               <td class="table-actions">
//                 <a href="invoice.html?id=${b.id}" class="btn btn-sm btn-outline"><i class="fas fa-file-invoice"></i></a>
//                 ${b.status !== 'paid' ? `<a href="payment.html?id=${b.id}" class="btn btn-sm btn-success"><i class="fas fa-credit-card"></i></a>` : ''}
//               </td>
//             </tr>
//           `).join('') : '<tr><td colspan="7" style="text-align:center;padding:2rem">No bills found</td></tr>'}
//         </tbody>
//       </table>`;

//     const searchInput = document.getElementById('billingSearch');
//     const statusFilter = document.getElementById('billingStatusFilter');

//     if (searchInput && !searchInput.dataset.bound) {
//       searchInput.dataset.bound = 'true';
//       searchInput.addEventListener('input', () => this.renderBills({
//         search: searchInput.value,
//         status: statusFilter?.value
//       }));
//     }
//     if (statusFilter && !statusFilter.dataset.bound) {
//       statusFilter.dataset.bound = 'true';
//       statusFilter.addEventListener('change', () => this.renderBills({
//         search: searchInput?.value,
//         status: statusFilter.value
//       }));
//     }
//   },

//   initInvoice() {
//     const container = document.getElementById('invoiceContent');
//     if (!container) return;

//     const params = new URLSearchParams(window.location.search);
//     const id = params.get('id');
//     const bill = this.bills.find(b => b.id === id) || this.bills[0];

//     if (!bill) {
//       container.innerHTML = '<div class="empty-state"><p>No invoice found</p></div>';
//       return;
//     }

//     const tax = bill.amount * 0.1;
//     const total = bill.amount + tax;

//     container.innerHTML = `
//       <div class="invoice-container animate-fade-in-up">
//         <div class="invoice-header">
//           <div class="invoice-logo">
//             <h2><i class="fas fa-hotel" style="color:var(--accent)"></i> Grand Luxe Hotel</h2>
//             <p>123 Luxury Avenue, New York, NY 10001</p>
//             <p>Phone: (555) 123-4567 | info@grandluxehotel.com</p>
//           </div>
//           <div class="invoice-meta">
//             <h3>INVOICE</h3>
//             <p><strong>${bill.id}</strong></p>
//             <p>Date: ${HotelApp.formatDate(bill.date)}</p>
//             ${HotelApp.getStatusBadge(bill.status)}
//           </div>
//         </div>
//         <div class="invoice-details">
//           <div>
//             <h4 style="margin-bottom:0.5rem;color:var(--text-secondary)">Bill To:</h4>
//             <p><strong>${bill.guest}</strong></p>
//             <p>Room ${bill.roomNumber || 'N/A'}</p>
//           </div>
//           <div>
//             <h4 style="margin-bottom:0.5rem;color:var(--text-secondary)">Payment Details:</h4>
//             <p>Due Date: ${HotelApp.formatDate(bill.date)}</p>
//             <p>Payment Terms: Due on receipt</p>
//           </div>
//         </div>
//         <div class="table-wrapper">
//           <table class="data-table">
//             <thead><tr><th>Description</th><th>Room</th><th>Amount</th></tr></thead>
//             <tbody>
//               <tr>
//                 <td>Room Accommodation</td>
//                 <td>${bill.roomNumber || 'N/A'}</td>
//                 <td>${HotelApp.formatCurrency(bill.amount)}</td>
//               </tr>
//               <tr>
//                 <td>Service Tax (10%)</td>
//                 <td>-</td>
//                 <td>${HotelApp.formatCurrency(tax)}</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//         <div class="invoice-total">
//           <p style="color:var(--text-secondary);margin-bottom:0.5rem">Total Amount Due</p>
//           <div class="total-amount">${HotelApp.formatCurrency(total)}</div>
//         </div>
//         <div style="margin-top:2rem;display:flex;gap:0.75rem;justify-content:flex-end">
//           <button onclick="window.print()" class="btn btn-secondary"><i class="fas fa-print"></i> Print</button>
//           ${bill.status !== 'paid' ? `<a href="payment.html?id=${bill.id}" class="btn btn-primary"><i class="fas fa-credit-card"></i> Pay Now</a>` : ''}
//         </div>
//       </div>`;
//   },

//   initPayment() {
//     const container = document.getElementById('paymentContent');
//     if (!container) return;

//     const params = new URLSearchParams(window.location.search);
//     const id = params.get('id');
//     const bill = this.bills.find(b => b.id === id) || this.bills.find(b => b.status !== 'paid');

//     if (!bill) {
//       container.innerHTML = '<div class="empty-state"><p>No pending payments</p></div>';
//       return;
//     }

//     const tax = bill.amount * 0.1;
//     const total = bill.amount + tax;

//     container.innerHTML = `
//       <div class="payment-card glass-card animate-fade-in-up">
//         <h2 style="margin-bottom:0.5rem">Payment</h2>
//         <p style="color:var(--text-secondary);margin-bottom:1.5rem">Bill ${bill.id} - ${bill.guest}</p>

//         <div class="stat-card" style="margin-bottom:1.5rem">
//           <div class="stat-icon cyan"><i class="fas fa-dollar-sign"></i></div>
//           <div class="stat-info">
//             <h3>${HotelApp.formatCurrency(total)}</h3>
//             <p>Total Amount Due</p>
//           </div>
//         </div>

//         <form id="paymentForm" class="dashboard-form">
//           <div class="form-group">
//             <label>Payment Method</label>
//             <div class="payment-methods">
//               <div class="payment-method active" data-method="card"><i class="fas fa-credit-card"></i><span>Card</span></div>
//               <div class="payment-method" data-method="cash"><i class="fas fa-money-bill"></i><span>Cash</span></div>
//               <div class="payment-method" data-method="bank"><i class="fas fa-university"></i><span>Bank</span></div>
//             </div>
//           </div>
//           <div id="cardFields">
//             <div class="form-group"><label>Card Number</label><input class="form-control" placeholder="1234 5678 9012 3456" required></div>
//             <div class="form-grid">
//               <div class="form-group"><label>Expiry Date</label><input class="form-control" placeholder="MM/YY" required></div>
//               <div class="form-group"><label>CVV</label><input class="form-control" placeholder="123" required></div>
//             </div>
//             <div class="form-group"><label>Cardholder Name</label><input class="form-control" placeholder="John Smith" required></div>
//           </div>
//           <button type="submit" class="btn btn-primary" style="width:100%;margin-top:1rem">
//             <i class="fas fa-lock"></i> Pay ${HotelApp.formatCurrency(total)}
//           </button>
//         </form>
//       </div>`;

//     document.querySelectorAll('.payment-method').forEach(method => {
//       method.addEventListener('click', () => {
//         document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('active'));
//         method.classList.add('active');
//         const cardFields = document.getElementById('cardFields');
//         if (cardFields) cardFields.style.display = method.dataset.method === 'card' ? 'block' : 'none';
//       });
//     });

//     document.getElementById('paymentForm')?.addEventListener('submit', (e) => {
//       e.preventDefault();
//       const btn = e.target.querySelector('.btn-primary');
//       btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
//       btn.disabled = true;

//       setTimeout(() => {
//         bill.status = 'paid';
//         HotelApp.setData('hotelBills', this.bills);
//         HotelApp.showToast('Payment successful!', 'success');
//         setTimeout(() => { window.location.href = 'invoice.html?id=' + bill.id; }, 1000);
//       }, 2000);
//     });
//   }
// };

// document.addEventListener('DOMContentLoaded', () => {
//   if (document.getElementById('billingTable') || document.getElementById('invoiceContent') || document.getElementById('paymentContent')) {
//     BillingManager.init();
//   }
// });
