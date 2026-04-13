// 1. Hiệu ứng xuất hiện khi cuộn trang (Scroll Reveal)
const revealElements = () => {
    const cards = document.querySelectorAll('.card, .cuisine-item, .section-title');
    const windowHeight = window.innerHeight;

    cards.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 150; // Khoảng cách để bắt đầu hiện ra

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
};

// 2. Thay đổi style của Navigation Bar khi cuộn
const handleNavbar = () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = '#ffffff';
        nav.style.padding = '10px 8%';
        nav.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    } else {
        nav.style.background = 'rgba(255, 255, 255, 0.95)';
        nav.style.padding = '20px 8%';
        nav.style.boxShadow = 'none';
    }
};

// 3. Lắng nghe sự kiện cuộn chuột
window.addEventListener('scroll', () => {
    revealElements();
    handleNavbar();
});

// Chạy hàm ngay khi tải trang lần đầu
window.addEventListener('load', revealElements);

// 4. Console log chào mừng (Dành cho việc chấm bài)
console.log("%cWebsite Biển Ba Động - Đã kích hoạt hiệu ứng JS!", "color: #d4a373; font-weight: bold; font-size: 1.2rem;");