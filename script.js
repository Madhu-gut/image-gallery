document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.querySelector('.lightbox-image');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    const closeBtn = document.querySelector('.close-btn');

    // Initialize all items to show state
    galleryItems.forEach(item => {
        item.classList.add('show');
    });

    // Filter Functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Get filter value
            const filterValue = button.getAttribute('data-filter');
            
            // Filter images
            filterImages(filterValue);
        });
    });

    function filterImages(filterValue) {
        galleryItems.forEach(item => {
            const category = item.getAttribute('data-category');
            
            if (filterValue === 'all' || category === filterValue) {
                item.classList.remove('hide');
                item.classList.add('show');
                item.style.display = 'block';
            } else {
                item.classList.remove('show');
                item.classList.add('hide');
                item.style.display = 'none';
            }
        });
    }

    // Lightbox Functionality
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const category = item.getAttribute('data-category');
            
            // Set lightbox content
            lightboxImage.src = img.src.replace('/400/300', '/800/600');
            lightboxCaption.textContent = `${category.charAt(0).toUpperCase() + category.slice(1)} Image`;
            
            // Show lightbox
            lightbox.classList.add('active');
            lightbox.setAttribute('aria-hidden', 'false');
            
            // Prevent body scroll
            document.body.style.overflow = 'hidden';
        });
    });

    // Close lightbox functions
    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
    }

    // Close on button click
    closeBtn.addEventListener('click', closeLightbox);

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    // Add loading animation to images
    const images = document.querySelectorAll('.gallery-item img');
    
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.parentElement.classList.add('loaded');
        });
        
        // Add fade-in effect when image loads
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });
        }
    });

    // Smooth scroll to gallery on filter click
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const gallery = document.getElementById('gallery');
            if (window.innerWidth < 768) {
                gallery.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Initialize - show all images
    filterImages('all');
});
