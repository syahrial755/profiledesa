// script.js
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    
    if (btn && menu) {
        btn.onclick = () => {
            menu.classList.toggle('hidden');
            // Animasi ganti ikon (fa-bars ke fa-times)
            const icon = btn.querySelector('i');
            if(icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        };
    }
}

function highlightActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('text-emerald-200', 'font-bold');
            // Tambah garis bawah hanya di desktop
            if (window.innerWidth >= 768) {
                link.classList.add('border-b-2', 'border-emerald-200');
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    highlightActiveLink();
});