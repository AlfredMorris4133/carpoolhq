// ===== Application State & Configuration =====
const APP_CONFIG = {
    name: 'CarpoolHQ',
    groupName: 'Springfield Parent Carpool'
};

// ===== Initial Mock Data =====
const INITIAL_DATA = {
    currentUser: null,

    members: [
        { id: 1, name: 'Reggie Lenny', email: 'reggie.l@email.com', role: 'admin', status: 'active', phone: '555-0101' },
        { id: 2, name: 'Michael Chen', email: 'michael.c@email.com', role: 'parent', status: 'active', phone: '555-0102' },
        { id: 3, name: 'Emily Rodriguez', email: 'emily.r@email.com', role: 'parent', status: 'active', phone: '555-0103' },
        { id: 4, name: 'David Thompson', email: 'david.t@email.com', role: 'parent', status: 'active', phone: '555-0104' },
        { id: 5, name: 'Jessica Martinez', email: 'jessica.m@email.com', role: 'parent', status: 'active', phone: '555-0105' },
        { id: 6, name: 'Robert Lee', email: 'robert.l@email.com', role: 'parent', status: 'active', phone: '555-0106' }
    ],

    carpools: [
        {
            id: 1,
            name: 'Springfield Elementary AM',
            purpose: 'School',
            days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            timeWindow: '7:20–7:40 AM',
            pickupModel: 'Flexible pickup',
            pickupNotes: 'Parents can drop off between 7:20-7:40 AM at the main entrance',
            members: [1, 2, 3, 4, 5],
            totalSeats: 20,
            schedule: {
                'Monday-AM': { driver: 1, seats: 4, remaining: 0 },
                'Tuesday-AM': { driver: 2, seats: 5, remaining: 1 },
                'Wednesday-AM': { driver: 3, seats: 4, remaining: 0 },
                'Thursday-AM': { driver: 4, seats: 6, remaining: 2 },
                'Friday-AM': { driver: 5, seats: 3, remaining: 0 }
            }
        },
        {
            id: 2,
            name: 'Soccer Practice Tue/Thu',
            purpose: 'Activity',
            days: ['Tuesday', 'Thursday'],
            timeWindow: '4:00–4:15 PM',
            pickupModel: 'Flexible pickup',
            pickupNotes: 'Pick up at Springfield soccer fields',
            members: [2, 3, 5, 6],
            totalSeats: 12,
            schedule: {
                'Tuesday-PM': { driver: 2, seats: 5, remaining: 2 },
                'Thursday-PM': { driver: 3, seats: 4, remaining: 1 }
            }
        },
        {
            id: 3,
            name: 'Choir Rehearsal Wed',
            purpose: 'Activity',
            days: ['Wednesday'],
            timeWindow: '3:30–3:45 PM',
            pickupModel: 'Flexible pickup',
            pickupNotes: 'Pick up at school music room',
            members: [1, 4, 6],
            totalSeats: 8,
            schedule: {
                'Wednesday-PM': { driver: 4, seats: 4, remaining: 0 }
            }
        }
    ],

    safetyProfiles: {
        1: {
            licensePlate: 'ABC-1234',
            vehicle: 'Honda Odyssey',
            insurance: true,
            emergencyContact: '555-9999',
            authorization: true,
            carSeatNotes: '2 booster seats available',
            allergyNotes: 'None',
            complete: true
        },
        2: {
            licensePlate: 'XYZ-5678',
            vehicle: 'Toyota Highlander',
            insurance: true,
            emergencyContact: '555-8888',
            authorization: true,
            carSeatNotes: '1 booster seat',
            allergyNotes: 'None',
            complete: true
        },
        3: {
            licensePlate: 'DEF-9012',
            vehicle: 'Subaru Outback',
            insurance: false,
            emergencyContact: '',
            authorization: false,
            carSeatNotes: '',
            allergyNotes: '',
            complete: false
        },
        4: {
            licensePlate: 'GHI-3456',
            vehicle: 'Chrysler Pacifica',
            insurance: true,
            emergencyContact: '555-7777',
            authorization: true,
            carSeatNotes: '3 booster seats available',
            allergyNotes: 'Child has nut allergy',
            complete: true
        },
        5: {
            licensePlate: 'JKL-7890',
            vehicle: 'Ford Explorer',
            insurance: true,
            emergencyContact: '555-6666',
            authorization: true,
            carSeatNotes: '2 car seats',
            allergyNotes: 'None',
            complete: true
        },
        6: {
            licensePlate: '',
            vehicle: '',
            insurance: false,
            emergencyContact: '',
            authorization: false,
            carSeatNotes: '',
            allergyNotes: '',
            complete: false
        }
    },

    requests: [
        {
            id: 1,
            type: 'need',
            author: 2,
            child: 'Sam',
            day: 'Tuesday',
            time: 'AM',
            seats: 1,
            carpool: 1,
            note: 'My car is in the shop',
            timestamp: new Date('2026-01-28T10:30:00'),
            status: 'open'
        },
        {
            id: 2,
            type: 'offer',
            author: 5,
            day: 'Thursday',
            time: 'PM',
            seats: 3,
            carpool: 2,
            note: 'Happy to help with extra seats for soccer',
            timestamp: new Date('2026-01-29T14:20:00'),
            status: 'open'
        },
        {
            id: 3,
            type: 'need',
            author: 6,
            child: 'Emma',
            day: 'Wednesday',
            time: 'PM',
            seats: 1,
            carpool: 3,
            note: 'Running late from work meeting',
            timestamp: new Date('2026-01-30T08:15:00'),
            status: 'open'
        }
    ],

    messages: {
        groups: [
            {
                id: 'all-parents',
                name: 'All Parents',
                type: 'group',
                messages: [
                    {
                        id: 1,
                        sender: 1,
                        text: 'Welcome everyone to CarpoolHQ! Please make sure to complete your safety profile.',
                        timestamp: new Date('2026-01-28T09:00:00')
                    },
                    {
                        id: 2,
                        sender: 3,
                        text: 'Thanks Sarah! This looks great.',
                        timestamp: new Date('2026-01-28T09:15:00')
                    }
                ]
            },
            {
                id: 'carpool-1',
                name: 'Springfield Elementary AM',
                type: 'carpool',
                carpoolId: 1,
                messages: [
                    {
                        id: 1,
                        sender: 1,
                        text: 'Reminder: Drop-off is between 7:20-7:40 AM',
                        timestamp: new Date('2026-01-29T19:00:00')
                    }
                ]
            }
        ],
        direct: [
            {
                id: 'dm-1-2',
                participants: [1, 2],
                messages: [
                    {
                        id: 1,
                        sender: 2,
                        text: 'Hi Sarah, can we swap Tuesday AM?',
                        timestamp: new Date('2026-01-29T16:30:00')
                    },
                    {
                        id: 2,
                        sender: 1,
                        text: 'Sure! I can take Tuesday if you take Wednesday.',
                        timestamp: new Date('2026-01-29T16:35:00')
                    }
                ]
            }
        ]
    }
};

// ===== State Management =====
class AppState {
    constructor() {
        this.loadState();
    }

    loadState() {
        try {
            const saved = localStorage.getItem('carpoolhq-state');
            if (saved) {
                const parsed = JSON.parse(saved);
                // Restore dates
                if (parsed.requests) {
                    parsed.requests = parsed.requests.map(r => ({
                        ...r,
                        timestamp: new Date(r.timestamp)
                    }));
                }
                if (parsed.messages) {
                    if (parsed.messages.groups) {
                        parsed.messages.groups = parsed.messages.groups.map(g => ({
                            ...g,
                            messages: g.messages.map(m => ({
                                ...m,
                                timestamp: new Date(m.timestamp)
                            }))
                        }));
                    }
                    if (parsed.messages.direct) {
                        parsed.messages.direct = parsed.messages.direct.map(d => ({
                            ...d,
                            messages: d.messages.map(m => ({
                                ...m,
                                timestamp: new Date(m.timestamp)
                            }))
                        }));
                    }
                }
                Object.assign(this, parsed);
            } else {
                Object.assign(this, JSON.parse(JSON.stringify(INITIAL_DATA)));
                // Convert date strings back to Date objects
                this.requests = this.requests.map(r => ({
                    ...r,
                    timestamp: new Date(r.timestamp)
                }));
                this.messages.groups = this.messages.groups.map(g => ({
                    ...g,
                    messages: g.messages.map(m => ({
                        ...m,
                        timestamp: new Date(m.timestamp)
                    }))
                }));
                this.messages.direct = this.messages.direct.map(d => ({
                    ...d,
                    messages: d.messages.map(m => ({
                        ...m,
                        timestamp: new Date(m.timestamp)
                    }))
                }));
                this.saveState();
            }
        } catch (error) {
            console.error('Failed to load state:', error);
            Object.assign(this, JSON.parse(JSON.stringify(INITIAL_DATA)));
        }
    }

    saveState() {
        try {
            localStorage.setItem('carpoolhq-state', JSON.stringify(this));
        } catch (error) {
            console.error('Failed to save state:', error);
        }
    }

    getMember(id) {
        return this.members.find(m => m.id === id);
    }

    getCarpool(id) {
        return this.carpools.find(c => c.id === id);
    }

    isAdmin() {
        return this.currentUser && this.currentUser.role === 'admin';
    }

    reset() {
        localStorage.removeItem('carpoolhq-state');
        this.loadState();
    }
}

const state = new AppState();

// ===== Application Controller =====
const app = {
    currentView: 'dashboard',
    currentMessageGroup: null,
    searchTimeout: null,

    // ===== Security: HTML Sanitization =====
    sanitizeHTML(str) {
        if (!str) return '';
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },

    // ===== Initialization =====
    init() {
        this.setupEventListeners();
        this.checkAuth();
    },

    checkAuth() {
        if (state.currentUser) {
            this.showApp();
            this.renderView('dashboard');
        } else {
            this.showSignIn();
        }
    },

    // ===== Authentication =====
    signIn(role) {
        if (role === 'admin') {
            state.currentUser = { ...state.members[0] };
        } else {
            state.currentUser = { ...state.members[1] };
        }
        state.saveState();
        this.showApp();
        this.renderView('dashboard');
        this.showToast('success', 'Welcome!', `Signed in as ${state.currentUser.name}`);
    },

    signOut() {
        state.currentUser = null;
        state.saveState();
        this.closeUserMenu();
        this.closeSidebar();
        this.showSignIn();
        this.showToast('success', 'Signed out', 'See you next time!');
    },

    showSignIn() {
        document.getElementById('signin-view').style.display = 'flex';
        document.getElementById('app').style.display = 'none';
    },

    showApp() {
        document.getElementById('signin-view').style.display = 'none';
        document.getElementById('app').style.display = 'flex';
        this.updateTopBar();
        this.updateAdminNav();
    },

    // ===== Mobile Sidebar =====
    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
        document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
    },

    closeSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    },

    // ===== User Menu =====
    toggleUserMenu() {
        const userEl = document.querySelector('.topbar-user');
        const menu = document.getElementById('user-menu');
        userEl.classList.toggle('open');
        menu.classList.toggle('active');
    },

    closeUserMenu() {
        const userEl = document.querySelector('.topbar-user');
        const menu = document.getElementById('user-menu');
        if (userEl) userEl.classList.remove('open');
        if (menu) menu.classList.remove('active');
    },

    // ===== Top Bar Updates =====
    updateTopBar() {
        const userName = document.getElementById('user-name');
        const userRole = document.getElementById('user-role');
        if (userName) userName.textContent = this.sanitizeHTML(state.currentUser.name);
        if (userRole) userRole.textContent = state.isAdmin() ? 'Admin' : 'Parent';
        this.updateAlertsBadge();
    },

    updateAdminNav() {
        const adminNav = document.getElementById('admin-nav-item');
        if (adminNav) {
            adminNav.style.display = state.isAdmin() ? 'flex' : 'none';
        }
    },

    updateAlertsBadge() {
        const alerts = this.getAlerts();
        const badge = document.getElementById('alerts-badge');
        const mobileBadge = document.getElementById('mobile-alerts-badge');
        
        if (alerts.length > 0) {
            if (badge) {
                badge.textContent = alerts.length;
                badge.style.display = 'block';
            }
            if (mobileBadge) {
                mobileBadge.textContent = alerts.length;
                mobileBadge.style.display = 'block';
            }
        } else {
            if (badge) badge.style.display = 'none';
            if (mobileBadge) mobileBadge.style.display = 'none';
        }
    },

    getAlerts() {
        const alerts = [];

        // Check for seat shortages
        state.carpools.forEach(carpool => {
            Object.entries(carpool.schedule).forEach(([slot, data]) => {
                if (data.remaining === 0) {
                    alerts.push({
                        type: 'warning',
                        title: 'Seat shortage',
                        message: `${carpool.name} on ${slot.replace('-', ' ')} is at capacity`
                    });
                }
            });
        });

        // Check for incomplete safety profiles
        state.members.forEach(member => {
            const profile = state.safetyProfiles[member.id];
            if (profile && !profile.complete) {
                alerts.push({
                    type: 'warning',
                    title: 'Incomplete safety profile',
                    message: `${member.name} needs to complete their safety information`
                });
            }
        });

        return alerts;
    },

    // ===== Event Listeners =====
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const view = item.dataset.view;
                this.showView(view);
                this.closeSidebar();
            });
        });

        // ESC key to close modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
                this.closeUserMenu();
                this.closeSearchResults();
            }
        });

        // Click outside to close user menu
        document.addEventListener('click', (e) => {
            const userEl = document.querySelector('.topbar-user');
            if (userEl && !userEl.contains(e.target)) {
                this.closeUserMenu();
            }
        });

        // Search functionality
        const searchInput = document.getElementById('topbar-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
            searchInput.addEventListener('focus', (e) => {
                if (e.target.value.trim()) {
                    this.handleSearch(e.target.value);
                }
            });
        }

        // Click outside to close search
        document.addEventListener('click', (e) => {
            const searchContainer = document.querySelector('.topbar-search');
            if (searchContainer && !searchContainer.contains(e.target)) {
                this.closeSearchResults();
            }
        });
    },

    // ===== Search Functionality =====
    handleSearch(query) {
        clearTimeout(this.searchTimeout);
        
        if (!query.trim()) {
            this.closeSearchResults();
            return;
        }

        this.searchTimeout = setTimeout(() => {
            const results = this.performSearch(query.toLowerCase());
            this.displaySearchResults(results);
        }, 200);
    },

    performSearch(query) {
        const results = [];

        // Search members
        state.members.forEach(member => {
            if (member.name.toLowerCase().includes(query) || 
                member.email.toLowerCase().includes(query)) {
                results.push({
                    type: 'Member',
                    title: member.name,
                    subtitle: member.email,
                    action: () => this.showView('admin')
                });
            }
        });

        // Search carpools
        state.carpools.forEach(carpool => {
            if (carpool.name.toLowerCase().includes(query)) {
                results.push({
                    type: 'Carpool',
                    title: carpool.name,
                    subtitle: `${carpool.days.length} days • ${carpool.purpose}`,
                    action: () => this.showCarpoolDetail(carpool.id)
                });
            }
        });

        // Search requests
        state.requests.forEach(request => {
            const author = state.getMember(request.author);
            if (request.note.toLowerCase().includes(query) ||
                (author && author.name.toLowerCase().includes(query))) {
                results.push({
                    type: 'Request',
                    title: `${request.type === 'need' ? 'Need ride' : 'Offering'} - ${request.day}`,
                    subtitle: author ? author.name : '',
                    action: () => this.showView('requests')
                });
            }
        });

        return results.slice(0, 8); // Limit results
    },

    displaySearchResults(results) {
        const container = document.getElementById('search-results');
        if (!container) return;

        if (results.length === 0) {
            container.innerHTML = '<div class="search-no-results">No results found</div>';
        } else {
            container.innerHTML = results.map((result, index) => `
                <div class="search-result-item" onclick="app.executeSearchResult(${index})">
                    <div class="search-result-type">${this.sanitizeHTML(result.type)}</div>
                    <div class="search-result-title">${this.sanitizeHTML(result.title)}</div>
                </div>
            `).join('');
        }

        container.classList.add('active');
        this._searchResults = results;
    },

    executeSearchResult(index) {
        if (this._searchResults && this._searchResults[index]) {
            this._searchResults[index].action();
            this.closeSearchResults();
            document.getElementById('topbar-search').value = '';
        }
    },

    closeSearchResults() {
        const container = document.getElementById('search-results');
        if (container) {
            container.classList.remove('active');
        }
    },

    // ===== View Management =====
    showView(view) {
        this.currentView = view;

        // Update nav active state
        document.querySelectorAll('.nav-item').forEach(item => {
            if (item.dataset.view === view) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        this.renderView(view);
    },

    renderView(view) {
        const container = document.getElementById('view-container');

        switch(view) {
            case 'dashboard':
                container.innerHTML = this.renderDashboard();
                break;
            case 'carpools':
                container.innerHTML = this.renderCarpools();
                break;
            case 'schedule':
                container.innerHTML = this.renderSchedule();
                break;
            case 'requests':
                container.innerHTML = this.renderRequests();
                break;
            case 'messages':
                container.innerHTML = this.renderMessages();
                this.initMessages();
                break;
            case 'admin':
                if (state.isAdmin()) {
                    container.innerHTML = this.renderAdmin();
                } else {
                    container.innerHTML = '<div class="empty-state"><p>Access denied</p></div>';
                }
                break;
        }
    },

    // ===== Dashboard View =====
    renderDashboard() {
        const alerts = this.getAlerts();
        const todaySchedule = this.getTodaySchedule();

        return `
            <div class="page-header">
                <h1 class="page-title">Dashboard</h1>
                <p class="page-subtitle">Welcome back, ${this.sanitizeHTML(state.currentUser.name)}</p>
            </div>

            ${alerts.length > 0 ? `
                <div class="card" style="margin-bottom: var(--space-lg);">
                    <div class="card-header">
                        <h3 class="card-title">Alerts & Notifications</h3>
                    </div>
                    <div class="card-body">
                        ${alerts.slice(0, 3).map(alert => `
                            <div class="alert alert-${alert.type}">
                                <div class="alert-content">
                                    <div class="alert-title">${this.sanitizeHTML(alert.title)}</div>
                                    <div class="alert-message">${this.sanitizeHTML(alert.message)}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            <div class="dashboard-grid">
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Today's Rides</h3>
                        <p class="card-subtitle">${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                    </div>
                    <div class="card-body">
                        ${todaySchedule.length > 0 ? `
                            <div class="ride-list">
                                ${todaySchedule.map(ride => `
                                    <div class="ride-item">
                                        <div class="ride-time">
                                            <div class="ride-time-label">${this.sanitizeHTML(ride.period)}</div>
                                            <div class="ride-time-value">${this.sanitizeHTML(ride.time)}</div>
                                        </div>
                                        <div class="ride-info">
                                            <div class="ride-name">${this.sanitizeHTML(ride.name)}</div>
                                            <div class="ride-driver">Driver: ${this.sanitizeHTML(state.getMember(ride.driver).name)}</div>
                                        </div>
                                        <div class="ride-seats">
                                            <div class="ride-seats-value">${ride.remaining}</div>
                                            <div class="ride-seats-label">seats left</div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        ` : `
                            <div class="empty-state">
                                <div class="empty-state-title">No rides scheduled today</div>
                                <div class="empty-state-message">Enjoy your day off!</div>
                            </div>
                        `}
                    </div>
                </div>

                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Quick Actions</h3>
                    </div>
                    <div class="card-body">
                        <div class="quick-actions">
                            ${state.isAdmin() ? `
                                <button class="quick-action-btn" onclick="app.showCreateCarpoolModal()">
                                    <div class="quick-action-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                        </svg>
                                    </div>
                                    <span class="quick-action-label">Create Carpool</span>
                                </button>
                            ` : ''}
                            <button class="quick-action-btn" onclick="app.showCreateRequestModal()">
                                <div class="quick-action-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/>
                                        <path d="M12 8V12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    </svg>
                                </div>
                                <span class="quick-action-label">Post Request</span>
                            </button>
                            <button class="quick-action-btn" onclick="app.showView('messages')">
                                <div class="quick-action-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M7 8H17M7 12H13M21 12C21 16.4183 16.4183 21 12 21C10.8565 21 9.75924 20.7727 8.75 20.3564L3 21L4.64359 16.25C4.22729 15.2408 4 14.1435 4 13C4 8.58172 8.58172 4 13 4C17.4183 4 21 7.58172 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    </svg>
                                </div>
                                <span class="quick-action-label">Send Message</span>
                            </button>
                            <button class="quick-action-btn" onclick="app.showProposeSwapModal()">
                                <div class="quick-action-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M7 16V4M7 4L3 8M7 4L11 8M17 8V20M17 20L21 16M17 20L13 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                </div>
                                <span class="quick-action-label">Propose Swap</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    getTodaySchedule() {
        const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
        const schedule = [];

        state.carpools.forEach(carpool => {
            if (carpool.days.includes(today)) {
                const amKey = `${today}-AM`;
                if (carpool.schedule[amKey]) {
                    schedule.push({
                        name: carpool.name,
                        time: carpool.timeWindow.split('–')[0] || '7:30 AM',
                        period: 'AM',
                        driver: carpool.schedule[amKey].driver,
                        remaining: carpool.schedule[amKey].remaining
                    });
                }

                const pmKey = `${today}-PM`;
                if (carpool.schedule[pmKey]) {
                    schedule.push({
                        name: carpool.name,
                        time: carpool.timeWindow.split('–')[0] || '3:30 PM',
                        period: 'PM',
                        driver: carpool.schedule[pmKey].driver,
                        remaining: carpool.schedule[pmKey].remaining
                    });
                }
            }
        });

        return schedule;
    },

    // ===== Carpools View =====
    renderCarpools() {
        return `
            <div class="page-header">
                <h1 class="page-title">Carpools</h1>
                <p class="page-subtitle">Manage your carpool groups</p>
                ${state.isAdmin() ? `
                    <div class="page-actions">
                        <button class="btn btn-primary" onclick="app.showCreateCarpoolModal()">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M10 4V16M4 10H16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                            Create Carpool
                        </button>
                    </div>
                ` : ''}
            </div>

            <div class="carpool-grid">
                ${state.carpools.map(carpool => `
                    <div class="carpool-card" onclick="app.showCarpoolDetail(${carpool.id})">
                        <div class="carpool-card-header">
                            <div class="carpool-card-name">${this.sanitizeHTML(carpool.name)}</div>
                            <div class="carpool-card-meta">
                                <span class="pill pill-${carpool.purpose === 'School' ? 'primary' : 'success'}">${this.sanitizeHTML(carpool.purpose)}</span>
                                <span class="pill pill-gray">${carpool.days.length} days</span>
                            </div>
                        </div>
                        <div class="carpool-card-body">
                            <div class="carpool-card-info">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M8 4V8L11 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                                </svg>
                                <span>${this.sanitizeHTML(carpool.timeWindow)}</span>
                            </div>
                            <div class="carpool-card-info">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M8 8C9.65685 8 11 6.65685 11 5C11 3.34315 9.65685 2 8 2C6.34315 2 5 3.34315 5 5C5 6.65685 6.34315 8 8 8Z" fill="currentColor"/>
                                    <path d="M3 14C3 11.7909 4.79086 10 7 10H9C11.2091 10 13 11.7909 13 14H3Z" fill="currentColor"/>
                                </svg>
                                <span>${carpool.members.length} members</span>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    showCarpoolDetail(id) {
        const carpool = state.getCarpool(id);
        if (!carpool) return;

        const modalHTML = `
            <div class="modal-overlay" onclick="app.closeModal()">
                <div class="modal" onclick="event.stopPropagation()">
                    <div class="modal-header">
                        <h2 class="modal-title">${this.sanitizeHTML(carpool.name)}</h2>
                        <button class="modal-close" onclick="app.closeModal()">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                        </button>
                    </div>
                    <div class="modal-body">
                        <div style="margin-bottom: var(--space-lg);">
                            <span class="pill pill-${carpool.purpose === 'School' ? 'primary' : 'success'}">${this.sanitizeHTML(carpool.purpose)}</span>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Time Window</label>
                            <p>${this.sanitizeHTML(carpool.timeWindow)}</p>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Days</label>
                            <p>${carpool.days.join(', ')}</p>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Pickup Notes</label>
                            <p>${this.sanitizeHTML(carpool.pickupNotes)}</p>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Members (${carpool.members.length})</label>
                            ${carpool.members.map(memberId => {
                                const member = state.getMember(memberId);
                                return `<p>• ${this.sanitizeHTML(member.name)}</p>`;
                            }).join('')}
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-secondary" onclick="app.closeModal()">Close</button>
                        ${state.isAdmin() ? `<button class="btn btn-primary" onclick="app.showToast('info', 'Coming soon', 'Edit functionality will be available soon')">Edit Carpool</button>` : ''}
                    </div>
                </div>
            </div>
        `;

        document.getElementById('modal-container').innerHTML = modalHTML;
    },

    // ===== Schedule View =====
    renderSchedule() {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const periods = ['AM', 'PM'];

        return `
            <div class="page-header">
                <h1 class="page-title">Schedule</h1>
                <p class="page-subtitle">View and manage weekly schedule</p>
                <div class="page-actions">
                    <button class="btn btn-outline" onclick="app.showProposeSwapModal()">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M7 16V4M7 4L3 8M7 4L11 8M17 8V20M17 20L21 16M17 20L13 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        Propose Swap
                    </button>
                </div>
            </div>

            <div class="filter-chips">
                <button class="filter-chip active" onclick="app.filterSchedule('all', this)">All</button>
                <button class="filter-chip" onclick="app.filterSchedule('School', this)">School</button>
                <button class="filter-chip" onclick="app.filterSchedule('Activity', this)">Activities</button>
            </div>

            <div class="schedule-grid">
                <div class="schedule-header">
                    <div class="schedule-header-cell"></div>
                    ${days.map(day => `<div class="schedule-header-cell">${day}</div>`).join('')}
                </div>
                ${periods.map(period => `
                    <div class="schedule-row">
                        <div class="schedule-time-cell">${period}</div>
                        ${days.map(day => {
                            const slots = this.getSlotsForDay(day, period);
                            return `
                                <div class="schedule-cell">
                                    ${slots.map(slot => {
                                        const driver = state.getMember(slot.driver);
                                        return `
                                            <div class="schedule-slot" data-purpose="${slot.purpose}">
                                                <div class="schedule-slot-day">${day}</div>
                                                <div class="schedule-slot-name">${this.sanitizeHTML(slot.name)}</div>
                                                <div class="schedule-slot-driver">🚗 ${this.sanitizeHTML(driver.name)}</div>
                                                <div class="schedule-slot-seats">${slot.remaining} seats left</div>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                            `;
                        }).join('')}
                    </div>
                `).join('')}
            </div>
        `;
    },

    getSlotsForDay(day, period) {
        const slots = [];
        state.carpools.forEach(carpool => {
            if (carpool.days.includes(day)) {
                const key = `${day}-${period}`;
                if (carpool.schedule[key]) {
                    slots.push({
                        ...carpool.schedule[key],
                        name: carpool.name,
                        purpose: carpool.purpose
                    });
                }
            }
        });
        return slots;
    },

    filterSchedule(filter, button) {
        document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.remove('active'));
        button.classList.add('active');

        document.querySelectorAll('.schedule-slot').forEach(slot => {
            if (filter === 'all' || slot.dataset.purpose === filter) {
                slot.style.display = 'block';
            } else {
                slot.style.display = 'none';
            }
        });
    },

    // ===== Requests View =====
    renderRequests() {
        return `
            <div class="page-header">
                <h1 class="page-title">Requests</h1>
                <p class="page-subtitle">Ride needs and offers from the community</p>
                <div class="page-actions">
                    <button class="btn btn-primary" onclick="app.showCreateRequestModal()">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M10 4V16M4 10H16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                        Post Request
                    </button>
                </div>
            </div>

            <div class="filter-chips">
                <button class="filter-chip active" onclick="app.filterRequests('all', this)">All</button>
                <button class="filter-chip" onclick="app.filterRequests('need', this)">Need Ride</button>
                <button class="filter-chip" onclick="app.filterRequests('offer', this)">Offering Ride</button>
            </div>

            <div class="card">
                <div class="card-body" id="requests-list">
                    ${this.renderRequestsList()}
                </div>
            </div>
        `;
    },

    renderRequestsList() {
        if (state.requests.length === 0) {
            return `
                <div class="empty-state">
                    <div class="empty-state-title">No requests yet</div>
                    <div class="empty-state-message">Be the first to post a request!</div>
                </div>
            `;
        }

        return state.requests.map(request => {
            const author = state.getMember(request.author);
            const carpool = state.getCarpool(request.carpool);
            return `
                <div class="request-card" data-type="${request.type}">
                    <div class="request-card-header">
                        <div class="request-card-user">
                            <div class="request-card-avatar">${author.name.charAt(0)}</div>
                            <div>
                                <div class="request-card-name">${this.sanitizeHTML(author.name)}</div>
                                <div class="request-card-time">${this.formatTimestamp(request.timestamp)}</div>
                            </div>
                        </div>
                        <span class="pill pill-${request.type === 'need' ? 'warning' : 'success'}">
                            ${request.type === 'need' ? 'Need Ride' : 'Offering Ride'}
                        </span>
                    </div>
                    <div class="request-card-body">
                        <div class="request-card-title">
                            ${request.type === 'need'
                                ? `Need ride for ${this.sanitizeHTML(request.child)} - ${request.day} ${request.time}`
                                : `Can drive ${request.day} ${request.time} (${request.seats} seats available)`}
                        </div>
                        <div class="request-card-details">
                            ${carpool ? this.sanitizeHTML(carpool.name) : 'General'} • ${this.sanitizeHTML(request.note)}
                        </div>
                    </div>
                    <div class="request-card-footer">
                        ${request.author !== state.currentUser.id ? `
                            <button class="btn btn-sm btn-primary" onclick="app.respondToRequest(${request.id})">
                                ${request.type === 'need' ? 'I can help' : 'Request seat'}
                            </button>
                        ` : ''}
                        <button class="btn btn-sm btn-outline" onclick="app.showView('messages')">Message</button>
                    </div>
                </div>
            `;
        }).join('');
    },

    filterRequests(filter, button) {
        document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.remove('active'));
        button.classList.add('active');

        document.querySelectorAll('.request-card').forEach(card => {
            if (filter === 'all' || card.dataset.type === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    },

    respondToRequest(requestId) {
        const request = state.requests.find(r => r.id === requestId);
        if (request) {
            this.showToast('success', 'Response sent', `You've responded to the request`);
        }
    },

    // ===== Messages View =====
    renderMessages() {
        return `
            <div class="page-header">
                <h1 class="page-title">Messages</h1>
                <p class="page-subtitle">Group chats and direct messages</p>
            </div>

            <div class="messages-layout">
                <div class="messages-sidebar" id="messages-sidebar">
                    <div class="messages-tabs">
                        <button class="messages-tab active" onclick="app.switchMessageTab('groups', this)">Groups</button>
                        <button class="messages-tab" onclick="app.switchMessageTab('direct', this)">Direct</button>
                    </div>
                    <div class="messages-list" id="messages-list">
                        ${this.renderMessagesList('groups')}
                    </div>
                </div>
                <div class="messages-main" id="messages-main">
                    <div class="empty-state">
                        <div class="empty-state-title">Select a conversation</div>
                        <div class="empty-state-message">Choose a chat from the sidebar to start messaging</div>
                    </div>
                </div>
            </div>
        `;
    },

    renderMessagesList(type) {
        const conversations = type === 'groups' ? state.messages.groups : state.messages.direct;
        
        return conversations.map(conv => {
            let name, lastMessage;
            
            if (type === 'groups') {
                name = conv.name;
            } else {
                const otherParticipant = conv.participants.find(p => p !== state.currentUser.id);
                const member = state.getMember(otherParticipant);
                name = member ? member.name : 'Unknown';
            }
            
            lastMessage = conv.messages[conv.messages.length - 1];
            const sender = state.getMember(lastMessage.sender);
            
            return `
                <div class="message-preview" onclick="app.openConversation('${conv.id}', '${type}')">
                    <div class="message-preview-header">
                        <div class="message-preview-name">${this.sanitizeHTML(name)}</div>
                        <div class="message-preview-time">${this.formatTimestamp(lastMessage.timestamp)}</div>
                    </div>
                    <div class="message-preview-text">
                        ${sender ? this.sanitizeHTML(sender.name) + ': ' : ''}${this.sanitizeHTML(lastMessage.text)}
                    </div>
                </div>
            `;
        }).join('');
    },

    initMessages() {
        // Initialize messages view
    },

    switchMessageTab(type, button) {
        document.querySelectorAll('.messages-tab').forEach(tab => tab.classList.remove('active'));
        button.classList.add('active');
        document.getElementById('messages-list').innerHTML = this.renderMessagesList(type);
    },

    openConversation(id, type) {
        const conversations = type === 'groups' ? state.messages.groups : state.messages.direct;
        const conv = conversations.find(c => c.id === id);
        if (!conv) return;

        this.currentMessageGroup = { id, type };

        let name;
        if (type === 'groups') {
            name = conv.name;
        } else {
            const otherParticipant = conv.participants.find(p => p !== state.currentUser.id);
            const member = state.getMember(otherParticipant);
            name = member ? member.name : 'Unknown';
        }

        // On mobile, hide sidebar and show main
        const sidebar = document.getElementById('messages-sidebar');
        const main = document.getElementById('messages-main');
        if (window.innerWidth < 768) {
            sidebar.classList.add('hidden');
            main.classList.add('expanded');
        }

        document.getElementById('messages-main').innerHTML = `
            <div class="messages-header">
                <button class="messages-back-btn" onclick="app.closeConversation()">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
                <div class="messages-header-title">${this.sanitizeHTML(name)}</div>
            </div>
            <div class="messages-body" id="messages-body">
                ${conv.messages.map(msg => {
                    const sender = state.getMember(msg.sender);
                    const isOwn = msg.sender === state.currentUser.id;
                    return `
                        <div class="message-bubble ${isOwn ? 'own' : ''}">
                            ${!isOwn ? `<div class="message-bubble-sender">${this.sanitizeHTML(sender.name)}</div>` : ''}
                            <div class="message-bubble-text">${this.sanitizeHTML(msg.text)}</div>
                            <div class="message-bubble-time">${this.formatTimestamp(msg.timestamp)}</div>
                        </div>
                    `;
                }).join('')}
            </div>
            <div class="messages-compose">
                <form class="messages-compose-form" onsubmit="app.sendMessage(event)">
                    <textarea class="messages-compose-input" id="message-input" placeholder="Type a message..." rows="1"></textarea>
                    <button type="submit" class="messages-send-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </form>
            </div>
        `;

        // Scroll to bottom
        const body = document.getElementById('messages-body');
        body.scrollTop = body.scrollHeight;

        // Mark as active
        document.querySelectorAll('.message-preview').forEach(p => p.classList.remove('active'));
        event.target.closest('.message-preview')?.classList.add('active');
    },

    closeConversation() {
        const sidebar = document.getElementById('messages-sidebar');
        const main = document.getElementById('messages-main');
        sidebar.classList.remove('hidden');
        main.classList.remove('expanded');
        
        main.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-title">Select a conversation</div>
                <div class="empty-state-message">Choose a chat from the sidebar to start messaging</div>
            </div>
        `;
    },

    sendMessage(event) {
        event.preventDefault();
        const input = document.getElementById('message-input');
        const text = input.value.trim();
        
        if (!text || !this.currentMessageGroup) return;

        const { id, type } = this.currentMessageGroup;
        const conversations = type === 'groups' ? state.messages.groups : state.messages.direct;
        const conv = conversations.find(c => c.id === id);
        
        if (conv) {
            const newMessage = {
                id: conv.messages.length + 1,
                sender: state.currentUser.id,
                text: text,
                timestamp: new Date()
            };
            conv.messages.push(newMessage);
            state.saveState();

            // Re-render conversation
            this.openConversation(id, type);
        }
    },

    // ===== Admin View =====
    renderAdmin() {
        return `
            <div class="page-header">
                <h1 class="page-title">Admin & Safety</h1>
                <p class="page-subtitle">Manage members and safety profiles</p>
                <div class="page-actions">
                    <button class="btn btn-primary" onclick="app.showInviteMemberModal()">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M10 4V16M4 10H16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                        Invite Member
                    </button>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Members (${state.members.length})</h3>
                </div>
                <div class="card-body">
                    <div class="admin-cards">
                        ${state.members.map(member => {
                            const profile = state.safetyProfiles[member.id];
                            return `
                                <div class="admin-member-card">
                                    <div class="admin-member-header">
                                        <div class="admin-member-avatar">${member.name.charAt(0)}</div>
                                        <div class="admin-member-info">
                                            <div class="admin-member-name">${this.sanitizeHTML(member.name)}</div>
                                            <div class="admin-member-role">
                                                <span class="pill pill-${member.role === 'admin' ? 'primary' : 'gray'}">${member.role}</span>
                                            </div>
                                        </div>
                                        <span class="pill pill-${profile && profile.complete ? 'success' : 'warning'}">
                                            ${profile && profile.complete ? 'Verified' : 'Incomplete'}
                                        </span>
                                    </div>
                                    <div class="admin-member-details">
                                        <div>📧 ${this.sanitizeHTML(member.email)}</div>
                                        <div>📞 ${this.sanitizeHTML(member.phone)}</div>
                                        ${profile && profile.vehicle ? `<div>🚗 ${this.sanitizeHTML(profile.vehicle)}</div>` : ''}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>

            <div class="card" style="margin-top: var(--space-lg);">
                <div class="card-header">
                    <h3 class="card-title">Safety Protocols</h3>
                </div>
                <div class="card-body">
                    <div class="safety-protocol">
                        <h4>Required Safety Information</h4>
                        <ul>
                            <li>Valid driver's license on file</li>
                            <li>Current auto insurance verification</li>
                            <li>Emergency contact information</li>
                            <li>Car seat availability noted</li>
                            <li>Allergy and medical information</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
    },

    // ===== Modals =====
    showCreateCarpoolModal() {
        const modalHTML = `
            <div class="modal-overlay" onclick="app.closeModal()">
                <div class="modal" onclick="event.stopPropagation()">
                    <div class="modal-header">
                        <h2 class="modal-title">Create New Carpool</h2>
                        <button class="modal-close" onclick="app.closeModal()">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                        </button>
                    </div>
                    <div class="modal-body">
                        <form id="create-carpool-form" onsubmit="app.submitCreateCarpool(event)">
                            <div class="form-group">
                                <label class="form-label">Carpool Name</label>
                                <input type="text" class="form-input" name="name" required placeholder="e.g., Springfield Elementary AM">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Purpose</label>
                                <select class="form-select" name="purpose" required>
                                    <option value="School">School</option>
                                    <option value="Activity">Activity</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Time Window</label>
                                <input type="text" class="form-input" name="timeWindow" required placeholder="e.g., 7:20–7:40 AM">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Pickup Notes</label>
                                <textarea class="form-textarea" name="pickupNotes" placeholder="Where to pick up/drop off"></textarea>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                        <button type="submit" form="create-carpool-form" class="btn btn-primary">Create Carpool</button>
                    </div>
                </div>
            </div>
        `;
        document.getElementById('modal-container').innerHTML = modalHTML;
    },

    submitCreateCarpool(event) {
        event.preventDefault();
        const form = event.target;
        const formData = new FormData(form);

        const newCarpool = {
            id: state.carpools.length + 1,
            name: formData.get('name'),
            purpose: formData.get('purpose'),
            days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            timeWindow: formData.get('timeWindow'),
            pickupModel: 'Flexible pickup',
            pickupNotes: formData.get('pickupNotes') || '',
            members: [state.currentUser.id],
            totalSeats: 0,
            schedule: {}
        };

        state.carpools.push(newCarpool);
        state.saveState();

        this.showToast('success', 'Carpool created', `${newCarpool.name} has been created`);
        this.closeModal();
        this.renderView('carpools');
    },

    showCreateRequestModal() {
        const modalHTML = `
            <div class="modal-overlay" onclick="app.closeModal()">
                <div class="modal" onclick="event.stopPropagation()">
                    <div class="modal-header">
                        <h2 class="modal-title">Post Request</h2>
                        <button class="modal-close" onclick="app.closeModal()">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                        </button>
                    </div>
                    <div class="modal-body">
                        <form id="create-request-form" onsubmit="app.submitCreateRequest(event)">
                            <div class="form-group">
                                <label class="form-label">Request Type</label>
                                <select class="form-select" name="type" required onchange="app.toggleRequestFields(this.value)">
                                    <option value="need">I need a ride</option>
                                    <option value="offer">I can offer rides</option>
                                </select>
                            </div>
                            <div class="form-group" id="child-field">
                                <label class="form-label">Child's Name</label>
                                <input type="text" class="form-input" name="child" placeholder="Who needs a ride?">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Day</label>
                                <select class="form-select" name="day" required>
                                    <option>Monday</option>
                                    <option>Tuesday</option>
                                    <option>Wednesday</option>
                                    <option>Thursday</option>
                                    <option>Friday</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Time</label>
                                <select class="form-select" name="time" required>
                                    <option value="AM">AM</option>
                                    <option value="PM">PM</option>
                                </select>
                            </div>
                            <div class="form-group" id="seats-field" style="display: none;">
                                <label class="form-label">Seats Available</label>
                                <input type="number" class="form-input" name="seats" min="1" max="8" value="2">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Carpool</label>
                                <select class="form-select" name="carpool">
                                    ${state.carpools.map(c => `<option value="${c.id}">${this.sanitizeHTML(c.name)}</option>`).join('')}
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Additional Notes</label>
                                <textarea class="form-textarea" name="note" required placeholder="Provide context for your request"></textarea>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                        <button type="submit" form="create-request-form" class="btn btn-primary">Post Request</button>
                    </div>
                </div>
            </div>
        `;
        document.getElementById('modal-container').innerHTML = modalHTML;
    },

    toggleRequestFields(type) {
        const childField = document.getElementById('child-field');
        const seatsField = document.getElementById('seats-field');
        
        if (type === 'need') {
            childField.style.display = 'block';
            seatsField.style.display = 'none';
        } else {
            childField.style.display = 'none';
            seatsField.style.display = 'block';
        }
    },

    submitCreateRequest(event) {
        event.preventDefault();
        const form = event.target;
        const formData = new FormData(form);

        const newRequest = {
            id: state.requests.length + 1,
            type: formData.get('type'),
            author: state.currentUser.id,
            child: formData.get('child') || '',
            day: formData.get('day'),
            time: formData.get('time'),
            seats: parseInt(formData.get('seats')) || 1,
            carpool: parseInt(formData.get('carpool')),
            note: formData.get('note'),
            timestamp: new Date(),
            status: 'open'
        };

        state.requests.unshift(newRequest);
        state.saveState();

        this.showToast('success', 'Request posted', 'Your request has been shared with the group');
        this.closeModal();
        this.renderView('requests');
    },

    showProposeSwapModal() {
        const modalHTML = `
            <div class="modal-overlay" onclick="app.closeModal()">
                <div class="modal" onclick="event.stopPropagation()">
                    <div class="modal-header">
                        <h2 class="modal-title">Propose Schedule Swap</h2>
                        <button class="modal-close" onclick="app.closeModal()">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                        </button>
                    </div>
                    <div class="modal-body">
                        <form id="propose-swap-form" onsubmit="app.submitProposeSwap(event)">
                            <div class="form-group">
                                <label class="form-label">Day to Swap</label>
                                <select class="form-select" name="day" required>
                                    <option>Monday</option>
                                    <option>Tuesday</option>
                                    <option>Wednesday</option>
                                    <option>Thursday</option>
                                    <option>Friday</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Time Slot</label>
                                <select class="form-select" name="time" required>
                                    <option value="AM">AM</option>
                                    <option value="PM">PM</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Swap With</label>
                                <select class="form-select" name="swapWith" required>
                                    ${state.members.filter(m => m.id !== state.currentUser.id).map(member => 
                                        `<option value="${member.id}">${this.sanitizeHTML(member.name)}</option>`
                                    ).join('')}
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Note (optional)</label>
                                <textarea class="form-textarea" name="note" placeholder="Explain why you need this swap"></textarea>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                        <button type="submit" form="propose-swap-form" class="btn btn-primary">Propose Swap</button>
                    </div>
                </div>
            </div>
        `;
        document.getElementById('modal-container').innerHTML = modalHTML;
    },

    submitProposeSwap(event) {
        event.preventDefault();
        const form = event.target;
        const formData = new FormData(form);
        const swapWith = state.getMember(parseInt(formData.get('swapWith')));

        this.showToast('success', 'Swap proposed', `Your swap request has been sent to ${swapWith.name}`);
        this.closeModal();
    },

    showInviteMemberModal() {
        const modalHTML = `
            <div class="modal-overlay" onclick="app.closeModal()">
                <div class="modal" onclick="event.stopPropagation()">
                    <div class="modal-header">
                        <h2 class="modal-title">Invite New Member</h2>
                        <button class="modal-close" onclick="app.closeModal()">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                        </button>
                    </div>
                    <div class="modal-body">
                        <form id="invite-member-form" onsubmit="app.submitInviteMember(event)">
                            <div class="form-group">
                                <label class="form-label">Full Name</label>
                                <input type="text" class="form-input" name="name" required placeholder="John Doe">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Email</label>
                                <input type="email" class="form-input" name="email" required placeholder="john.doe@email.com">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Phone</label>
                                <input type="tel" class="form-input" name="phone" required placeholder="555-0123">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Role</label>
                                <select class="form-select" name="role" required>
                                    <option value="parent">Parent</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                        <button type="submit" form="invite-member-form" class="btn btn-primary">Send Invitation</button>
                    </div>
                </div>
            </div>
        `;
        document.getElementById('modal-container').innerHTML = modalHTML;
    },

    submitInviteMember(event) {
        event.preventDefault();
        const form = event.target;
        const formData = new FormData(form);

        const newMember = {
            id: state.members.length + 1,
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            role: formData.get('role'),
            status: 'pending'
        };

        state.members.push(newMember);
        state.safetyProfiles[newMember.id] = {
            licensePlate: '',
            vehicle: '',
            insurance: false,
            emergencyContact: '',
            authorization: false,
            carSeatNotes: '',
            allergyNotes: '',
            complete: false
        };
        state.saveState();

        this.showToast('success', 'Invitation sent', `${newMember.name} has been invited to join`);
        this.closeModal();
        this.renderView('admin');
    },

    closeModal() {
        document.getElementById('modal-container').innerHTML = '';
    },

    // ===== Toast Notifications =====
    showToast(type, title, message) {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <div class="toast-icon">
                ${type === 'success' ? `
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M16 6L8 14L4 10" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                ` : type === 'error' ? `
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M6 6L14 14M6 14L14 6" stroke="#EF4444" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                ` : `
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M10 6V10M10 14H10.01" stroke="#F59E0B" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                `}
            </div>
            <div class="toast-content">
                <div class="toast-title">${this.sanitizeHTML(title)}</div>
                ${message ? `<div class="toast-message">${this.sanitizeHTML(message)}</div>` : ''}
            </div>
        `;

        document.getElementById('toast-container').appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    // ===== Utility Functions =====
    formatTimestamp(timestamp) {
        const now = new Date();
        const date = new Date(timestamp);
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;

        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
};

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
