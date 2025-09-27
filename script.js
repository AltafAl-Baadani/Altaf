const menuIcon = document.getElementById('menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active-menu');
});


const form = document.getElementById('contact-form');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    let isValid = true;

    if (document.getElementById('name').value.trim() === '') {
        alert('Name is required');
        isValid = false;
    }

    if (document.getElementById('email').value.trim() === '') {
        alert('Email is required');
        isValid = false;
    }

    if (document.getElementById('number').value.trim() === '') {
        alert('Phone number is required');
        isValid = false;
    }

    if (document.getElementById('subject').value.trim() === '') {
        alert('Subject is required');
        isValid = false;
    }

    if (document.getElementById('message').value.trim() === '') {
        alert('Message is required');
        isValid = false;
    }

    if (isValid) {
        alert('Form submitted successfully!');
        form.reset();
    }
});

