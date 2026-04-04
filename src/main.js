import './style.css';

document.addEventListener('DOMContentLoaded', () => {
    console.log("Portfolio app loaded successfully.");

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
    hoverVideos.forEach((video) => {
        video.addEventListener('mouseenter', () => {
            video.play().catch(e => console.error("Video playback failed on hover:", e));
        });
        video.addEventListener('mouseleave', () => {
            video.pause();
        });
    });
});
