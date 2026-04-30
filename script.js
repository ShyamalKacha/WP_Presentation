document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const progressBar = document.querySelector('.progress-bar-fill');
    const slideCounter = document.querySelector('.slide-counter');
    let currentSlide = 0;

    // Check if there's a saved slide in hash
    if (window.location.hash) {
        const hashSlide = parseInt(window.location.hash.substring(1));
        if (!isNaN(hashSlide) && hashSlide >= 0 && hashSlide < slides.length) {
            currentSlide = hashSlide;
        }
    }

    function updatePresentation() {
        // Update Slides
        slides.forEach((slide, index) => {
            // Remove all possible classes
            slide.classList.remove('active', 'previous', 'next');
            
            if (index === currentSlide) {
                slide.classList.add('active');
            } else if (index < currentSlide) {
                slide.classList.add('previous');
            } else {
                slide.classList.add('next');
            }
        });

        // Update Progress Bar
        const progress = ((currentSlide + 1) / slides.length) * 100;
        progressBar.style.width = `${progress}%`;

        // Update Counter
        slideCounter.textContent = `${currentSlide + 1} / ${slides.length}`;

        // Update URL hash for sharing/refreshing
        window.location.hash = currentSlide;
    }

    function nextSlide() {
        if (currentSlide < slides.length - 1) {
            currentSlide++;
            updatePresentation();
        }
    }

    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            updatePresentation();
        }
    }

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        // Ignore key presses if user is typing in an input (not applicable here, but good practice)
        if (e.target.tagName.toLowerCase() === 'input' || e.target.tagName.toLowerCase() === 'textarea') {
            return;
        }

        switch(e.key) {
            case 'ArrowRight':
            case 'ArrowDown':
            case 'PageDown':
            case ' ': // Spacebar
                e.preventDefault();
                nextSlide();
                break;
            case 'ArrowLeft':
            case 'ArrowUp':
            case 'PageUp':
                e.preventDefault();
                prevSlide();
                break;
            case 'Home':
                e.preventDefault();
                currentSlide = 0;
                updatePresentation();
                break;
            case 'End':
                e.preventDefault();
                currentSlide = slides.length - 1;
                updatePresentation();
                break;
        }
    });

    // Touch/Swipe Navigation Support
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, false);

    document.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);

    function handleSwipe() {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swiped left (Next)
            nextSlide();
        }
        if (touchEndX > touchStartX + swipeThreshold) {
            // Swiped right (Prev)
            prevSlide();
        }
    }

    // Initial render
    updatePresentation();
});
