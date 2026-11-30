// =========================================================
// Nightsky Works — 메인 페이지 스크립트
// =========================================================

// 별 생성 (히어로 영역에만, 적고 은은하게)
function createStars() {
    const container = document.getElementById('stars');
    if (!container) return;

    const count = window.innerWidth < 640 ? 40 : 80;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        const size = Math.random() < 0.85 ? 1 : 2;
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 85 + '%';
        star.style.width = star.style.height = size + 'px';
        star.style.animationDelay = (Math.random() * 5).toFixed(2) + 's';
        star.style.animationDuration = (4 + Math.random() * 4).toFixed(2) + 's';
        fragment.appendChild(star);
    }
    container.appendChild(fragment);
}

// 유성: 몇 초에 한 번씩 무작위 위치·각도로 떨어짐
function initMeteors() {
    const sky = document.getElementById('stars');
    const hero = document.getElementById('home');
    if (!sky || !hero) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rand = (min, max) => min + Math.random() * (max - min);

    function launch() {
        const meteor = document.createElement('div');
        meteor.className = 'meteor';
        meteor.style.left = rand(30, 100) + '%';
        meteor.style.top = rand(0, 45) + '%';
        meteor.style.setProperty('--angle', rand(-40, -20).toFixed(1) + 'deg');
        meteor.style.setProperty('--dist', Math.round(rand(240, 420)) + 'px');
        meteor.style.animationDuration = rand(0.9, 1.4).toFixed(2) + 's';
        meteor.addEventListener('animationend', () => meteor.remove());
        sky.appendChild(meteor);
    }

    function schedule(delay) {
        setTimeout(() => {
            // 탭이 숨겨졌거나 첫 화면을 지나 내려갔으면 쉬기
            if (!document.hidden && window.scrollY < hero.offsetHeight) launch();
            schedule(rand(4000, 10000));
        }, delay);
    }

    schedule(rand(1500, 3500));
}

// 스크롤 등장 애니메이션
function initReveal() {
    const elements = document.querySelectorAll('.fade-in');

    if (!('IntersectionObserver' in window)) {
        elements.forEach(el => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.05 });

    elements.forEach(el => observer.observe(el));
}

// 헤더: 스크롤하면 배경 표시, 첫 화면을 지나면 밝은 헤더로 전환
function initHeader() {
    const header = document.getElementById('header');
    const hero = document.getElementById('home');
    if (!header) return;

    const update = () => {
        const pastHero = hero ? window.scrollY > hero.offsetHeight - header.offsetHeight : false;
        header.classList.toggle('scrolled', window.scrollY > 24 && !pastHero);
        header.classList.toggle('light', pastHero);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
}

// 언어 전환 (선택한 언어는 다음 방문에도 유지)
let currentLang = 'ko';

function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    const btn = document.getElementById('langBtn');
    if (btn) btn.textContent = lang === 'ko' ? 'EN' : '한국어';

    document.querySelectorAll('[data-ko]').forEach(el => {
        const text = el.getAttribute('data-' + lang);
        if (!text) return;
        if (text.includes('<br>')) {
            el.innerHTML = text;
        } else {
            el.textContent = text;
        }
    });

    try { localStorage.setItem('lang', lang); } catch (e) { /* 저장 불가 환경 무시 */ }
}

function toggleLang() {
    applyLang(currentLang === 'ko' ? 'en' : 'ko');
}

function initLang() {
    const btn = document.getElementById('langBtn');
    if (btn) btn.addEventListener('click', toggleLang);

    let saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) { /* 무시 */ }
    if (saved === 'en') applyLang('en');
}

document.addEventListener('DOMContentLoaded', () => {
    createStars();
    initMeteors();
    initReveal();
    initHeader();
    initLang();
});
