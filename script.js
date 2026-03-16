// script.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Typewriter Effect
    const typeWriterElement = document.getElementById('typewriter');
    const heroResponse = document.getElementById('hero-response');
    const textToType = './hello_world.sh';
    let charIndex = 0;
    const typingSpeed = 100;

    function typeWriter() {
        if (charIndex < textToType.length) {
            typeWriterElement.textContent += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, typingSpeed);
        } else {
            // Typing finished, show response with animation
            setTimeout(() => {
                // First, expand the window smoothly
                const codeWindow = document.querySelector('.code-window');
                if(codeWindow) codeWindow.classList.add('expanded');

                // Reveal the content
                heroResponse.classList.remove('hidden');
                
                // Small delay to ensure display:block applies before text animation
                setTimeout(() => {
                    heroResponse.classList.add('animating');
                }, 150);
            }, 300);
        }
    }

    // Start typing effect after a short delay
    setTimeout(typeWriter, 500);

    // 2. Generate Fake Contribution Graph Data
    const contribGrid = document.getElementById('contrib-grid');
    if (contribGrid) {
        const columns = 52; // roughly a year
        const rows = 7;
        const totalSquares = columns * rows;
        
        for (let i = 0; i < totalSquares; i++) {
            const square = document.createElement('div');
            
            // Randomize activity levels to make it look realistic
            // Higher chance of level 0 (empty) to look like a real graph
            const rand = Math.random();
            let level = 0;
            
            if (rand > 0.6) {
                if (rand > 0.9) level = 4;
                else if (rand > 0.8) level = 3;
                else if (rand > 0.7) level = 2;
                else level = 1;
            }

            square.className = `contrib-box level-${level}`;
            contribGrid.appendChild(square);
        }
    }

    // 3. Smooth Scrolling for Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });


    // 5. Scroll Reveal Animation (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    
    // Create an Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve once revealed — no need to keep tracking
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    // Start observing all reveal elements
    revealElements.forEach(el => {
        observer.observe(el);
    });
    
    // 5.5 Scroll Reveal Text Animation
    const textRevealElements = document.querySelectorAll('.text-reveal');
    
    // Process each text-reveal element
    textRevealElements.forEach(element => {
        // Get the text content and split it
        const text = element.textContent.trim();
        element.textContent = ''; // Clear original text
        
        // Split by words first to allow normal wrapping
        const words = text.split(/\s+/);
        
        let globalCharIndex = 0; // Keep track of overall character count for staggering
        
        words.forEach((word) => {
            const wordSpan = document.createElement('span');
            wordSpan.className = 'word';
            
            // Split word into characters
            const chars = word.split('');
            chars.forEach((char) => {
                const charSpan = document.createElement('span');
                charSpan.className = 'char';
                charSpan.textContent = char;
                
                // Add staggered transition delay based on character index
                // 0.015s per character gives that fast, smooth cascading effect
                charSpan.style.transitionDelay = `${globalCharIndex * 0.015}s`;
                
                wordSpan.appendChild(charSpan);
                globalCharIndex++;
            });
            
            // Add a space after each word except the last one
            element.appendChild(wordSpan);
            element.appendChild(document.createTextNode(' '));
        });
        
        // Also observe these elements for the active class to trigger the CSS transition
        observer.observe(element);
    });

    // Trigger header animation immediately on load
    setTimeout(() => {
        const header = document.querySelector('.header');
        if(header) header.classList.add('active');
    }, 100);

    // 5.6 Skills Bar Animation
    const skillItems = document.querySelectorAll('.skill-item');
    // Pre-compute index map to avoid Array.from() on every callback
    const skillIndexMap = new Map();
    skillItems.forEach((item, i) => skillIndexMap.set(item, i));

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const item = entry.target;
                const level = item.getAttribute('data-level');
                const fill = item.querySelector('.skill-fill');
                const delay = (skillIndexMap.get(item) ?? 0) * 80;

                setTimeout(() => {
                    fill.style.width = `${level}%`;
                    fill.classList.add('animated');
                }, delay);

                skillObserver.unobserve(item);
            }
        });
    }, { threshold: 0.5 });

    skillItems.forEach(item => skillObserver.observe(item));

    // 6. 3D Card Hover Effect
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        // Inject the peel-shadow element for sticker peel effect
        const peelShadow = document.createElement('div');
        peelShadow.className = 'peel-shadow';
        card.appendChild(peelShadow);

        // Make the entire card clickable (opens repo in new tab)
        card.addEventListener('click', (e) => {
            // Don't intercept clicks on actual links inside the card
            if (e.target.closest('a')) return;
            const repoLink = card.querySelector('.repo-access-btn');
            if (repoLink) window.open(repoLink.href, '_blank', 'noopener');
        });

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation (max 6 degrees)
            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
            card.style.setProperty('--rotate-x', `${rotateX}deg`);
            card.style.setProperty('--rotate-y', `${rotateY}deg`);
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--rotate-x', '0deg');
            card.style.setProperty('--rotate-y', '0deg');
            card.style.setProperty('--mouse-x', '50%');
            card.style.setProperty('--mouse-y', '50%');
        });
    });
});
