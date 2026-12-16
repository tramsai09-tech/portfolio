import './style.css';

document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for below-the-fold scroll reveals
    const revealObserver = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add('show');
                revealObserver.unobserve(entry.target);
            }
        },
        {
            threshold: 0.05,
            rootMargin: '0px 0px 60px 0px',
        }
    );

    document.querySelectorAll('.hidden').forEach((el) => revealObserver.observe(el));

    // Lazy-loaded video playback: 0 video bytes on initial load;
    // hydrate src when scrolled near #work, then play on hover (desktop) or in view/tap.
    const hoverVideos = document.querySelectorAll('.hover-video');
    const loadVideo = (video) => {
        if (!video.src && video.dataset.src) {
            video.preload = 'metadata';
            video.src = video.dataset.src;
            video.load();
        }
    };

    const pauseOthers = (activeVideo) => {
        hoverVideos.forEach((video) => {
            if (video !== activeVideo && !video.paused) {
                video.pause();
            }
        });
    };

    const hydrateObserver = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                loadVideo(entry.target);
                hydrateObserver.unobserve(entry.target);
            }
        },
        { rootMargin: '300px 0px' }
    );

    hoverVideos.forEach((video) => hydrateObserver.observe(video));

    // Lazy-hydrate Instagram embed previews only when scrolled near #personal-work
    const embedFrames = document.querySelectorAll('.instagram-embed[data-src]');
    if (embedFrames.length > 0) {
        const embedObserver = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    const frame = entry.target;
                    if (!frame.src && frame.dataset.src) {
                        frame.src = frame.dataset.src;
                    }
                    embedObserver.unobserve(frame);
                }
            },
            { rootMargin: '400px 0px' }
        );

        embedFrames.forEach((frame) => embedObserver.observe(frame));
    }

    const supportsHover = window.matchMedia('(any-hover: hover)').matches;

    if (supportsHover) {
        hoverVideos.forEach((video) => {
            const card = video.closest('.work-card') || video;
            card.addEventListener('mouseenter', () => {
                loadVideo(video);
                video.play().catch(() => {});
            });
            card.addEventListener('mouseleave', () => {
                video.pause();
            });
            video.addEventListener('click', () => {
                loadVideo(video);
                if (video.paused) {
                    pauseOthers(video);
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            });
        });
    } else {
        const videoObserver = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    const video = entry.target;
                    if (entry.isIntersecting) {
                        loadVideo(video);
                        pauseOthers(video);
                        video.play().catch(() => {});
                    } else {
                        video.pause();
                    }
                }
            },
            { threshold: 0.3 }
        );

        hoverVideos.forEach((video) => {
            videoObserver.observe(video);
            video.addEventListener('click', () => {
                loadVideo(video);
                if (video.paused) {
                    pauseOthers(video);
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            });
        });
    }

    // Pause active videos when tab goes to background
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            hoverVideos.forEach((video) => video.pause());
        }
    });
});
