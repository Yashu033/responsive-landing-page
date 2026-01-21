window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    const sections = ['home', 'about', 'services', 'contact'];
    let current = '';
    const scrollY = window.scrollY;
    const navbarHeight = navbar.offsetHeight;

    sections.forEach(sectionId => {
        const element = document.getElementById(sectionId);
        const top = element.offsetTop - navbarHeight;
        const bottom = top + element.offsetHeight;
        if (scrollY >= top && scrollY < bottom) {
            current = sectionId;
        }
    });

    // remove all section classes
    sections.forEach(sectionId => navbar.classList.remove(sectionId));

    if (current) {
        navbar.classList.add(current);
    }

    console.log('Current section:', current, 'ScrollY:', scrollY);
});