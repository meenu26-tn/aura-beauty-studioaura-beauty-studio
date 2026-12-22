// ==================== DEFAULT DATA ====================
const DEFAULT_SERVICES = [
  { id: 's1', title: 'Royal Bridal HD Makeup', category: 'Bridal', price: 18000, duration: '3.5 hrs', desc: 'Flawless HD bridal finish with custom hairstyling, lashes, and saree/dupatta draping.' },
  { id: 's2', title: 'Airbrush Bridal Glow', category: 'Bridal', price: 24000, duration: '4 hrs', desc: 'Sweat-proof, weightless airbrush makeup designed for all-day photography.' },
  { id: 's3', title: 'Glam Party Makeup', category: 'Party', price: 4500, duration: '1.5 hrs', desc: 'Soft glam or bold evening look tailored to your outfit and lighting.' },
  { id: 's4', title: 'Hydra-Luxe Facial', category: 'Skincare', price: 2800, duration: '75 min', desc: 'Deep cleansing, exfoliation, and intense hydration for radiant skin.' },
  { id: 's5', title: 'Bridal Pre-Glow Ritual', category: 'Skincare', price: 5500, duration: '2 hrs', desc: 'Brightening peel, lymphatic massage, and gold-infused radiance mask.' },
  { id: 's6', title: 'Signature Hair Styling', category: 'Hair', price: 2200, duration: '60 min', desc: 'Textured buns, Hollywood waves, or floral bridal braids.' }
];

const DEFAULT_PORTFOLIO = [
  { title: 'Crimson Heritage Bride', tag: 'Bridal HD', bg: 'linear-gradient(145deg, #6b242c, #c26f68)' },
  { title: 'Champagne Reception Glam', tag: 'Airbrush', bg: 'linear-gradient(145deg, #3c3029, #c8a26a)' },
  { title: 'Dewy Minimalist Bride', tag: 'Natural Glow', bg: 'linear-gradient(145deg, #8a5a52, #dfbeb3)' },
  { title: 'Sangeet Cocktail Shimmer', tag: 'Party Makeup', bg: 'linear-gradient(145deg, #241e2e, #8f5c78)' }
];

const DEFAULT_USERS = [
  { id: 'u-admin', name: 'Aura Admin', email: 'admin@aurabeauty.com', phone: '+91 98765 43210', password: 'admin', role: 'super_admin' },
  { id: 'u-1', name: 'Priya Sharma', email: 'priya@example.com', phone: '+91 98111 22334', password: 'user', role: 'user' }
];

const DEFAULT_BOOKINGS = [
  { id: 'b1', userId: 'u-1', clientName: 'Priya Sharma', phone: '+91 98111 22334', serviceId: 's1', serviceTitle: 'Royal Bridal HD Makeup', price: 18000, date: '2026-12-28', time: '10:00 AM', status: 'confirmed', notes: 'Red lehenga, natural eye look.' },
  { id: 'b2', userId: 'u-1', clientName: 'Priya Sharma', phone: '+91 98111 22334', serviceId: 's4', serviceTitle: 'Hydra-Luxe Facial', price: 2800, date: '2026-12-24', time: '02:30 PM', status: 'pending', notes: 'Pre-wedding skin prep.' }
];

// ==================== STATE (localStorage) ====================
const load = (k, fallback) => {
  try {
    const val = localStorage.getItem('aura_' + k);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
};
const save = (k, val) => localStorage.setItem('aura_' + k, JSON.stringify(val));

let state = {
  services: load('services', DEFAULT_SERVICES),
  users: load('users', DEFAULT_USERS),
  bookings: load('bookings', DEFAULT_BOOKINGS),
  currentUser: load('currentUser', null),
  activeCategory: 'All'
};

const formatPrice = (n) => '₹' + Number(n).toLocaleString('en-IN');

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2800);
}

// ==================== VIEW SWITCHING ====================
function switchView(viewName) {
  if (viewName === 'user' && !state.currentUser) {
    openAuthModal('login');
    return;
  }
  if (viewName === 'admin' && (!state.currentUser || state.currentUser.role !== 'super_admin')) {
    showToast('Super Admin login required.');
    openAuthModal('login');
    return;
  }

  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + viewName).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (viewName === 'user') renderUserDashboard();
  if (viewName === 'admin') renderAdminDashboard();
  renderNavbar();
}

function renderNavbar() {
  const nav = document.getElementById('navActions');
  if (!state.currentUser) {
    nav.innerHTML = `
      <button class="btn btn-ghost" onclick="openAuthModal('login')">Login</button>
      <button class="btn btn-primary" onclick="openBookingModal()">Book Now</button>
    `;
  } else if (state.currentUser.role === 'super_admin') {
    nav.innerHTML = `
      <button class="btn btn-outline btn-sm" onclick="switchView('admin')">Super Panel</button>
      <button class="btn btn-ghost btn-sm" onclick="logout()">Logout</button>
    `;
  } else {
    nav.innerHTML = `
      <button class="btn btn-outline btn-sm" onclick="switchView('user')">User Panel</button>
      <button class="btn btn-primary btn-sm" onclick="openBookingModal()">Book Now</button>
    `;
  }
}

// ==================== PUBLIC RENDERING ====================
function renderServices() {
  const grid = document.getElementById('servicesGrid');
  const filtered = state.activeCategory === 'All'
    ? state.services
    : state.services.filter(s => s.category === state.activeCategory);

  grid.innerHTML = filtered.map(s => `
    <div class="service-card">
      <div>
        <div class="service-top">
          <span class="tag">${s.category}</span>
          <span class="duration">${s.duration}</span>
        </div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>
      <div class="service-footer">
        <span class="price">${formatPrice(s.price)}</span>
        <button class="btn btn-outline btn-sm" onclick="openBookingModal('${s.id}')">Book</button>
      </div>
    </div>
  `).join('');

  populateServiceSelects();
}

function renderPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  grid.innerHTML = DEFAULT_PORTFOLIO.map(p => `
    <div class="portfolio-card" style="background: ${p.bg}">
      <span>${p.tag}</span>
      <h3>${p.title}</h3>
    </div>
  `).join('');
}

function populateServiceSelects() {
  const opts = state.services.map(s => `<option value="${s.id}">${s.title} — ${formatPrice(s.price)}</option>`).join('');
  document.getElementById('qbService').innerHTML = opts;
  document.getElementById('userBookService').innerHTML = opts;
}

// ==================== MODALS & AUTH ====================
function openAuthModal(tab = 'login') {
  document.getElementById('authModal').classList.add('open');
  document.querySelectorAll('.auth-tab').forEach(b => b.classList.toggle('active', b.dataset.authTab === tab));
  document.getElementById('loginForm').classList.toggle('active', tab === 'login');
  document.getElementById('signupForm').classList.toggle('active', tab === 'signup');
}

function openBookingModal(serviceId) {
  document.getElementById('bookingModal').classList.add('open');
  if (serviceId) document.getElementById('qbService').value = serviceId;
  if (state.currentUser) {
    document.getElementById('qbName').value = state.currentUser.name;
    document.getElementById('qbPhone').value = state.currentUser.phone || '';
  }
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function demoLogin(role) {
  const target = state.users.find(u => u.role === role);
  if (!target) return;
  state.currentUser = target;
  save('currentUser', target);
  closeModal('authModal');
  showToast(`Signed in as ${target.name} (${role === 'super_admin' ? 'Super Admin' : 'User'})`);
  switchView(role === 'super_admin' ? 'admin' : 'user');
}

function logout() {
  state.currentUser = null;
  save('currentUser', null);
  showToast('Logged out.');
  switchView('public');
}

// ==================== USER PANEL ====================
function switchUserTab(tabName) {
  document.querySelectorAll('[data-user-tab]').forEach(b => b.classList.toggle('active', b.dataset.userTab === tabName));
  document.querySelectorAll('#view-user .dash-tab').forEach(t => t.classList.toggle('active', t.id === 'user-tab-' + tabName));
}

function renderUserDashboard() {
  const u = state.currentUser;
  if (!u) return;
  document.getElementById('userSidebarName').textContent = u.name;
  document.getElementById('userSidebarEmail').textContent = u.email;
  document.getElementById('profName').value = u.name;
  document.getElementById('profEmail').value = u.email;
  document.getElementById('profPhone').value = u.phone || '';
  document.getElementById('userBookPhone').value = u.phone || '';

  const myBookings = state.bookings.filter(b => b.userId === u.id);
  const confirmed = myBookings.filter(b => b.status === 'confirmed').length;
  const pending = myBookings.filter(b => b.status === 'pending').length;

  document.getElementById('userStatsRow').innerHTML = `
    <div class="stat-card"><small>Total Bookings</small><strong>${myBookings.length}</strong></div>
    <div class="stat-card"><small>Confirmed</small><strong>${confirmed}</strong></div>
    <div class="stat-card"><small>Pending Approval</small><strong>${pending}</strong></div>
  `;

  document.getElementById('userBookingsTable').innerHTML = myBookings.length
    ? myBookings.map(b => `
      <tr>
        <td><strong>${b.serviceTitle}</strong></td>
        <td>${b.date} • ${b.time}</td>
        <td>${formatPrice(b.price)}</td>
        <td><span class="status-pill status-${b.status}">${b.status}</span></td>
        <td>
          ${b.status === 'pending' || b.status === 'confirmed'
            ? `<button class="btn btn-sm btn-danger" onclick="updateBookingStatus('${b.id}', 'cancelled')">Cancel</button>`
            : '<span class="muted">—</span>'}
        </td>
      </tr>
    `).join('')
    : `<tr><td colspan="5" style="text-align:center;color:#6e635b;">No bookings yet. Book your first appointment!</td></tr>`;
}

// ==================== SUPER ADMIN PANEL ====================
function switchAdminTab(tabName) {
  document.querySelectorAll('[data-admin-tab]').forEach(b => b.classList.toggle('active', b.dataset.adminTab === tabName));
  document.querySelectorAll('#view-admin .dash-tab').forEach(t => t.classList.toggle('active', t.id === 'admin-tab-' + tabName));
}

function renderAdminDashboard() {
  document.getElementById('adminSidebarEmail').textContent = state.currentUser?.email || '';
  const totalRev = state.bookings
    .filter(b => b.status === 'confirmed' || b.status === 'completed')
    .reduce((sum, b) => sum + Number(b.price), 0);
  const pendingCount = state.bookings.filter(b => b.status === 'pending').length;

  document.getElementById('adminStatsRow').innerHTML = `
    <div class="stat-card"><small>Total Bookings</small><strong>${state.bookings.length}</strong></div>
    <div class="stat-card"><small>Pending Requests</small><strong>${pendingCount}</strong></div>
    <div class="stat-card"><small>Projected Revenue</small><strong>${formatPrice(totalRev)}</strong></div>
    <div class="stat-card"><small>Registered Users</small><strong>${state.users.length}</strong></div>
  `;

  document.getElementById('adminRecentTable').innerHTML = state.bookings.slice(0, 5).map(b => `
    <tr>
      <td><strong>${b.clientName}</strong></td>
      <td>${b.serviceTitle}</td>
      <td>${b.date} • ${b.time}</td>
      <td>${formatPrice(b.price)}</td>
      <td><span class="status-pill status-${b.status}">${b.status}</span></td>
    </tr>
  `).join('');

  document.getElementById('adminBookingsTable').innerHTML = state.bookings.map(b => `
    <tr>
      <td><strong>${b.clientName}</strong></td>
      <td>${b.phone}</td>
      <td>${b.serviceTitle}</td>
      <td>${b.date} • ${b.time}</td>
      <td><span class="status-pill status-${b.status}">${b.status}</span></td>
      <td class="actions-cell">
        ${b.status === 'pending' ? `<button class="btn btn-sm btn-success" onclick="updateBookingStatus('${b.id}', 'confirmed')">Approve</button>` : ''}
        ${b.status === 'confirmed' ? `<button class="btn btn-sm btn-outline" onclick="updateBookingStatus('${b.id}', 'completed')">Complete</button>` : ''}
        ${b.status !== 'cancelled' && b.status !== 'completed' ? `<button class="btn btn-sm btn-danger" onclick="updateBookingStatus('${b.id}', 'cancelled')">Cancel</button>` : ''}
      </td>
    </tr>
  `).join('');

  document.getElementById('adminServicesTable').innerHTML = state.services.map(s => `
    <tr>
      <td><strong>${s.title}</strong></td>
      <td><span class="tag">${s.category}</span></td>
      <td>${s.duration}</td>
      <td>${formatPrice(s.price)}</td>
      <td><button class="btn btn-sm btn-danger" onclick="deleteService('${s.id}')">Delete</button></td>
    </tr>
  `).join('');

  document.getElementById('adminUsersTable').innerHTML = state.users.map(u => `
    <tr>
      <td><strong>${u.name}</strong></td>
      <td>${u.email}</td>
      <td>${u.phone || '—'}</td>
      <td><span class="role-badge ${u.role === 'super_admin' ? 'admin-badge' : 'user-badge'}">${u.role}</span></td>
    </tr>
  `).join('');
}

function updateBookingStatus(id, status) {
  const idx = state.bookings.findIndex(b => b.id === id);
  if (idx === -1) return;
  state.bookings[idx].status = status;
  save('bookings', state.bookings);
  showToast(`Booking marked as ${status}.`);
  if (document.getElementById('view-admin').classList.contains('active')) renderAdminDashboard();
  if (document.getElementById('view-user').classList.contains('active')) renderUserDashboard();
}

function deleteService(id) {
  state.services = state.services.filter(s => s.id !== id);
  save('services', state.services);
  renderServices();
  renderAdminDashboard();
  showToast('Service removed.');
}

// ==================== EVENT LISTENERS ====================
document.addEventListener('DOMContentLoaded', () => {
  renderNavbar();
  renderServices();
  renderPortfolio();

  // Brand click
  document.querySelector('[data-view="public"]').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('public');
  });

  // Nav scroll links
  document.querySelectorAll('[data-scroll]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('public');
      document.getElementById(link.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('navLinks').classList.remove('open');
    });
  });

  // Mobile toggle
  document.getElementById('mobileToggle').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });

  // Service filters
  document.getElementById('serviceFilters').addEventListener('click', (e) => {
    if (!e.target.classList.contains('filter-btn')) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    state.activeCategory = e.target.dataset.category;
    renderServices();
  });

  // Auth tabs
  document.querySelectorAll('.auth-tab').forEach(btn => {
    btn.addEventListener('click', () => openAuthModal(btn.dataset.authTab));
  });

  // User & Admin sidebar tabs
  document.querySelectorAll('[data-user-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchUserTab(btn.dataset.userTab));
  });
  document.querySelectorAll('[data-admin-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchAdminTab(btn.dataset.adminTab));
  });

  // Close modal on backdrop click
  document.querySelectorAll('.modal-backdrop').forEach(bd => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) bd.classList.remove('open');
    });
  });

  // Login form
  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const pass = document.getElementById('loginPassword').value;
    const found = state.users.find(u => u.email.toLowerCase() === email && u.password === pass);
    if (!found) {
      showToast('Invalid email or password. Try the Demo buttons below!');
      return;
    }
    state.currentUser = found;
    save('currentUser', found);
    closeModal('authModal');
    showToast(`Welcome back, ${found.name}!`);
    switchView(found.role === 'super_admin' ? 'admin' : 'user');
  });

  // Signup form
  document.getElementById('signupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('signupEmail').value.trim().toLowerCase();
    if (state.users.some(u => u.email.toLowerCase() === email)) {
      showToast('An account with this email already exists.');
      return;
    }
    const newUser = {
      id: 'u-' + Date.now(),
      name: document.getElementById('signupName').value.trim(),
      email,
      phone: document.getElementById('signupPhone').value.trim(),
      password: document.getElementById('signupPassword').value,
      role: 'user'
    };
    state.users.push(newUser);
    state.currentUser = newUser;
    save('users', state.users);
    save('currentUser', newUser);
    closeModal('authModal');
    showToast('Account created! Welcome to your User Panel.');
    switchView('user');
  });

  // Quick booking modal form
  document.getElementById('quickBookForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const srv = state.services.find(s => s.id === document.getElementById('qbService').value);
    const booking = {
      id: 'b-' + Date.now(),
      userId: state.currentUser ? state.currentUser.id : 'guest',
      clientName: document.getElementById('qbName').value.trim(),
      phone: document.getElementById('qbPhone').value.trim(),
      serviceId: srv.id,
      serviceTitle: srv.title,
      price: srv.price,
      date: document.getElementById('qbDate').value,
      time: document.getElementById('qbTime').value,
      status: 'pending',
      notes: ''
    };
    state.bookings.unshift(booking);
    save('bookings', state.bookings);
    closeModal('bookingModal');
    e.target.reset();
    showToast('Booking request sent! Track it in your User Panel.');
    if (state.currentUser?.role === 'user') switchView('user');
    if (state.currentUser?.role === 'super_admin') renderAdminDashboard();
  });

  // User dashboard booking form
  document.getElementById('userBookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const srv = state.services.find(s => s.id === document.getElementById('userBookService').value);
    const booking = {
      id: 'b-' + Date.now(),
      userId: state.currentUser.id,
      clientName: state.currentUser.name,
      phone: document.getElementById('userBookPhone').value.trim(),
      serviceId: srv.id,
      serviceTitle: srv.title,
      price: srv.price,
      date: document.getElementById('userBookDate').value,
      time: document.getElementById('userBookTime').value,
      status: 'pending',
      notes: document.getElementById('userBookNotes').value.trim()
    };
    state.bookings.unshift(booking);
    save('bookings', state.bookings);
    e.target.reset();
    showToast('Appointment requested successfully!');
    switchUserTab('bookings');
    renderUserDashboard();
  });

  // User profile form
  document.getElementById('userProfileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('profName').value.trim();
    const phone = document.getElementById('profPhone').value.trim();
    state.currentUser.name = name;
    state.currentUser.phone = phone;
    const idx = state.users.findIndex(u => u.id === state.currentUser.id);
    if (idx !== -1) state.users[idx] = { ...state.users[idx], name, phone };
    save('currentUser', state.currentUser);
    save('users', state.users);
    renderUserDashboard();
    showToast('Profile updated.');
  });

  // Admin add service form
  document.getElementById('adminAddServiceForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const newSrv = {
      id: 's-' + Date.now(),
      title: document.getElementById('srvTitle').value.trim(),
      category: document.getElementById('srvCategory').value,
      price: Number(document.getElementById('srvPrice').value),
      duration: document.getElementById('srvDuration').value.trim(),
      desc: document.getElementById('srvDesc').value.trim()
    };
    state.services.unshift(newSrv);
    save('services', state.services);
    e.target.reset();
    renderServices();
    renderAdminDashboard();
    showToast('New service added to website!');
  });

  // Contact form
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Thank you! We will contact you shortly.');
  });
});
