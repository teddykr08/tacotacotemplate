// Mobile menu toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.querySelector('.md\\:hidden button');
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu hidden md:hidden absolute left-0 right-0 bg-white shadow-lg p-4';
    
    const menuLinks = [
        { href: '#home', text: 'Home' },
        { href: '#about', text: 'About' },
        { href: '#gallery', text: 'Gallery' },
        { href: '#menu', text: 'Menu' },
        { href: '#contact', text: 'Contact' }
    ];
    
    menuLinks.forEach(link => {
        const a = document.createElement('a');
        a.href = link.href;
        a.textContent = link.text;
        a.className = 'block py-2 text-gray-700 hover:text-orange-600';
        mobileMenu.appendChild(a);
    });
    
    document.querySelector('nav').appendChild(mobileMenu);
    
    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });
    
    // Close mobile menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
    
    // Feather icons replacement
    feather.replace();
});

// Simple scroll effect for navigation items
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});