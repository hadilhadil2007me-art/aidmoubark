document.addEventListener('DOMContentLoaded', () => {
    // Generate stars for the night sky
    const sky = document.getElementById('night-sky');
    const numberOfStars = 150;

    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random position
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Random size for parallax effect
        const size = Math.random() * 3 + 1;
        
        // Random animation duration and delay
        const duration = 2 + Math.random() * 5;
        const delay = Math.random() * 5;
        
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDuration = `${duration}s`;
        star.style.animationDelay = `${delay}s`;
        
        // Make some stars darker gold for the white theme
        if (Math.random() > 0.8) {
            star.style.backgroundColor = 'rgba(212, 175, 55, 0.8)';
            star.style.boxShadow = '0 0 8px rgba(212, 175, 55, 0.6)';
        }
        
        sky.appendChild(star);
    }

    // Typing effect setup
    const textToType = "✨ عِـيــدٌ سَـعِـيــد ✨";
    const subtitleToType = "تقبل الله طاعتكم، وكل عام وأنتم بخير وصحة وسلامة.";
    
    const titleElement = document.getElementById('typing-text');
    const subtitleElement = document.getElementById('subtitle');
    
    let titleIndex = 0;
    let subtitleIndex = 0;
    
    // Type the main title
    function typeTitle() {
        if (titleIndex < textToType.length) {
            titleElement.textContent += textToType.charAt(titleIndex);
            titleIndex++;
            setTimeout(typeTitle, 120); // Typing speed
        } else {
            // Remove cursor from title
            titleElement.style.borderLeft = "none";
            titleElement.style.animation = "none";
            
            // Add cursor to subtitle (simulated with border if needed, or just let it flow)
            setTimeout(typeSubtitle, 600); // Delay before typing subtitle
        }
    }
    
    // Type the subtitle
    function typeSubtitle() {
        if (subtitleIndex < subtitleToType.length) {
            subtitleElement.textContent += subtitleToType.charAt(subtitleIndex);
            subtitleIndex++;
            setTimeout(typeSubtitle, 50); // Faster speed for subtitle
        }
    }
    
    // Start the typing animation after the card slides up
    setTimeout(typeTitle, 1500);
});

// Confetti effect function for the interactive button
function triggerConfetti() {
    const duration = 4 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        // Left side confetti
        confetti({
            particleCount: 8,
            angle: 60,
            spread: 60,
            origin: { x: 0 },
            colors: ['#d4af37', '#ffffff', '#2c5364', '#f1c40f']
        });
        
        // Right side confetti
        confetti({
            particleCount: 8,
            angle: 120,
            spread: 60,
            origin: { x: 1 },
            colors: ['#d4af37', '#ffffff', '#2c5364', '#f1c40f']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}
