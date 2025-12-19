// 상단 이동 버튼 기능
const scrollToTopBtn = document.getElementById('scrollToTop');

// 스크롤 이벤트 감지
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

// 버튼 클릭 시 상단으로 부드럽게 이동
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// 로고 클릭 시 처리
const logo = document.querySelector('.logo');
logo.addEventListener('click', (e) => {
    // board.html에서는 index.html로 이동
    if (window.location.pathname.includes('board.html')) {
        // 기본 링크 동작 허용
        return;
    }
    // index.html에서는 상단으로 스크롤
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// 모바일 메뉴 토글 기능
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const nav = document.querySelector('nav');
const navLinks = document.querySelectorAll('nav a');

mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    nav.classList.toggle('active');
});

// 메뉴 링크 클릭 시 메뉴 닫기
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        nav.classList.remove('active');
    });
});

// 메뉴 외부 클릭 시 메뉴 닫기
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
        mobileMenuToggle.classList.remove('active');
        nav.classList.remove('active');
    }
});
