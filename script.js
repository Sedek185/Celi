const quotesForCeline = [
    "Céline, tu es mon plus beau poème, ma plus douce certitude... ❤️",
    "À chaque fois que je te regarde, je retombe amoureux comme au premier jour.",
    "Prête pour ta surprise ? Clique une dernière fois... 😍"
];

const atmosphere = document.getElementById('loveAtmosphere');
const surpriseBtn = document.getElementById('surpriseBtn');
const dynamicMessage = document.getElementById('dynamicMessage');

// 1. Pluie mixte : Gros cœurs + Grands "Je t'aime"
function createParticle() {
    if (!atmosphere) return;
    
    const elements = ['❤️', '✨', '💖', '💕', "Je t'aime", "Pour toujours", "Céline 🤍"];
    const chosenElement = elements[Math.floor(Math.random() * elements.length)];
    
    const particle = document.createElement('div');
    particle.classList.add('love-particle');
    particle.textContent = chosenElement;
    
    // Style XXL spécifique pour les phrases volantes
    if (chosenElement.length > 2) {
        particle.style.fontSize = "1.35rem"; 
        particle.style.fontWeight = "bold";
        particle.style.fontFamily = "'Playfair Display', serif";
        particle.style.whiteSpace = "nowrap";
    }
    
    particle.style.left = Math.random() * 85 + 'vw'; 
    particle.style.setProperty('--custom-x', (Math.random() * 140 - 70) + 'px');
    particle.style.setProperty('--custom-scale', Math.random() * 0.3 + 0.8);
    
    const duration = Math.random() * 4 + 5;
    particle.style.animationDuration = duration + 's';
    
    atmosphere.appendChild(particle);
    setTimeout(() => particle.remove(), duration * 1000);
}
setInterval(createParticle, 400); 

// 2. Click Handler
let clicks = 0;
if (surpriseBtn) {
    surpriseBtn.addEventListener('click', (e) => {
        clicks++;
        createExplosion(e.clientX, e.clientY);

        if (clicks < 3) {
            dynamicMessage.style.opacity = 0;
            setTimeout(() => {
                dynamicMessage.textContent = quotesForCeline[clicks];
                dynamicMessage.style.opacity = 1;
            }, 250);
        } else {
            surpriseBtn.style.transform = "scale(0.95)";
            setTimeout(() => {
                window.location.href = "galerie.html";
            }, 300);
        }
    });
}

// 3. Intersection Observer (Déclenchement fluide des cartes au scroll mobile)
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const photoObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.photo-card');
    cards.forEach(card => photoObserver.observe(card));
});

// 4. Explosions tactiles
function createExplosion(x, y) {
    const burstCount = 8;
    for (let i = 0; i < burstCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('burst-heart');
        heart.textContent = ['❤️', '💖', "Je t'aime"][Math.floor(Math.random() * 3)];
        
        if (heart.textContent.length > 2) {
            heart.style.fontSize = "1.1rem";
            heart.style.fontWeight = "bold";
        }
        
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 90 + 40;
        heart.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
        heart.style.setProperty('--ty', Math.sin(angle) * distance + 'px');
        heart.style.setProperty('--rot', Math.random() * 360 + 'deg');
        
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 800);
    }
}

document.addEventListener('touchstart', (e) => {
    createExplosion(e.touches[0].clientX, e.touches[0].clientY);
});