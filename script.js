/* ==========================================================
   DATA CONFIGURATION AREA
   1. SEGMENTS: Link Rulebooks to assets/rulebooks/
   2. TEAM: Link Images to assets/team/
   3. SPONSORS: Link Logos to assets/sponsors/
   ========================================================== */

const segmentsData = [
    {
        id: 1,
        title: "Line Follower Robot",
        icon: "fa-robot",
        desc: "Design an autonomous robot capable of following a black line. Speed and precision are key in this high-octane race.",
        rulebook: "assets/rulebooks/lfr.pdf",  
        register: "https://forms.google.com/example" 
    },
    {
        id: 2,
        title: "Robo Soccer",
        icon: "fa-futbol",
        desc: "The ultimate clash of metal! Build a bot that can dribble, pass, and score goals in the soccer arena.",
        rulebook: "assets/rulebooks/soccer.pdf",
        register: "https://forms.google.com/example"
    },
    {
        id: 3,
        title: "Project Showcase",
        icon: "fa-microchip",
        desc: "Showcase innovative hardware or software projects. Categories include Embedded Systems, IoT, and AI.",
        rulebook: "assets/rulebooks/project.pdf",
        register: "https://forms.google.com/example"
    },
    {
        id: 4,
        title: "Hackathon",
        icon: "fa-laptop-code",
        desc: "A 24-hour coding marathon. Solve real-world problems using software solutions.",
        rulebook: "assets/rulebooks/hackathon.pdf",
        register: "https://forms.google.com/example"
    },
    {
        id: 5,
        title: "Drone Racing",
        icon: "fa-plane",
        desc: "Navigate your drone through complex obstacles in the fastest time possible.",
        rulebook: "assets/rulebooks/drone.pdf",
        register: "https://forms.google.com/example"
    }
];

const teamData = [
    {
        name: "Professor X",
        role: "Head of Dept",
        image: "assets/team/member1.jpg", 
        links: {
            facebook: "https://facebook.com",
            linkedin: "https://linkedin.com",
            email: "mailto:prof@sust.edu"
        }
    },
    {
        name: "John Doe",
        role: "Convener",
        image: "assets/team/member2.jpg",
        links: {
            facebook: "https://facebook.com",
            linkedin: "https://linkedin.com",
            email: "mailto:john@sust.edu"
        }
    },
    {
        name: "Jane Smith",
        role: "Tech Lead",
        image: "assets/team/member3.jpg",
        links: {
            facebook: "https://facebook.com", 
            linkedin: "https://linkedin.com",
            email: "mailto:jane@sust.edu"
        }
    }
];

/* Updated Sponsors Data with Types */
const sponsorsData = [
    { name: "Google", type: "Title Sponsor", logo: "assets/sponsors/google.jpeg", url: "https://google.com" },
    { name: "Amazon AWS", type: "Cloud Partner", logo: "assets/sponsors/amazon.jpeg", url: "https://aws.amazon.com" },
    { name: "Tesla", type: "Innovation Partner", logo: "assets/sponsors/tesla.png", url: "https://tesla.com" },
    { name: "Neural Semiconductor", type: "Platinum Sponsor", logo: "assets/sponsors/neural-semiconductor.png", url: "https://www.neural-semiconductor.com/" }
];


/* ==========================================================
   CORE LOGIC (Handles display & interaction)
   ========================================================== */

// 1. Render Segments
const segmentsContainer = document.getElementById('segments-container');
if(segmentsContainer) {
    segmentsContainer.innerHTML = segmentsData.map(s => `
        <div class="tech-card" onclick="openModal(${s.id})">
            <i class="fas ${s.icon}"></i>
            <h3>${s.title}</h3>
            <p>${s.desc.substring(0, 70)}...</p>
            <span class="details-link">Access Data &rarr;</span>
        </div>
    `).join('');
}

// 2. Render Team
const teamContainer = document.getElementById('team-container');
if(teamContainer) {
    teamContainer.innerHTML = teamData.map(m => `
        <div class="team-card">
            <div class="img-box">
                <img src="${m.image}" onerror="this.src='https://via.placeholder.com/150/000000/FFFFFF/?text=User'">
            </div>
            <h3>${m.name}</h3>
            <p class="role">${m.role}</p>
            <div class="team-socials">
                ${m.links.facebook ? `<a href="${m.links.facebook}" target="_blank"><i class="fab fa-facebook-f"></i></a>` : ''}
                ${m.links.linkedin ? `<a href="${m.links.linkedin}" target="_blank"><i class="fab fa-linkedin-in"></i></a>` : ''}
                ${m.links.email ? `<a href="${m.links.email}"><i class="fas fa-envelope"></i></a>` : ''}
            </div>
        </div>
    `).join('');
}

// 3. Render Sponsors (Updated Premium Layout)
const sponsorsContainer = document.getElementById('sponsors-container');
if(sponsorsContainer) {
    sponsorsContainer.innerHTML = sponsorsData.map(s => `
        <div class="sponsor-card">
            <div class="sponsor-type">${s.type || 'Partner'}</div>
            <a href="${s.url}" target="_blank" class="sponsor-img-box" title="${s.name}">
                <img src="${s.logo}" alt="${s.name}" onerror="this.style.display='none';this.parentElement.innerHTML='<span class=text-fallback>${s.name}</span>'">
            </a>
            <div class="card-glow"></div>
        </div>
    `).join('');
}

// 4. Modal Logic
const modal = document.getElementById('segment-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalIcon = document.getElementById('modal-icon');
const btnRulebook = document.getElementById('btn-rulebook');
const btnRegister = document.getElementById('btn-register');
const closeModal = document.querySelector('.close-modal');
const backdrop = document.querySelector('.modal-backdrop');

function openModal(id) {
    const segment = segmentsData.find(s => s.id === id);
    if(segment) {
        modalTitle.innerText = segment.title;
        modalDesc.innerText = segment.desc;
        modalIcon.className = `fas ${segment.icon}`;
        btnRulebook.href = segment.rulebook;
        btnRegister.href = segment.register;
        modal.style.display = 'block';
    }
}

function closeModalFunc() {
    modal.style.display = 'none';
}

if(closeModal) closeModal.onclick = closeModalFunc;
if(backdrop) backdrop.onclick = closeModalFunc;

// 5. Mobile Menu & Timer
const toggleBtn = document.querySelector('.mobile-toggle');
if(toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.toggle('active');
    });
}

const targetDate = new Date("Jan 20, 2026 09:00:00").getTime();
setInterval(() => {
    const now = new Date().getTime();
    const dist = targetDate - now;
    if(dist > 0 && document.getElementById("days")) {
        document.getElementById("days").innerText = Math.floor(dist / (1000 * 60 * 60 * 24));
        document.getElementById("hours").innerText = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        document.getElementById("minutes").innerText = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60));
        document.getElementById("seconds").innerText = Math.floor((dist % (1000 * 60)) / 1000);
    }
}, 1000);

// 6. Particles
particlesJS("particles-js", {
    "particles": {
        "number": { "value": 100, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": "#ffffff" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5, "random": true },
        "size": { "value": 2, "random": true },
        "line_linked": { "enable": true, "distance": 120, "color": "#45f3ff", "opacity": 0.2, "width": 1 },
        "move": { "enable": true, "speed": 1, "direction": "none", "random": true, "out_mode": "out" }
    },
    "interactivity": {
        "events": {
            "onhover": { "enable": true, "mode": "grab" },
            "onclick": { "enable": true, "mode": "push" }
        },
        "modes": {
            "grab": { "distance": 140, "line_linked": { "opacity": 1 } }
        }
    }
});