// Team data
const teamData = {
    interns: [
        {
            name: "Alex Kim",
            role: "Front-End Developer",
            img: "https://randomuser.me/api/portraits/men/32.jpg",
            desc: "Code is poetry. Let's build something amazing!",
            bio: "Alex is passionate about UI/UX and loves crafting beautiful interfaces.",
            linkedin: "#",
            github: "#"
        },
        {
            name: "Priya Singh",
            role: "UI Designer",
            img: "https://randomuser.me/api/portraits/women/44.jpg",
            desc: "Design is intelligence made visible.",
            bio: "Priya specializes in modern, user-friendly design systems.",
            linkedin: "#",
            github: "#"
        },
        {
            name: "Sam Lee",
            role: "Intern Developer",
            img: "https://randomuser.me/api/portraits/men/65.jpg",
            desc: "Learning every day, building every night.",
            bio: "Sam is a quick learner and loves solving problems with code.",
            linkedin: "#",
            github: "#"
        },
        {
            name: "Maria Gomez",
            role: "QA Intern",
            img: "https://randomuser.me/api/portraits/women/68.jpg",
            desc: "Quality is not an act, it is a habit.",
            bio: "Maria ensures every product is bug-free and user-ready.",
            linkedin: "#",
            github: "#"
        }
    ],
    mentors: [
        {
            name: "Dr. John Carter",
            role: "Lead Mentor",
            img: "https://randomuser.me/api/portraits/men/12.jpg",
            desc: "Guiding the next generation of innovators.",
            bio: "Dr. Carter has 20+ years in software engineering and mentorship.",
            linkedin: "#",
            github: "#"
        },
        {
            name: "Lisa Tran",
            role: "Design Mentor",
            img: "https://randomuser.me/api/portraits/women/23.jpg",
            desc: "Creativity is contagious. Pass it on!",
            bio: "Lisa helps teams unlock their creative potential.",
            linkedin: "#",
            github: "#"
        }
    ]
};

const teamGrid = document.getElementById('teamGrid');
const internsBtn = document.getElementById('internsBtn');
const mentorsBtn = document.getElementById('mentorsBtn');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');

function renderTeam(type) {
    teamGrid.innerHTML = '';
    teamData[type].forEach((member, idx) => {
        const card = document.createElement('div');
        card.className = 'team-card';
        card.innerHTML = `
            <img src="${member.img}" alt="${member.name}" class="profile-img">
            <h3>${member.name}</h3>
            <h4>${member.role}</h4>
            <p>${member.desc}</p>
            <div class="social-icons">
                <a href="${member.linkedin}" class="social-icon" target="_blank" title="LinkedIn" data-type="linkedin" data-idx="${idx}">
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.337-.026-3.063-1.868-3.063-1.868 0-2.154 1.459-2.154 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.563 2.841-1.563 3.039 0 3.6 2.002 3.6 4.604v5.592z"/></svg>
                </a>
                <a href="${member.github}" class="social-icon" target="_blank" title="GitHub" data-type="github" data-idx="${idx}">
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.605-2.665-.305-5.466-1.334-5.466-5.93 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.873.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.803 5.624-5.475 5.921.43.371.823 1.102.823 2.222v3.293c0 .322.218.694.825.576 4.765-1.585 8.2-6.082 8.2-11.385 0-6.627-5.373-12-12-12z"/></svg>
                </a>
            </div>
        `;
        card.addEventListener('click', () => openModal(member));
        teamGrid.appendChild(card);
    });
}

function openModal(member) {
    document.getElementById('modalImg').src = member.img;
    document.getElementById('modalName').textContent = member.name;
    document.getElementById('modalRole').textContent = member.role;
    document.getElementById('modalBio').textContent = member.bio;
    modal.style.display = 'block';
}
closeModal.onclick = function() {
    modal.style.display = 'none';
};
window.onclick = function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};

internsBtn.onclick = function() {
    internsBtn.classList.add('active');
    mentorsBtn.classList.remove('active');
    renderTeam('interns');
};
mentorsBtn.onclick = function() {
    mentorsBtn.classList.add('active');
    internsBtn.classList.remove('active');
    renderTeam('mentors');
};

// Social icon hover animation (JS fallback for accessibility)
document.addEventListener('mouseover', function(e) {
    if (e.target.classList.contains('social-icon')) {
        e.target.style.transform = 'scale(1.2)';
        e.target.style.background = '#4f6dff';
        e.target.style.color = '#fff';
    }
});
document.addEventListener('mouseout', function(e) {
    if (e.target.classList.contains('social-icon')) {
        e.target.style.transform = '';
        e.target.style.background = '';
        e.target.style.color = '';
    }
});

// Scroll-to-top button
window.onscroll = function() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
};
scrollTopBtn.onclick = function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Initial render
renderTeam('interns');
