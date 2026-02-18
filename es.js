// Select elements using querySelector (ES6)
const projectCard = document.querySelector('.project-card');
const contentArea = document.querySelector('.contact-body');
const header = document.querySelector('main-header');

// 1. Mouse Click: Open a simple alert or log
projectCard.addEventListener('click', () => {
    console.log('Project details requested!');
});

// 2. Double Click: Toggle a "zoom" or expanded state
projectCard.addEventListener('dblclick', (e) => {
    e.currentTarget.classList.toggle('zoomed');
    alert('Double-clicked to zoom in on project details!');
});

// 3. Mouse Hover (mouseover / mouseout): Visual feedback
projectCard.addEventListener('mouseover', (e) => {
    e.currentTarget.style.backgroundColor = '#e0f7fa';
});

projectCard.addEventListener('mouseout', (e) => {
    e.currentTarget.style.backgroundColor = '#fff';
});

// 4. Keyboard Events: Global navigation or theme toggling
window.addEventListener('keydown', (event) => {
    if (event.key === 't') {
        document.body.classList.toggle('dark-theme');
        console.log('Theme toggled');
    }
});