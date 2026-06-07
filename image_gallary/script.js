document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('closeBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    let activeItems = [...galleryItems];
    let currentIndex = 0;

    // Filter Logic with Smooth Fading Animations
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.filter-btn.active').classList.remove('active');
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    setTimeout(() => item.style.display = 'none', 300);
                }
            });

            // Re-map the tracking index list only to visible objects
            activeItems = galleryItems.filter(item => filterValue === 'all' || item.getAttribute('data-category') === filterValue);
        });
    });

    // Lightbox open hook
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            currentIndex = activeItems.indexOf(item);
            showImage(activeItems[currentIndex]);
        });
    });

    function showImage(item) {
        if (!item) return;
        const imgTarget = item.querySelector('img');
        const captionText = item.querySelector('.item-overlay h3').textContent;
        
        lightboxImg.src = imgTarget.src;
        lightboxCaption.textContent = captionText;
        lightbox.classList.add('active');
    }

    // Modal navigation actions
    function navigate(direction) {
        currentIndex += direction;
        if (currentIndex < 0) currentIndex = activeItems.length - 1;
        if (currentIndex >= activeItems.length) currentIndex = 0;
        showImage(activeItems[currentIndex]);
    }

    // Event propagation control stops clicks inside modal window from firing global close actions
    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); navigate(-1); });
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); navigate(1); });
    closeBtn.addEventListener('click', () => lightbox.classList.remove('active'));
    lightbox.addEventListener('click', () => lightbox.classList.remove('active'));

    // Handle Keyboard controls inside Lightbox View
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'ArrowRight') navigate(1);
        if (e.key === 'ArrowLeft') navigate(-1);
        if (e.key === 'Escape') lightbox.classList.remove('active');
    });
});