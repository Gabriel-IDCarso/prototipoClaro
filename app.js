/* =========================================================================
   CLARO VIDEO REDESIGN - APP LOGIC
   ========================================================================= */

// --- MOCK DATA ---

const profiles = [
    { id: 1, name: 'Usuario Principal', avatar: 'https://i.pravatar.cc/150?img=11', isKids: false },
    { id: 2, name: 'Mamá', avatar: 'https://i.pravatar.cc/150?img=5', isKids: false },
    { id: 3, name: 'Kids', avatar: 'https://i.pravatar.cc/150?img=56', isKids: true },
];

// Replaced TMDB images with reliable Picsum photos using specific seeds or keywords to guarantee loading
const mockActors = [
    { name: 'Millie Bobby', role: 'Eleven', img: 'https://i.pravatar.cc/150?img=33' },
    { name: 'Pedro Pascal', role: 'Lead', img: 'https://i.pravatar.cc/150?img=11' },
    { name: 'Tom Holland', role: 'Peter P.', img: 'https://i.pravatar.cc/150?img=60' },
    { name: 'Zendaya', role: 'MJ', img: 'https://i.pravatar.cc/150?img=5' },
    { name: 'Keanu Reeves', role: 'John W.', img: 'https://i.pravatar.cc/150?img=68' },
    { name: 'Winona Ryder', role: 'Joyce', img: 'https://i.pravatar.cc/150?img=44' },
    { name: 'David Harbour', role: 'Hopper', img: 'https://i.pravatar.cc/150?img=53' },
    { name: 'Anya Taylor', role: 'Beth', img: 'https://i.pravatar.cc/150?img=9' }
];

// --- MOCK DATA FACTORY ---
function generateMockItems(count, categoryName) {
    const items = [];
    const baseId = Math.floor(Math.random() * 10000);
    const genresList = ['Acción', 'Comedia', 'Drama', 'Sci-Fi', 'Terror', 'Aventura', 'Documental', 'Romance'];
    
    for(let i = 0; i < count; i++) {
        const id = baseId + i;
        const seed = `${categoryName.replace(/\s/g, '')}${i}`;
        const img = `https://picsum.photos/seed/${seed}/500/281`; 
        
        items.push({
            id: id,
            title: `${categoryName} Título ${i + 1}`,
            img: img,
            match: Math.floor(Math.random() * 20) + 80, // 80 to 99
            year: 2010 + Math.floor(Math.random() * 16), // 2010 to 2026
            rating: ['13+', '16+', '18+', 'L'][Math.floor(Math.random() * 4)],
            actors: [mockActors[Math.floor(Math.random() * mockActors.length)], mockActors[Math.floor(Math.random() * mockActors.length)]],
            genres: `${genresList[Math.floor(Math.random() * genresList.length)]}, ${genresList[Math.floor(Math.random() * genresList.length)]}`,
            desc: `Sumérgete en esta increíble historia de la categoría ${categoryName}. Un viaje lleno de emociones y giros inesperados que no te puedes perder.`
        });
    }
    return items;
}

const categories = [
    { id: 'recomendamos', title: 'Te Recomendamos', items: generateMockItems(25, 'Recomendación') },
    { id: 'especiales', title: 'Especiales en vivo', items: generateMockItems(25, 'Especial') },
    { id: 'proximamente', title: 'Próximamente', items: generateMockItems(25, 'Próximo') },
    { id: 'documentales', title: 'Documentales', items: generateMockItems(25, 'Documental') },
    { id: 'anime', title: 'Anime', items: generateMockItems(25, 'Anime') },
    { id: 'premiadas', title: 'Producciones premiadas', items: generateMockItems(25, 'Premiada') },
    { id: 'joyas', title: 'Joyas atemporales', items: generateMockItems(25, 'Joya') },
    { id: 'mexicano', title: 'Orgullo mexicano', items: generateMockItems(25, 'Mexicano') },
    { id: 'cocina', title: 'Cocina', items: generateMockItems(25, 'Cocina') },
    { id: 'series', title: 'Series en Tendencia', items: generateMockItems(25, 'Serie') },
    { id: 'peliculas', title: 'Películas de Acción', items: generateMockItems(25, 'Película') }
];

const channels = [
    { id: 'warner', name: 'Warner Bros', img: 'https://placehold.co/400x400/1e3c72/ffffff?font=montserrat&text=Warner' },
    { id: 'universal', name: 'Universal', img: 'https://placehold.co/400x400/1f1c2c/ffffff?font=montserrat&text=Universal' },
    { id: 'fox', name: 'Fox', img: 'https://placehold.co/400x400/cb2d3e/ffffff?font=montserrat&text=FOX' },
    { id: 'disney', name: 'Disney', img: 'https://placehold.co/400x400/000428/ffffff?font=montserrat&text=Disney' },
    { id: 'hbo', name: 'HBO', img: 'https://placehold.co/400x400/2b5876/ffffff?font=montserrat&text=HBO' },
    { id: 'paramount', name: 'Paramount', img: 'https://placehold.co/400x400/004080/ffffff?font=montserrat&text=Paramount' },
    { id: 'sony', name: 'Sony', img: 'https://placehold.co/400x400/000000/ffffff?font=montserrat&text=Sony' }
];

const mockReels = [
    { id: 'r1', title: 'Stranger Things Temp 5 Trailer', desc: 'El final épico.', img: 'https://picsum.photos/seed/reel1/300/533', video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },
    { id: 'r2', title: 'Top 10 Goles Liga MX', desc: 'Los mejores de la semana.', img: 'https://picsum.photos/seed/reel2/300/533', video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4' },
    { id: 'r3', title: 'Detrás de Escenas: Dune', desc: 'Cómo se hizo.', img: 'https://picsum.photos/seed/reel3/300/533', video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4' },
    { id: 'r4', title: 'Estrenos Marzo 2026', desc: 'No te los pierdas.', img: 'https://picsum.photos/seed/reel4/300/533', video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4' },
    { id: 'r5', title: 'Entrevista Exclusiva', desc: 'Keanu Reeves nos cuenta todo.', img: 'https://picsum.photos/seed/reel5/300/533', video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4' },
    { id: 'r6', title: 'Resumen F1 GP', desc: 'La última carrera.', img: 'https://picsum.photos/seed/reel6/300/533', video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
    { id: 'r7', title: 'Blooper Reel', desc: 'Momentos divertidos en el set.', img: 'https://picsum.photos/seed/reel7/300/533', video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4' }
];

const featuredHero = {
    id: 1,
    title: 'Stranger Things',
    img: 'https://picsum.photos/seed/strangermain/1400/800',
    match: 99,
    year: 2025,
    rating: '16+',
    seasons: '5 Temporadas',
    desc: 'Cuando un niño desaparece, sus amigos, la familia y la policía local se ven envueltos en un misterio extraordinario que involucra experimentos secretos del gobierno, fuerzas sobrenaturales terroríficas y a una niña muy extraña. Este clásico contemporáneo atrapa desde el primer momento.',
    actors: [mockActors[0], mockActors[5], mockActors[6]],
    genres: 'Sci-Fi, Terror, Misterio',
    director: 'The Duffer Brothers'
};

// --- STATE ---
let activeProfile = null;
let myList = [];

// --- DOM ELEMENTS ---
const appContainer = document.getElementById('app');
const profileScreen = document.getElementById('profile-screen');
const mainInterface = document.getElementById('main-interface');
const homeView = document.getElementById('home-view');
const categoryView = document.getElementById('category-view');
const settingsView = document.getElementById('settings-view');
const playerScreen = document.getElementById('player-screen');

const profilesGrid = document.getElementById('profiles-grid');
const navActiveAvatar = document.getElementById('nav-active-avatar');
const switchProfileBtn = document.getElementById('switch-profile-btn');
const logoutBtn = document.getElementById('logout-btn');

const heroBanner = document.getElementById('hero-banner');
const dynamicRowsContainer = document.getElementById('dynamic-rows-container');
const categoryRowsContainer = document.getElementById('category-rows-container');
const categoryPageTitle = document.getElementById('category-page-title');

const channelRowsContainer = document.getElementById('channel-rows-container');
const channelPageTitle = document.getElementById('channel-page-title');
const channelsSlider = document.getElementById('channels-slider');

const miListaSection = document.getElementById('mi-lista-section');
const myListSlider = document.getElementById('my-list-slider');
const detailModal = document.getElementById('detail-modal');
const closeModalBtn = document.querySelector('.close-modal');

// New DOM Elements
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const navbarLinks = document.querySelectorAll('.nav-links a[data-target]');
const navLogoBtn = document.getElementById('nav-logo-btn');
const settingsLinks = document.querySelectorAll('.settings-link');
const settingsSidebarTabs = document.querySelectorAll('.settings-sidebar li');
const settingsContentArea = document.getElementById('settings-content-area');

const reelsSlider = document.getElementById('reels-slider');
const reelsModal = document.getElementById('reels-modal');
const closeReelsBtn = document.querySelector('.close-reels');
const reelsVideoPlayer = document.getElementById('reels-video-player');
const reelsTitle = document.getElementById('reels-title');
const reelsDesc = document.getElementById('reels-desc');

// Player Elements
const mainVideoPlayer = document.getElementById('main-video-player');
const playerUi = document.querySelector('.player-ui');
const closePlayerBtn = document.getElementById('close-player-btn');
const playerPlayBtn = document.getElementById('player-play-btn');
const playerBigBtn = document.querySelector('.player-big-play-pause');
const timeCurrent = document.querySelector('.time-current');
const timeTotal = document.querySelector('.time-total');
const progressBg = document.getElementById('progress-bar-bg');
const progressFill = document.getElementById('progress-bar-fill');
const playerSubsBtn = document.getElementById('player-subs-btn');
const subsMenu = document.getElementById('subs-menu');
const playerFullscreenBtn = document.getElementById('player-fullscreen-btn');

// --- INITIALIZATION ---
function init() {
    renderProfiles();
    setupEventListeners();
    renderReels();
    renderChannels();
    renderContentRows();
    loadHeroData();
}

// --- SPA ROUTER ---
function appRouter(targetViewId, metadata = null) {
    // Hide all SPA views
    document.querySelectorAll('.spa-view').forEach(view => {
        view.classList.add('hidden');
        view.classList.remove('active');
    });

    const targetView = document.getElementById(targetViewId);
    if(targetView) {
        targetView.classList.remove('hidden');
        targetView.classList.add('active');
    }

    window.scrollTo({ top: 0, behavior: 'instant' });

    // Handle Route Specifics
    if (targetViewId === 'home-view') {
        // Active states unmanaged globally here but reset
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        document.querySelector('.nav-links a[data-target="home-view"]').classList.add('active');
    } 
    else if (targetViewId === 'category-view' && metadata) {
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-links a[data-category="${metadata}"]`);
        if(activeLink) activeLink.classList.add('active');

        loadCategoryPage(metadata);
    }
    else if (targetViewId === 'channel-view' && metadata) {
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        loadChannelPage(metadata);
    }
    else if (targetViewId === 'settings-view' && metadata) {
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        loadSettingsPage(metadata);
    }
}

// --- VIEW GENERATORS ---
function loadCategoryPage(categoryId) {
    // Generate specialized mock data on the fly based on the chosen category
    let subCategories = [];
    if(categoryId === 'peliculas') {
        categoryPageTitle.textContent = "Películas";
        subCategories = [
            { id: 'cat-action', title: 'Películas de Acción', items: categories.find(c=>c.id==='peliculas').items },
            { id: 'cat-drama', title: 'Películas de Drama', items: categories.find(c=>c.id==='recomendamos').items.slice(0,3) },
            { id: 'cat-comedy', title: 'Películas de Comedia', items: categories.find(c=>c.id==='comedias').items },
            { id: 'cat-thriller', title: 'Thrillers', items: categories.find(c=>c.id==='recomendamos').items.slice(3,6) }
        ];
    } else if (categoryId === 'series') {
        categoryPageTitle.textContent = "Series";
        subCategories = [
            { id: 'cat-trending', title: 'Series en Tendencia', items: categories.find(c=>c.id==='series').items },
            { id: 'cat-korea', title: 'Dramas Coreanos', items: categories.find(c=>c.id==='corea').items },
            { id: 'cat-award', title: 'Aclamadas por la Crítica', items: categories.find(c=>c.id==='recomendamos').items }
        ];
    } else if (categoryId === 'deportes') {
        categoryPageTitle.textContent = "Deportes en Vivo";
        subCategories = [
            { id: 'cat-live', title: 'Canales en Vivo', items: categories.find(c=>c.id==='deportes').items },
            { id: 'cat-replays', title: 'Repeticiones Destacadas', items: categories.find(c=>c.id==='deportes').items.slice().reverse() }
        ];
    }

    renderContentRowsForContainer(categoryRowsContainer, subCategories);
}

function loadChannelPage(channelId) {
    const channel = channels.find(c => c.id === channelId);
    if(channel) {
        channelPageTitle.textContent = channel.name;
    }
    
    // Generate specialized mock data for this channel
    const subCategories = [
        { id: `ch-${channelId}-action`, title: 'Películas de Acción', items: generateMockItems(25, `${channel.name} Acción`) },
        { id: `ch-${channelId}-drama`, title: 'Series de Drama', items: generateMockItems(25, `${channel.name} Drama`) },
        { id: `ch-${channelId}-doc`, title: 'Documentales Exclusivos', items: generateMockItems(25, `${channel.name} Doc`) },
        { id: `ch-${channelId}-kids`, title: 'Contenido Infantil', items: generateMockItems(25, `${channel.name} Kids`) },
        { id: `ch-${channelId}-thriller`, title: 'Suspenso', items: generateMockItems(25, `${channel.name} Thriller`) },
        { id: `ch-${channelId}-comedy`, title: 'Comedias', items: generateMockItems(25, `${channel.name} Comedia`) },
        { id: `ch-${channelId}-sci`, title: 'Ciencia Ficción', items: generateMockItems(25, `${channel.name} SciFi`) },
        { id: `ch-${channelId}-classics`, title: 'Clásicos', items: generateMockItems(25, `${channel.name} Clásico`) }
    ];

    renderContentRowsForContainer(channelRowsContainer, subCategories);
}

function loadSettingsPage(pageId) {
    // Update sidebar active tab
    settingsSidebarTabs.forEach(tab => {
        tab.classList.remove('active');
        if(tab.dataset.tab === pageId) tab.classList.add('active');
    });

    // Content generation
    let html = '';
    if (pageId === 'account') {
        html = `
            <h2 class="settings-section-title">Cuenta y Configuración</h2>
            <div class="settings-row">
                <div>
                    <div class="settings-label">Membresía</div>
                    <div class="settings-value">Claro Video Básico</div>
                </div>
                <button class="btn-change">Cancelar membresía</button>
            </div>
            <div class="settings-row">
                <div>
                    <div class="settings-label">Correo Electrónico</div>
                    <div class="settings-value">usuario@ejemplo.com</div>
                </div>
                <button class="btn-change">Cambiar correo</button>
            </div>
            <div class="settings-row">
                <div>
                    <div class="settings-label">Contraseña</div>
                    <div class="settings-value">********</div>
                </div>
                <button class="btn-change">Cambiar contraseña</button>
            </div>
            <div class="settings-row">
                <div>
                    <div class="settings-label">Teléfono</div>
                    <div class="settings-value">+52 55 #### ####</div>
                </div>
                <button class="btn-change">Cambiar número</button>
            </div>
        `;
    } else if (pageId === 'plans') {
        html = `
            <h2 class="settings-section-title">Planes y Pago</h2>
            <div class="settings-row">
                <div>
                    <div class="settings-label">Plan Actual</div>
                    <div class="settings-value">Básico con Ads - INCLUIDO EN TU PAQUETE INFINTUM</div>
                </div>
                <button class="btn-change">Cambiar plan</button>
            </div>
            <div class="settings-row">
                <div>
                    <div class="settings-label">Método de Pago</div>
                    <div class="settings-value"><i class="fa-brands fa-cc-visa"></i> Visa terminada en 4242</div>
                </div>
                <button class="btn-change">Actualizar pago</button>
            </div>
            <div class="settings-row">
                <div>
                    <div class="settings-label">Día de facturación</div>
                    <div class="settings-value">15 de cada mes</div>
                </div>
                <button class="btn-change">Ver detalles de facturación</button>
            </div>
        `;
    } else if (pageId === 'help') {
        html = `
            <h2 class="settings-section-title">Centro de Ayuda</h2>
            <div class="settings-row">
                <div>
                    <div class="settings-value">Problemas de Reproducción</div>
                    <div class="settings-label">Soluciona errores de video y audio.</div>
                </div>
                <button class="btn-change">Ver artículos</button>
            </div>
            <div class="settings-row">
                <div>
                    <div class="settings-value">Dispositivos Compatibles</div>
                    <div class="settings-label">Revisa dónde puedes instalar Claro Video.</div>
                </div>
                <button class="btn-change">Ver lista</button>
            </div>
            <div class="settings-row">
                <div>
                    <div class="settings-value">Llamar a Soporte Técnico</div>
                    <div class="settings-label">Atención 24/7 para clientes Telmex/Claro.</div>
                </div>
                <button class="btn-change">Ver números</button>
            </div>
        `;
    }
    settingsContentArea.innerHTML = html;
}

// --- PROFILE LOGIC ---
function renderProfiles() {
    profilesGrid.innerHTML = '';
    profiles.forEach((profile, index) => {
        const delay = index * 0.1;
        const profileCard = document.createElement('div');
        profileCard.className = 'profile-card';
        profileCard.style.animation = `slideUp 0.8s ${delay}s forwards`;
        profileCard.style.opacity = '0';
        
        profileCard.innerHTML = `
            <div class="profile-avatar-wrapper">
                <img src="${profile.avatar}" alt="${profile.name}">
            </div>
            <span class="profile-name">${profile.name}</span>
        `;
        
        profileCard.addEventListener('click', () => selectProfile(profile));
        profilesGrid.appendChild(profileCard);
    });
}

function selectProfile(profile) {
    activeProfile = profile;
    navActiveAvatar.src = profile.avatar;
    
    // Animate transition
    profileScreen.style.opacity = '0';
    setTimeout(() => {
        profileScreen.classList.add('hidden');
        mainInterface.classList.remove('hidden');
        appRouter('home-view'); // Default to home view
        mainInterface.style.opacity = '1';
    }, 300); // matches var(--transition-normal)
}

function handleSwitchProfile() {
    mainInterface.style.opacity = '0';
    setTimeout(() => {
        mainInterface.classList.add('hidden');
        profileScreen.classList.remove('hidden');
        profileScreen.style.opacity = '1';
    }, 300);
}

// --- HOME SCREEN LOGIC ---
function loadHeroData() {
    // hero setup using featuredHero object
    document.querySelector('.hero-title').textContent = featuredHero.title;
    document.querySelector('.hero-description').textContent = featuredHero.desc;
    document.querySelector('.hero-meta .match-score').textContent = `${featuredHero.match}% de coincidencia`;
    document.querySelector('.hero-meta .year').textContent = featuredHero.year;
    document.querySelector('.hero-meta .age-rating').textContent = featuredHero.rating;
    document.querySelector('.hero-meta .seasons').textContent = featuredHero.seasons;
    heroBanner.style.backgroundImage = `url(${featuredHero.img})`;
    
    // Attach buttons event
    const playBtn = document.getElementById('hero-play-btn');
    const addBtn = document.getElementById('hero-add-list-btn');
    const infoBtn = document.getElementById('hero-info-btn');
    
    // reset click listeners to avoid stacking
    const newPlayBtn = playBtn.cloneNode(true);
    const newAddBtn = addBtn.cloneNode(true);
    const newInfoBtn = infoBtn.cloneNode(true);
    playBtn.parentNode.replaceChild(newPlayBtn, playBtn);
    addBtn.parentNode.replaceChild(newAddBtn, addBtn);
    infoBtn.parentNode.replaceChild(newInfoBtn, infoBtn);
    
    newPlayBtn.addEventListener('click', openPlayer);
    newInfoBtn.addEventListener('click', () => openModal(featuredHero));
    newAddBtn.addEventListener('click', () => toggleMyList(featuredHero));
    
    updateHeroAddButton(featuredHero, newAddBtn);
}

// Update the add button specifically for hero banner
function updateHeroAddButton(item, btnElement) {
    const icon = btnElement.querySelector('i');
    const textSpan = btnElement.querySelector('.btn-text');
    const exists = myList.find(i => i.id === item.id);
    if(exists) {
        icon.className = 'fa fa-times';
        if(textSpan) textSpan.textContent = 'Quitar Lista';
    } else {
        icon.className = 'fa fa-plus';
        if(textSpan) textSpan.textContent = 'Mi Lista';
    }
}

// --- REELS LOGIC ---
function renderReels() {
    reelsSlider.innerHTML = '';
    mockReels.forEach(reel => {
        const card = document.createElement('div');
        card.className = 'content-card';
        card.dataset.id = reel.id;
        card.innerHTML = `
            <img src="${reel.img}" alt="${reel.title}" loading="lazy">
            <div class="card-info">
                <h4 class="card-title">${reel.title}</h4>
            </div>
        `;
        
        card.addEventListener('click', () => openReelsModal(reel));
        reelsSlider.appendChild(card);
    });
    
    // Attach slider functionality
    const leftBtn = document.querySelector('#reels-section .slider-btn.left');
    const rightBtn = document.querySelector('#reels-section .slider-btn.right');
    leftBtn.addEventListener('click', () => {
        reelsSlider.scrollBy({ left: -reelsSlider.clientWidth / 1.5, behavior: 'smooth' });
    });
    rightBtn.addEventListener('click', () => {
        reelsSlider.scrollBy({ left: reelsSlider.clientWidth / 1.5, behavior: 'smooth' });
    });
}

function openReelsModal(reel) {
    reelsTitle.textContent = reel.title;
    reelsDesc.textContent = reel.desc;
    reelsVideoPlayer.src = reel.video;
    
    reelsModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    reelsVideoPlayer.play();
}

function closeReels() {
    reelsModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    reelsVideoPlayer.pause();
    reelsVideoPlayer.src = '';
}

// --- CHANNELS LOGIC ---
function renderChannels() {
    channelsSlider.innerHTML = '';
    channels.forEach(channel => {
        const card = document.createElement('div');
        card.className = 'content-card';
        card.dataset.id = channel.id;
        card.innerHTML = `<img src="${channel.img}" alt="${channel.name}" loading="lazy">`;
        
        card.addEventListener('click', () => {
            appRouter('channel-view', channel.id);
        });
        
        channelsSlider.appendChild(card);
    });
    
    // Attach slider functionality
    const leftBtn = document.querySelector('#channels-section .slider-btn.left');
    const rightBtn = document.querySelector('#channels-section .slider-btn.right');
    if(leftBtn && rightBtn) {
        leftBtn.addEventListener('click', () => {
            channelsSlider.scrollBy({ left: -channelsSlider.clientWidth / 1.5, behavior: 'smooth' });
        });
        rightBtn.addEventListener('click', () => {
            channelsSlider.scrollBy({ left: channelsSlider.clientWidth / 1.5, behavior: 'smooth' });
        });
    }
}

// --- CONTENT ROWS LOGIC ---
function renderContentRows() {
    renderContentRowsForContainer(dynamicRowsContainer, categories);
}

function renderContentRowsForContainer(containerElement, dataArray) {
    containerElement.innerHTML = '';
    
    dataArray.forEach(category => {
        const row = document.createElement('div');
        row.className = 'content-row';
        row.id = `dynamic-category-${category.id}`; // Add id for anchor navigation
        row.innerHTML = `
            <h3 class="row-title">${category.title}</h3>
            <div class="carousel-container">
                <button class="slider-btn left"><i class="fa fa-chevron-left"></i></button>
                <div class="slider" id="slider-${category.id}">
                    ${category.items.map(item => `
                        <div class="content-card" data-id="${item.id}">
                            <img src="${item.img}" alt="${item.title}" loading="lazy">
                            <div class="card-info">
                                <div class="card-controls">
                                    <button class="btn-circle btn-play-sm" title="Reproducir"><i class="fa fa-play"></i></button>
                                    <button class="btn-circle btn-add-sm" title="Agregar/Quitar"><i class="${myList.find(i => i.id === item.id) ? 'fa fa-times' : 'fa fa-plus'}"></i></button>
                                    <button class="btn-circle btn-info-sm" title="Detalles"><i class="fa fa-chevron-down"></i></button>
                                </div>
                                <h4 class="card-title">${item.title}</h4>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <button class="slider-btn right"><i class="fa fa-chevron-right"></i></button>
            </div>
        `;
        containerElement.appendChild(row);

        // Attach slider functionality
        const slider = row.querySelector('.slider');
        const leftBtn = row.querySelector('.slider-btn.left');
        const rightBtn = row.querySelector('.slider-btn.right');
        
        leftBtn.addEventListener('click', () => {
            slider.scrollBy({ left: -slider.clientWidth / 1.5, behavior: 'smooth' });
        });
        rightBtn.addEventListener('click', () => {
            slider.scrollBy({ left: slider.clientWidth / 1.5, behavior: 'smooth' });
        });

        // Attach events to cards
        const cards = row.querySelectorAll('.content-card');
        cards.forEach((card, index) => {
            const itemData = category.items[index];
            
            // Allow opening modal by clicking entire card or specific icon
            card.addEventListener('click', (e) => {
                // If a specific inner button was clicked, handle it
                if(e.target.closest('.btn-play-sm')) {
                    e.stopPropagation();
                    openPlayer(itemData);
                } else if(e.target.closest('.btn-add-sm')) {
                    e.stopPropagation();
                    toggleMyList(itemData);
                } else {
                    openModal(itemData);
                }
            });
        });
    });
}

// --- MY LIST LOGIC ---
function toggleMyList(item) {
    const exists = myList.find(i => i.id === item.id);
    if(exists) {
        myList = myList.filter(i => i.id !== item.id);
    } else {
        myList.push(item);
    }
    renderMyList();
    // After modifying the list, re-render the rows so the icons update everywhere
    renderContentRows();
    updateHeroAddButton(featuredHero, document.getElementById('hero-add-list-btn'));
}

function renderMyList() {
    if(myList.length > 0) {
        miListaSection.style.display = 'block';
        myListSlider.innerHTML = '';
        myList.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'content-card';
            card.innerHTML = `
                <img src="${item.img}" alt="${item.title}">
                <div class="card-info">
                    <div class="card-controls">
                        <button class="btn-circle btn-play-sm" title="Reproducir"><i class="fa fa-play"></i></button>
                        <button class="btn-circle btn-remove-sm" title="Quitar de Mi Lista"><i class="fa fa-times"></i></button>
                        <button class="btn-circle btn-info-sm" title="Detalles"><i class="fa fa-chevron-down"></i></button>
                    </div>
                    <h4 class="card-title">${item.title}</h4>
                </div>
            `;
            
            card.addEventListener('click', (e) => {
                if(e.target.closest('.btn-play-sm')) {
                    e.stopPropagation();
                    openPlayer();
                } else if(e.target.closest('.btn-remove-sm')) {
                    e.stopPropagation();
                    toggleMyList(item);
                } else {
                    openModal(item);
                }
            });

            myListSlider.appendChild(card);
        });

        // Re-attach slider logic for My List
        const slider = document.getElementById('my-list-slider');
        const leftBtn = miListaSection.querySelector('.slider-btn.left');
        const rightBtn = miListaSection.querySelector('.slider-btn.right');
        
        // Remove old listeners to prevent stacking
        const newLeftBtn = leftBtn.cloneNode(true);
        const newRightBtn = rightBtn.cloneNode(true);
        leftBtn.parentNode.replaceChild(newLeftBtn, leftBtn);
        rightBtn.parentNode.replaceChild(newRightBtn, rightBtn);

        newLeftBtn.addEventListener('click', () => {
            slider.scrollBy({ left: -slider.clientWidth / 1.5, behavior: 'smooth' });
        });
        newRightBtn.addEventListener('click', () => {
            slider.scrollBy({ left: slider.clientWidth / 1.5, behavior: 'smooth' });
        });

    } else {
        miListaSection.style.display = 'none';
    }
}

// --- MODAL LOGIC ---
let currentModalItem = null;

function openModal(item) {
    currentModalItem = item;
    const modalHero = document.querySelector('.modal-hero');
    modalHero.style.backgroundImage = `url(${item.img})`;
    
    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-year').textContent = item.year;
    document.getElementById('modal-description').textContent = item.desc || 'No hay descripción disponible.';
    document.getElementById('modal-genres').textContent = item.genres || 'N/A';
    document.getElementById('modal-director').textContent = item.director || 'N/A';
    
    // Render Actors List
    const modalActorsList = document.getElementById('modal-actors-list');
    modalActorsList.innerHTML = '';
    if(item.actors && item.actors.length > 0) {
        item.actors.forEach(actor => {
            const actorCard = document.createElement('div');
            actorCard.className = 'actor-card';
            actorCard.title = "Ver más de " + actor.name; // Simula enlace
            actorCard.innerHTML = `
                <img src="${actor.img}" alt="${actor.name}" class="actor-img">
                <span class="actor-name">${actor.name}</span>
                <span class="actor-role">${actor.role}</span>
            `;
            modalActorsList.appendChild(actorCard);
        });
        document.querySelector('.modal-actors-section').style.display = 'block';
    } else {
        document.querySelector('.modal-actors-section').style.display = 'none';
    }
    
    // update modal add to list button state
    const addBtn = document.querySelector('.modal-add-list i');
    addBtn.className = myList.find(i => i.id === item.id) ? 'fa fa-times' : 'fa fa-plus';

    detailModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // prevent bg scroll
}

function closeModal() {
    detailModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    currentModalItem = null;
}

// --- PLAYER LOGIC ---
let playerState = { playing: false, hideTimeout: null, item: null };

function openPlayer(itemData = featuredHero) {
    playerState.item = itemData;
    document.getElementById('player-title').textContent = itemData.title;
    document.getElementById('player-rating').textContent = itemData.rating || '18+';

    playerScreen.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // Simulated Reset
    mainVideoPlayer.currentTime = 0;
    progressFill.style.width = '0%';
    
    // Play slightly delayed to avoid glitches
    setTimeout(() => togglePlayMedia(), 100);
    
    if (detailModal) detailModal.classList.add('hidden'); // hide modal if open
    setupPlayerInteractions();
}

function closePlayer() {
    playerScreen.classList.add('hidden');
    mainVideoPlayer.pause();
    mainVideoPlayer.currentTime = 0;
    playerState.playing = false;
    document.body.style.overflow = 'auto';
    clearTimeout(playerState.hideTimeout);
    
    // forcefully reset the video element to stop background buffering/audio completely
    mainVideoPlayer.load();

    // restore modal if it was open
    if(currentModalItem) {
        detailModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function togglePlayMedia() {
    if(mainVideoPlayer.paused) {
        mainVideoPlayer.play();
        playerState.playing = true;
        playerPlayBtn.innerHTML = '<i class="fa fa-pause"></i>';
        
        // Show big play animation
        playerBigBtn.innerHTML = '<i class="fa fa-play"></i>';
        playerBigBtn.classList.remove('hidden');
        setTimeout(() => playerBigBtn.classList.add('hidden'), 500);
    } else {
        mainVideoPlayer.pause();
        playerState.playing = false;
        playerPlayBtn.innerHTML = '<i class="fa fa-play"></i>';
        
        playerBigBtn.innerHTML = '<i class="fa fa-pause"></i>';
        playerBigBtn.classList.remove('hidden');
    }
}

function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function setupPlayerInteractions() {
    // Media events
    mainVideoPlayer.ontimeupdate = () => {
        const percent = (mainVideoPlayer.currentTime / mainVideoPlayer.duration) * 100;
        progressFill.style.width = percent + '%';
        timeCurrent.textContent = formatTime(mainVideoPlayer.currentTime);
        if(mainVideoPlayer.duration) timeTotal.textContent = formatTime(mainVideoPlayer.duration);
    };

    // Scrubbing
    progressBg.onclick = (e) => {
        const rect = progressBg.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const newTime = (clickX / rect.width) * mainVideoPlayer.duration;
        mainVideoPlayer.currentTime = newTime;
    };

    // Auto-hide UI
    const handleMouseMove = () => {
        playerUi.classList.remove('inactive');
        document.body.style.cursor = 'default';
        clearTimeout(playerState.hideTimeout);
        if(playerState.playing) {
            playerState.hideTimeout = setTimeout(() => {
                playerUi.classList.add('inactive');
                subsMenu.classList.add('hidden');
                document.body.style.cursor = 'none';
            }, 3000);
        }
    };
    
    playerScreen.onmousemove = handleMouseMove;
    handleMouseMove();
}

// --- SEARCH LOGIC ---
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    if(query.length === 0) {
        searchResults.classList.add('hidden');
        searchResults.innerHTML = '';
        return;
    }
    
    // Consolidate all data into a single searchable array
    let allContent = [featuredHero];
    categories.forEach(cat => allContent = allContent.concat(cat.items));
    
    // Filter matching on title, genres, or actor names
    const filtered = allContent.filter(item => {
        const titleMatch = item.title.toLowerCase().includes(query);
        const genreMatch = item.genres && item.genres.toLowerCase().includes(query);
        const actorMatch = item.actors && item.actors.some(actor => actor.name.toLowerCase().includes(query));
        return titleMatch || genreMatch || actorMatch;
    });
    
    // Render Results
    searchResults.innerHTML = '';
    if(filtered.length > 0) {
        // Remove duplicates by ID Set
        const uniqueFiltered = Array.from(new Set(filtered.map(a => a.id))).map(id => {
            return filtered.find(a => a.id === id)
        });
        
        uniqueFiltered.forEach(item => {
            const resultItem = document.createElement('div');
            resultItem.className = 'search-result-item';
            resultItem.innerHTML = `
                <img src="${item.img}" alt="${item.title}">
                <div class="search-result-info">
                    <h4>${item.title}</h4>
                    <p>${item.year || ''} • ${item.genres || ''}</p>
                </div>
            `;
            resultItem.addEventListener('click', () => {
                searchResults.classList.add('hidden');
                searchInput.value = ''; // clear
                openModal(item);
            });
            searchResults.appendChild(resultItem);
        });
    } else {
        searchResults.innerHTML = '<div style="padding: 15px; color: var(--clr-gray);">No se encontraron resultados</div>';
    }
    
    searchResults.classList.remove('hidden');
}

// --- EVENT LISTENERS (GLOBAL) ---
function setupEventListeners() {
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    switchProfileBtn.addEventListener('click', (e) => {
        e.preventDefault();
        handleSwitchProfile();
    });

    closeModalBtn.addEventListener('click', closeModal);
    closeReelsBtn.addEventListener('click', closeReels);
    
    // Close modal on outside click
    detailModal.addEventListener('click', (e) => {
        if(e.target === detailModal) {
            closeModal();
        }
    });
    
    reelsModal.addEventListener('click', (e) => {
        if(e.target === reelsModal) {
            closeReels();
        }
    });

    document.getElementById('close-player-btn').addEventListener('click', closePlayer);

    // Modal buttons
    document.querySelector('.btn-play-modal').addEventListener('click', () => openPlayer(currentModalItem));
    document.querySelector('.modal-add-list').addEventListener('click', () => {
        if(currentModalItem) {
            toggleMyList(currentModalItem);
            const addBtn = document.querySelector('.modal-add-list i');
            addBtn.className = myList.find(i => i.id === currentModalItem.id) ? 'fa fa-times' : 'fa fa-plus';
        }
    });

    // --- Player specific Listeners ---
    playerPlayBtn.addEventListener('click', togglePlayMedia);
    document.getElementById('player-center-area').addEventListener('click', togglePlayMedia);
    
    document.getElementById('player-subs-btn').addEventListener('click', () => {
        subsMenu.classList.toggle('hidden');
    });

    document.getElementById('player-rewind-btn').addEventListener('click', () => {
        mainVideoPlayer.currentTime = Math.max(0, mainVideoPlayer.currentTime - 10);
    });
    document.getElementById('player-forward-btn').addEventListener('click', () => {
        mainVideoPlayer.currentTime = Math.min(mainVideoPlayer.duration, mainVideoPlayer.currentTime + 10);
    });
    
    const volSlider = document.getElementById('volume-slider');
    volSlider.addEventListener('input', (e) => {
        mainVideoPlayer.volume = e.target.value;
        const icon = document.querySelector('#player-volume-btn i');
        if(e.target.value == 0) icon.className = 'fa fa-volume-mute';
        else if (e.target.value < 0.5) icon.className = 'fa fa-volume-down';
        else icon.className = 'fa fa-volume-up';
    });
    document.getElementById('player-volume-btn').addEventListener('click', () => {
        if(mainVideoPlayer.volume > 0) {
            mainVideoPlayer.volume = 0;
            volSlider.value = 0;
            document.querySelector('#player-volume-btn i').className = 'fa fa-volume-mute';
        } else {
            mainVideoPlayer.volume = 1;
            volSlider.value = 1;
            document.querySelector('#player-volume-btn i').className = 'fa fa-volume-up';
        }
    });

    document.getElementById('player-fullscreen-btn').addEventListener('click', () => {
        if (!document.fullscreenElement) {
            playerScreen.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    });
    
    // Search listener
    searchInput.addEventListener('input', handleSearch);
    
    // Hide search results if clicked outside
    document.addEventListener('click', (e) => {
        if(!e.target.closest('.search-box')) {
            searchResults.classList.add('hidden');
        }
        if(!e.target.closest('#player-subs-btn') && !e.target.closest('#subs-menu')) {
            subsMenu.classList.add('hidden');
        }
    });
    
    // SPA Router Setup
    navbarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.dataset.target;
            const category = link.dataset.category;
            appRouter(target, category);
        });
    });

    // Logo returns home
    navLogoBtn.addEventListener('click', () => appRouter('home-view'));

    // Settings Routing
    settingsLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            appRouter('settings-view', link.dataset.page);
        });
    });

    // Settings Sidebar Tabbing
    settingsSidebarTabs.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            loadSettingsPage(link.dataset.tab);
        });
    });

    // Logout
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        handleSwitchProfile();
    });
}

// Boot up
document.addEventListener('DOMContentLoaded', init);
