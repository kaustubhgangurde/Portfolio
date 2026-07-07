document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor Logic
    const cursor = document.getElementById('custom-cursor');
    const links = document.querySelectorAll('a, button, .pcb-card, .link-hover');

    // Hide default cursor on body (done in CSS)
    
    // Update cursor position
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Handle cursor hover states
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.classList.add('hover-active');
        });
        
        link.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover-active');
        });
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
    });
    
    // Dynamic year in footer just in case
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
