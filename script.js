
const canvas = document.getElementById('particlesCanvas');
const ctx = canvas.getContext('2d');
let width, height;
let particles = [];
const PARTICLE_COUNT = 150;
const MAX_SPEED = 1.2;

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}
window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 3.5 + 1.5;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * MAX_SPEED + 0.3;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.hue = 260 + Math.random() * 40;
        this.saturation = 80 + Math.random() * 20;
        this.lightness = 55 + Math.random() * 30;
        this.alpha = 0.5 + Math.random() * 0.5;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) {
            this.vx *= -1;
            this.x = Math.max(0, Math.min(width, this.x));
        }
        if (this.y < 0 || this.y > height) {
            this.vy *= -1;
            this.y = Math.max(0, Math.min(height, this.y));
        }

        if (Math.random() < 0.005) {
            const angle = Math.atan2(this.vy, this.vx) + (Math.random() - 0.5) * 1.2;
            const speed = Math.hypot(this.vx, this.vy);
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed;
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        const gradient = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, this.size * 4
        );
        gradient.addColorStop(0, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, ${this.alpha})`);
        gradient.addColorStop(1, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0)`);

        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue}, 100%, 85%, 0.9)`;
        ctx.fill();
    }
}

function init() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
    }
}
init();

function drawConnections() {
    const maxDist = 130;
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.hypot(dx, dy);

            if (dist < maxDist) {
                const alpha = 0.25 * (1 - dist / maxDist);
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(155, 77, 255, ${alpha})`;
                ctx.lineWidth = 1.2;
                ctx.stroke();
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    drawConnections();
    for (const p of particles) {
        p.update();
        p.draw();
    }
    requestAnimationFrame(animate);
}
animate();

window.addEventListener('resize', () => {
    resize();
    init();
});


const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});


const steps = document.querySelectorAll('.quiz-step');
const quizResult = document.getElementById('quizResult');
const resetBtn = document.getElementById('resetQuiz');
let currentStep = 1;
let userAnswers = {};

function showStep(step) {
    steps.forEach(s => s.classList.remove('active'));
    document.querySelector(`.quiz-step[data-step="${step}"]`).classList.add('active');
}

function showResult() {
    steps.forEach(s => s.classList.remove('active'));
    quizResult.classList.add('active');
    generateGame();
}

function generateGame() {
    const genre = userAnswers.genre || 'rpg';
    const time = userAnswers.time || 'medium';
    const players = userAnswers.players || 'solo';
    const difficulty = userAnswers.difficulty || 'normal';

    const gameDatabase = {
        shooter: [
            { name: 'Counter-Strike 2', icon: '🔫', desc: 'Tactical shooter for competitive play' },
            { name: 'Valorant', icon: '💀', desc: 'Hero-based tactical shooter' },
            { name: 'DOOM Eternal', icon: '⚔', desc: 'Fast-paced demon slaying action' },
            { name: 'Overwatch 2', icon: '🎯', desc: 'Team-based hero shooter' },
            { name: 'Apex Legends', icon: '🏃', desc: 'Battle royale with unique legends' }
        ],
        rpg: [
            { name: 'The Witcher 3', icon: '🐺', desc: 'Open-world fantasy RPG' },
            { name: 'Baldurs Gate 3', icon: '🎲', desc: 'Deep tactical RPG with D&D mechanics' },
            { name: 'Skyrim', icon: '🐉', desc: 'Legendary open-world RPG' },
            { name: 'Cyberpunk 2077', icon: '🌆', desc: 'Sci-fi RPG in a dystopian future' },
            { name: 'Final Fantasy XIV', icon: '✨', desc: 'Massive MMORPG with great story' }
        ],
        strategy: [
            { name: 'StarCraft II', icon: '🚀', desc: 'Classic RTS with deep strategy' },
            { name: 'Civilization VI', icon: '🌍', desc: 'Build an empire that stands the test of time' },
            { name: 'Age of Empires IV', icon: '🏰', desc: 'Historical RTS with epic battles' },
            { name: 'Crusader Kings III', icon: '👑', desc: 'Grand strategy with dynasty management' },
            { name: 'Dota 2', icon: '🎮', desc: 'MOBA with deep strategic gameplay' }
        ],
        racing: [
            { name: 'Forza Horizon 5', icon: '🏎️', desc: 'Open-world racing in Mexico' },
            { name: 'Gran Turismo 7', icon: '🏁', desc: 'Realistic racing simulator' },
            { name: 'F1 24', icon: '🏎️', desc: 'Official Formula 1 racing game' },
            { name: 'Need for Speed Unbound', icon: '🔥', desc: 'Street racing with style' },
            { name: 'Mario Kart 8', icon: '🍄', desc: 'Arcade racing fun for everyone' }
        ],
        sandbox: [
            { name: 'Minecraft', icon: '⛏️', desc: 'Build, explore, survive in infinite worlds' },
            { name: 'Garry\'s Mod', icon: '🔧', desc: 'Physics sandbox with endless possibilities' },
            { name: 'Roblox', icon: '🎨', desc: 'Create and play millions of games' },
            { name: 'Terraria', icon: '🗡️', desc: '2D sandbox adventure with crafting' },
            { name: 'Satisfactory', icon: '🏭', desc: 'Factory building in an alien world' }
        ]
    };

    const gameStats = [
        '17 players are currently playing in our club',
        'A tournament was held on 09.02.2023',
        'This game has been played 243 times this month',
        'Rated 4.8/5 by our players',
        'Best played with RGB lighting on',
        'Recommended by 89% of our visitors',
        'Average session time: 2.5 hours',
        'Perfect for late-night gaming sessions',
        'Community favorite since 2022',
        'Top 3 most requested game in our club'
    ];

    let selectedGames = gameDatabase[genre] || gameDatabase.rpg;
    let gameIndex = Math.floor(Math.random() * selectedGames.length);
    let selectedGame = selectedGames[gameIndex];
    
    let statsIndex = Math.floor(Math.random() * gameStats.length);
    
    document.getElementById('gameIcon').textContent = selectedGame.icon;
    document.getElementById('gameName').textContent = selectedGame.name;
    document.getElementById('gameDesc').textContent = selectedGame.desc + ' | Difficulty: ' + difficulty;
    document.getElementById('gameStats').textContent = '📊 ' + gameStats[statsIndex];
}

document.querySelectorAll('.quiz-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const step = this.closest('.quiz-step');
        const stepNum = parseInt(step.dataset.step);
        const value = this.dataset.value;

        if (stepNum === 1) userAnswers.genre = value;
        else if (stepNum === 2) userAnswers.time = value;
        else if (stepNum === 3) userAnswers.players = value;
        else if (stepNum === 4) {
            userAnswers.difficulty = value;
            showResult();
            return;
        }

        if (stepNum < 4) {
            currentStep = stepNum + 1;
            showStep(currentStep);
        }
    });
});

resetBtn.addEventListener('click', function() {
    userAnswers = {};
    currentStep = 1;
    quizResult.classList.remove('active');
    showStep(1);
});

showStep(1);


const bookingForm = document.getElementById('bookingForm');
const bookingResult = document.getElementById('bookingResult');
const bookingDetails = document.getElementById('bookingDetails');
const bookingPrice = document.getElementById('bookingPrice');
const resetBooking = document.getElementById('resetBooking');

const prices = {
    standard: { base: 10, perPlayer: 5 },
    vip: { base: 25, perPlayer: 10 },
    vr: { base: 20, perPlayer: 8 },
    retro: { base: 12, perPlayer: 6 }
};

bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const players = parseInt(document.getElementById('players').value);
    const zone = document.getElementById('zone').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    const priceInfo = prices[zone] || prices.standard;
    const totalPrice = priceInfo.base + (players - 1) * priceInfo.perPlayer;
    const zoneNames = {
        standard: 'Standard Zone',
        vip: 'VIP Lounge',
        vr: 'VR Arena',
        retro: 'Retro Corner'
    };
    
    const dateObj = new Date(date);
    const formattedDate = dateObj.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    bookingDetails.innerHTML = `
        <div><strong>Date:</strong> ${formattedDate}</div>
        <div><strong>Time:</strong> ${time}</div>
        <div><strong>Players:</strong> ${players}</div>
        <div><strong>Zone:</strong> ${zoneNames[zone]}</div>
        <div><strong>Email:</strong> ${email}</div>
        <div><strong>Phone:</strong> ${phone}</div>
    `;
    
    bookingPrice.textContent = `$${totalPrice}`;
    
    bookingForm.style.display = 'none';
    bookingResult.classList.add('active');
});

resetBooking.addEventListener('click', function() {
    bookingResult.classList.remove('active');
    bookingForm.style.display = 'grid';
    bookingForm.reset();
});


document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});



const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
cursor.innerHTML = '<div class="cursor-arrow"></div>';
document.body.appendChild(cursor);


document.addEventListener('mousemove', (e) => {
    cursor.style.left = (e.clientX - 2) + 'px';
    cursor.style.top = (e.clientY - 2) + 'px';
    cursor.classList.add('active');
});

document.addEventListener('mouseleave', () => {
    cursor.classList.remove('active');
});


class PixelTrail {
    constructor() {
        this.trailElements = [];
        this.maxTrailLength = 15;
        this.isActive = false;
        this.init();
    }

    init() {
        this.container = document.createElement('div');
        this.container.style.cssText = `
            position: fixed;
            pointer-events: none;
            z-index: 9999;
            top: 0;
            left: 0;
            width: 0;
            height: 0;
        `;
        document.body.appendChild(this.container);

        for (let i = 0; i < this.maxTrailLength; i++) {
            const pixel = document.createElement('div');
            const size = Math.floor(Math.random() * 3) + 1;
            pixel.className = `pixel-trail size-${size}`;
            pixel.style.animation = 'none';
            pixel.style.opacity = '0';
            this.container.appendChild(pixel);
            this.trailElements.push({
                element: pixel,
                size: size,
                x: 0,
                y: 0,
                active: false
            });
        }

        document.addEventListener('mousemove', this.onMouseMove.bind(this));
        document.addEventListener('mouseleave', this.onMouseLeave.bind(this));
        document.addEventListener('mouseenter', this.onMouseEnter.bind(this));

        this.animate();
    }

    onMouseMove(e) {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;
        this.isActive = true;
    }

    onMouseLeave() {
        this.isActive = false;
    }

    onMouseEnter() {
        this.isActive = true;
    }

    animate() {
        if (this.isActive && this.mouseX !== undefined) {
            const offsetX = (Math.random() - 0.5) * 4;
            const offsetY = (Math.random() - 0.5) * 4;
            
            const newPixel = {
                x: this.mouseX - 2 + offsetX,
                y: this.mouseY - 2 + offsetY,
                size: Math.floor(Math.random() * 3) + 1,
                life: 1.0,
                active: true
            };

            let oldestIndex = 0;
            let oldestLife = Infinity;
            
            for (let i = 0; i < this.trailElements.length; i++) {
                if (!this.trailElements[i].active) {
                    oldestIndex = i;
                    break;
                }
                if (this.trailElements[i].life < oldestLife) {
                    oldestLife = this.trailElements[i].life;
                    oldestIndex = i;
                }
            }

            const trail = this.trailElements[oldestIndex];
            trail.x = newPixel.x;
            trail.y = newPixel.y;
            trail.size = newPixel.size;
            trail.life = 1.0;
            trail.active = true;
            trail.element.style.left = trail.x + 'px';
            trail.element.style.top = trail.y + 'px';
            trail.element.style.opacity = '1';
            trail.element.className = `pixel-trail size-${trail.size} active`;
        }

        for (let i = 0; i < this.trailElements.length; i++) {
            const trail = this.trailElements[i];
            if (trail.active) {
                trail.life -= 0.035;
                if (trail.life <= 0) {
                    trail.active = false;
                    trail.element.style.opacity = '0';
                    trail.element.className = 'pixel-trail';
                } else {
                    const opacity = trail.life * 1.0;
                    trail.element.style.opacity = opacity;
                    const scale = 1 + (1 - trail.life) * 0.5;
                    trail.element.style.transform = `scale(${scale})`;
                }
            }
        }

        requestAnimationFrame(this.animate.bind(this));
    }
}

const pixelTrail = new PixelTrail();
/*
This website was created for portfolio purposes only.
Not functional for real bookings. All images are AI-generated.
by GoZamyttim
*/