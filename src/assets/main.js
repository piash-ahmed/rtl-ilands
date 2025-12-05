$(document).ready(function () {

    // accordion js

    document.querySelectorAll('.accordion').forEach((accordion) => {
        const header = accordion.querySelector('.accordion-header');
        const body = accordion.querySelector('.accordion-body');
        const icon = accordion.querySelector('.accordion-icon');

        header.addEventListener('click', () => {
            const isOpen = body.style.maxHeight;

            // Close all
            document.querySelectorAll('.accordion-body').forEach((b) => b.style.maxHeight = null);
            document.querySelectorAll('.accordion-icon').forEach((i) => i.classList.remove('rotate-180'));
            document.querySelectorAll('.accordion-header').forEach((h) => h.classList.remove('accordion-trigger'));

            // Toggle clicked one
            if (!isOpen) {
                body.style.maxHeight = body.scrollHeight + 'px';
                icon.classList.add('rotate-180');
                header.classList.add('accordion-trigger'); // ✅ add trigger class
            }
        });
    });

    // accordion js



    // offcanva js

    const openMenu = document.getElementById('openMenu');
    const closeMenu = document.getElementById('closeMenu');
    const offcanvas = document.getElementById('offcanvas');
    const backdrop = document.getElementById('backdrop');
    const dropdownToggle = document.getElementById('dropdownToggle');
    const dropdownMenu = document.getElementById('dropdownMenu');
    const dropdownIcon = document.getElementById('dropdownIcon');

    // Open Menu
    openMenu.addEventListener('click', () => {
        offcanvas.classList.remove('-translate-x-full');
        backdrop.classList.remove('opacity-0', 'pointer-events-none');
        document.body.classList.add('overflow-hidden');
    });

    // Close Menu
    const closeOffcanvas = () => {
        offcanvas.classList.add('-translate-x-full');
        backdrop.classList.add('opacity-0', 'pointer-events-none');
        document.body.classList.remove('overflow-hidden');
    };

    closeMenu.addEventListener('click', closeOffcanvas);
    backdrop.addEventListener('click', closeOffcanvas);

    // Dropdown Toggle
    dropdownToggle.addEventListener('click', () => {
        dropdownMenu.classList.toggle('hidden');
        dropdownIcon.classList.toggle('rotate-180');
    });

    // offcanva js



    // aos animation js

    AOS.init({
        disable: false,
        startEvent: 'DOMContentLoaded',
        initClassName: 'aos-init',
        animatedClassName: 'aos-animate',
        useClassNames: false,
        disableMutationObserver: false,
        debounceDelay: 50,
        throttleDelay: 99,
        offset: 120,
        delay: 0,
        duration: 1500,
        easing: 'ease',
        once: true,
        mirror: false,
        anchorPlacement: 'top-bottom'
    });

    // aos animation js

})