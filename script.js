let currentSlideIndex = 1;
const totalSlides = 9;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateSlideCounter();
    updateDots();
});

// Navigation functions
function nextSlide() {
    if (currentSlideIndex < totalSlides) {
        showSlide(currentSlideIndex + 1);
    } else {
        showSlide(1); // Loop back to first slide
    }
}

function prevSlide() {
    if (currentSlideIndex > 1) {
        showSlide(currentSlideIndex - 1);
    } else {
        showSlide(totalSlides); // Loop to last slide
    }
}

function currentSlide(n) {
    showSlide(n);
}

function showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    // Hide current slide
    slides[currentSlideIndex - 1].classList.remove('active');
    dots[currentSlideIndex - 1].classList.remove('active');
    
    // Update current slide index
    currentSlideIndex = n;
    
    // Show new slide
    slides[currentSlideIndex - 1].classList.add('active');
    dots[currentSlideIndex - 1].classList.add('active');
    
    updateSlideCounter();
}

function updateSlideCounter() {
    document.getElementById('current-slide').textContent = currentSlideIndex;
}

function updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        if (index === currentSlideIndex - 1) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    switch(event.key) {
        case 'ArrowRight':
        case ' ': // Spacebar
            event.preventDefault();
            nextSlide();
            break;
        case 'ArrowLeft':
            event.preventDefault();
            prevSlide();
            break;
        case 'Home':
            event.preventDefault();
            showSlide(1);
            break;
        case 'End':
            event.preventDefault();
            showSlide(totalSlides);
            break;
        default:
            // Check if it's a number key (1-9)
            if (event.key >= '1' && event.key <= '9') {
                const slideNum = parseInt(event.key);
                if (slideNum <= totalSlides) {
                    event.preventDefault();
                    showSlide(slideNum);
                }
            }
            break;
    }
});

// Touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(event) {
    touchStartX = event.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(event) {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const swipeDistance = touchEndX - touchStartX;
    
    if (Math.abs(swipeDistance) > swipeThreshold) {
        if (swipeDistance > 0) {
            // Swipe right - go to previous slide
            prevSlide();
        } else {
            // Swipe left - go to next slide
            nextSlide();
        }
    }
}

// Click anywhere to advance (except on navigation elements)
document.addEventListener('click', function(event) {
    // Don't advance if clicking on navigation elements
    if (event.target.closest('.slide-navigation') || 
        event.target.closest('.navigation-arrow') ||
        event.target.closest('.keyboard-instructions') ||
        event.target.tagName === 'A') {
        return;
    }
    
    nextSlide();
});

// Prevent context menu on right click
document.addEventListener('contextmenu', function(event) {
    event.preventDefault();
});

// Auto-advance slides (optional - uncomment to enable)
/*
let autoAdvanceTimer;
const autoAdvanceDelay = 10000; // 10 seconds

function startAutoAdvance() {
    autoAdvanceTimer = setInterval(nextSlide, autoAdvanceDelay);
}

function stopAutoAdvance() {
    clearInterval(autoAdvanceTimer);
}

// Start auto-advance
startAutoAdvance();

// Stop auto-advance on user interaction
document.addEventListener('keydown', stopAutoAdvance);
document.addEventListener('click', stopAutoAdvance);
document.addEventListener('touchstart', stopAutoAdvance);
*/

// Smooth animations for floating elements
function animateFloatingElements() {
    const circles = document.querySelectorAll('.circle');
    circles.forEach((circle, index) => {
        const delay = index * 0.5;
        circle.style.animationDelay = `${delay}s`;
    });
}

// Initialize animations
animateFloatingElements();

// Preload next slide for smoother transitions
function preloadNextSlide() {
    const nextIndex = currentSlideIndex < totalSlides ? currentSlideIndex + 1 : 1;
    const nextSlide = document.querySelector(`#slide-${nextIndex}`);
    if (nextSlide) {
        // Trigger any animations or preparations for the next slide
        nextSlide.style.willChange = 'transform, opacity';
    }
}

// Call preload after each slide change
document.addEventListener('transitionend', function(event) {
    if (event.target.classList.contains('slide')) {
        preloadNextSlide();
    }
});

// Performance optimization: Remove will-change after transition
document.addEventListener('transitionend', function(event) {
    if (event.target.classList.contains('slide') && !event.target.classList.contains('active')) {
        event.target.style.willChange = 'auto';
    }
});

// Add loading state
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Accessibility improvements
document.addEventListener('keydown', function(event) {
    // Add focus indicators for keyboard navigation
    if (event.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// Add ARIA labels for screen readers
function updateAriaLabels() {
    const currentSlide = document.querySelector('.slide.active');
    if (currentSlide) {
        currentSlide.setAttribute('aria-label', `Slide ${currentSlideIndex} of ${totalSlides}`);
    }
}

// Update ARIA labels when slide changes
document.addEventListener('transitionend', function(event) {
    if (event.target.classList.contains('slide') && event.target.classList.contains('active')) {
        updateAriaLabels();
    }
});

// Initialize ARIA labels
updateAriaLabels();