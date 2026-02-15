// Peace Treaty Button - Confetti Animation
function triggerPeaceTreaty() {
    createConfetti();
    playSound('success');
    showNotification('Peace Treaty Accepted! 🎉');
}

function createConfetti() {
    const confettiCount = 50;
    const container = document.getElementById('confetti-container');
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        const colors = ['#ff6b9d', '#667eea', '#764ba2', '#ffd93d', '#6bcf7f'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = randomColor;
        confetti.style.width = (Math.random() * 10 + 5) + 'px';
        confetti.style.height = confetti.style.width;
        confetti.style.borderRadius = '50%';
        confetti.style.animation = `confetti-fall ${2 + Math.random() * 1}s ease-out forwards`;
        confetti.style.animationDelay = (Math.random() * 0.3) + 's';
        
        container.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Mood Slider
function updateMoodColor(value) {
    const body = document.body;
    const moodText = document.getElementById('moodText');
    
    // Calculate color transition from red to green
    const hue = (value / 100) * 120; // 0 (red) to 120 (green)
    const lightness = 60 - (value / 100) * 15; // Darker when happy
    
    body.style.background = `linear-gradient(135deg, hsl(${hue}, 70%, ${lightness}%) 0%, hsl(${hue + 20}, 70%, ${lightness - 5}%) 100%)`;
    
    // Update mood text based on slider value
    let moodMessage = '';
    if (value < 20) {
        moodMessage = '😠 I see... you\'re really upset.';
    } else if (value < 40) {
        moodMessage = '😤 Still angry, I understand.';
    } else if (value < 60) {
        moodMessage = '😐 Getting there... I hope.';
    } else if (value < 80) {
        moodMessage = '🙂 That\'s good! Keep going...';
    } else {
        moodMessage = '😊 I\'m so glad! Let\'s talk.';
    }
    
    moodText.textContent = moodMessage;
    moodText.style.animation = 'none';
    setTimeout(() => {
        moodText.style.animation = 'slideIn 0.3s ease';
    }, 10);
}

// Peace Offering - Claim Coupon
function claimCoupon() {
    const coupon = document.querySelector('.coupon-code');
    const originalText = coupon.textContent;
    
    coupon.textContent = 'Coupon Claimed! ✓';
    coupon.style.backgroundColor = '#51cf66';
    coupon.style.color = 'white';
    
    playSound('success');
    showNotification('Coupon claimed! Check your messages! 🍕');
    
    setTimeout(() => {
        coupon.textContent = originalText;
        coupon.style.backgroundColor = 'white';
        coupon.style.color = '#667eea';
    }, 3000);
}

// Forgive Button - Show Success Modal
function handleForgive() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'block';
    playSound('success');
    celebrateSuccess();
}

function closeModal() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'none';
}

// Celebrate Success Animation
function celebrateSuccess() {
    createConfetti();
    // Add extra confetti for this special moment
    setTimeout(createConfetti, 300);
    setTimeout(createConfetti, 600);
}

// Not Yet Button - Move away from cursor
function moveButton() {
    const notYetBtn = document.getElementById('notYetBtn');
    
    // Get random position
    const randomX = (Math.random() - 0.5) * 400;
    const randomY = (Math.random() - 0.5) * 300;
    
    notYetBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    
    playSound('dodge');
    
    // Add a funny message occasionally
    if (Math.random() > 0.5) {
        showNotification('😄 Too fast for you!');
    }
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    const modal = document.getElementById('successModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Notifications
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        animation: slideIn 0.3s ease;
        font-weight: bold;
        color: #667eea;
        z-index: 999;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Simple sound effects (using Web Audio API)
function playSound(type) {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        if (type === 'success') {
            // Success sound - ascending notes
            const notes = [523, 659, 784]; // C, E, G
            let delay = 0;
            
            notes.forEach(frequency => {
                setTimeout(() => {
                    playTone(frequency, 0.2, audioContext);
                }, delay);
                delay += 150;
            });
        } else if (type === 'dodge') {
            // Dodge sound - boing
            playTone(400, 0.1, audioContext);
            setTimeout(() => playTone(600, 0.1, audioContext), 100);
        }
    } catch (e) {
        // Audio context not available, silently fail
        console.log('Audio not available');
    }
}

function playTone(frequency, duration, audioContext) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

// Add fade-out animation to stylesheet dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// Easter egg - press 'R' to reset mood slider
document.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() === 'r') {
        document.getElementById('moodSlider').value = 0;
        updateMoodColor(0);
    }
});
