// Password Screen Logic
const passwordScreen = document.getElementById('password-screen');
const welcomeScreen = document.getElementById('welcome-screen');
const bookContainer = document.getElementById('book-container');
const scriptureScreen = document.getElementById('scripture-screen');
const passwordBtns = document.querySelectorAll('.password-btn');
const passwordMessage = document.getElementById('password-message');
const startBtn = document.getElementById('start-btn');
const goodnightBtn = document.getElementById('goodnight-btn');
const pages = document.querySelectorAll('.page');
const nextBtns = document.querySelectorAll('.next-btn');

let currentPage = 1;
const correctAnswer = '8';

// Password validation
passwordBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const answer = this.getAttribute('data-answer');
        
        if (answer === correctAnswer) {
            passwordMessage.textContent = 'Correct! ✓';
            passwordMessage.className = 'message success';
            
            // Animate button success
            this.style.background = '#27ae60';
            this.style.color = 'white';
            this.style.borderColor = '#27ae60';
            
            // Transition to welcome screen
            setTimeout(() => {
                passwordScreen.classList.remove('active');
                welcomeScreen.classList.add('active');
            }, 1500);
        } else {
            passwordMessage.textContent = "You're not Tafadzwa, try again.";
            passwordMessage.className = 'message error';
            
            // Shake animation
            this.style.animation = 'shake 0.5s';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        }
    });
});

// Shake animation for wrong answer
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        50% { transform: translateX(10px); }
        75% { transform: translateX(-10px); }
    }
`;
document.head.appendChild(style);

// Start button - Open the book
startBtn.addEventListener('click', () => {
    welcomeScreen.classList.remove('active');
    bookContainer.classList.add('active');
    
    // Show first page
    pages[0].classList.add('active');
});

// Next button functionality
nextBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        if (currentPage < pages.length) {
            // Flip out current page
            pages[currentPage - 1].classList.add('flip-out');
            
            setTimeout(() => {
                pages[currentPage - 1].classList.remove('active', 'flip-out');
                
                // Flip in next page
                pages[currentPage].classList.add('active');
                currentPage++;
            }, 400);
        }
    });
});

// Goodnight button - Show scripture
goodnightBtn.addEventListener('click', () => {
    bookContainer.classList.remove('active');
    
    setTimeout(() => {
        scriptureScreen.classList.add('active');
        playGoodnightAnimation();
    }, 500);
});

// Goodnight animation
function playGoodnightAnimation() {
    // Add sparkle effect
    createSparkles();
}

// Create sparkle effects
function createSparkles() {
    const sparkleContainer = document.createElement('div');
    sparkleContainer.style.position = 'fixed';
    sparkleContainer.style.top = '0';
    sparkleContainer.style.left = '0';
    sparkleContainer.style.width = '100%';
    sparkleContainer.style.height = '100%';
    sparkleContainer.style.pointerEvents = 'none';
    sparkleContainer.style.zIndex = '1000';
    document.body.appendChild(sparkleContainer);
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.textContent = '✨';
            sparkle.style.position = 'absolute';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.fontSize = (Math.random() * 20 + 10) + 'px';
            sparkle.style.opacity = '0';
            sparkle.style.animation = 'sparkle 2s ease-out forwards';
            sparkleContainer.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 2000);
        }, i * 100);
    }
    
    // Add sparkle animation
    if (!document.getElementById('sparkle-style')) {
        const sparkleStyle = document.createElement('style');
        sparkleStyle.id = 'sparkle-style';
        sparkleStyle.textContent = `
            @keyframes sparkle {
                0% {
                    opacity: 0;
                    transform: scale(0) rotate(0deg);
                }
                50% {
                    opacity: 1;
                    transform: scale(1.5) rotate(180deg);
                }
                100% {
                    opacity: 0;
                    transform: scale(0) rotate(360deg);
                }
            }
        `;
        document.head.appendChild(sparkleStyle);
    }
}

// Add page turn sound effect (optional - using Web Audio API)
function playPageTurnSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 200;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
}

// Add subtle page turn sound to next buttons (optional)
nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        try {
            playPageTurnSound();
        } catch (e) {
            // Silently fail if audio context is not supported
        }
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (bookContainer.classList.contains('active')) {
        if (e.key === 'ArrowRight' || e.key === 'Enter') {
            if (currentPage < pages.length) {
                nextBtns[currentPage - 1].click();
            } else if (currentPage === pages.length) {
                goodnightBtn.click();
            }
        }
    }
});

// Add touch swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (bookContainer.classList.contains('active')) {
        if (touchStartX - touchEndX > 50) {
            // Swipe left - next page
            if (currentPage < pages.length) {
                nextBtns[currentPage - 1].click();
            } else if (currentPage === pages.length) {
                goodnightBtn.click();
            }
        }
    }
}

// Prevent context menu on long press (mobile)
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Add ambient particles effect
function createAmbientParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.style.position = 'fixed';
    particleContainer.style.top = '0';
    particleContainer.style.left = '0';
    particleContainer.style.width = '100%';
    particleContainer.style.height = '100%';
    particleContainer.style.pointerEvents = 'none';
    particleContainer.style.zIndex = '0';
    document.body.appendChild(particleContainer);
    
    setInterval(() => {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '3px';
        particle.style.height = '3px';
        particle.style.background = 'rgba(255, 255, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = '-10px';
        particle.style.animation = `fall ${Math.random() * 3 + 2}s linear`;
        particleContainer.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 5000);
    }, 200);
    
    // Add fall animation
    if (!document.getElementById('particle-style')) {
        const particleStyle = document.createElement('style');
        particleStyle.id = 'particle-style';
        particleStyle.textContent = `
            @keyframes fall {
                to {
                    transform: translateY(100vh);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(particleStyle);
    }
}

// Initialize ambient particles
createAmbientParticles();

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});
