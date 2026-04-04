import './style.css';

document.addEventListener('DOMContentLoaded', () => {
    console.log("Portfolio app loaded successfully.");

    // Force scroll to top on load to prevent jumping to the bottom
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Select dynamic elements not hard-coded with 'hidden' yet
    const extraElements = document.querySelectorAll('.work-card, .hero-content, .section-title');
    extraElements.forEach(el => el.classList.add('hidden'));

    // Intersection Observer for Scroll Animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                // Unobserve for performance after revealing once
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    // Video Hover Playback Logic
    const hoverVideos = document.querySelectorAll('.hover-video');
    
    // Check if device supports hover interactions
    const supportsHover = window.matchMedia("(any-hover: hover)").matches;

    if (supportsHover) {
        // Desktop: Play on hover
        hoverVideos.forEach((video) => {
            video.addEventListener('mouseenter', () => {
                video.play().catch(e => console.error("Video playback failed on hover:", e));
            });
            video.addEventListener('mouseleave', () => {
                video.pause();
            });
        });
    } else {
        // Mobile / Touch devices: Play automatically when in view
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.play().catch(e => console.log("Video autoplay failed:", e));
                } else {
                    entry.target.pause();
                }
            });
        }, {
            threshold: 0.3 // Play when 30% of the video is visible
        });

        hoverVideos.forEach((video) => {
            video.autoplay = true; // Fallback
            videoObserver.observe(video);
            
            // Allow tap to toggle play/pause as a fallback
            video.addEventListener('click', () => {
                if (video.paused) {
                    video.play().catch(e => console.log("Play failed:", e));
                } else {
                    video.pause();
                }
            });
        });
    }
});
