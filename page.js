// Banner navigation
let currentBanner = 0;
const banners = ['banner1', 'banner2', 'banner3', 'banner4'];

function changeBanner(direction) {
    const dots = document.querySelectorAll('.dot');
    dots[currentBanner].classList.remove('active');
    
    currentBanner += direction;
    if (currentBanner < 0) currentBanner = dots.length - 1;
    if (currentBanner >= dots.length) currentBanner = 0;
    
    dots[currentBanner].classList.add('active');
}

// Auto-rotate banner every 5 seconds
setInterval(() => {
    changeBanner(1);
}, 5000);

// Dot navigation
document.querySelectorAll('.dot').forEach((dot, index) => {
    dot.addEventListener('click', () => {
        document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        currentBanner = index;
    });
});

// Content slider scroll
function scrollContent(sectionId, direction) {
    const slider = document.getElementById(sectionId);
    const scrollAmount = 300;
    slider.scrollLeft += direction * scrollAmount;
}

// Smooth scroll for content sliders
document.querySelectorAll('.content-slider').forEach(slider => {
    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => {
        isDown = false;
    });

    slider.addEventListener('mouseup', () => {
        isDown = false;
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2;
        slider.scrollLeft = scrollLeft - walk;
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0,0,0,0.95)';
    } else {
        navbar.style.background = 'linear-gradient(to bottom, rgba(0,0,0,0.9), transparent)';
    }
});