
// ===== MOBILE NAVIGATION =====

const menu = document.getElementById('menu');
const links = document.getElementById('links');

menu.addEventListener('click', () => {

    links.classList.toggle('open');

    if (links.classList.contains('open')) {
        menu.textContent = '✕';
    } else {
        menu.textContent = '☰';
    }

});

// Close menu after clicking a navigation link

links.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

        links.classList.remove('open');
        menu.textContent = '☰';

    });

});


// ===== CONTACT FORM =====

document.getElementById('form').addEventListener('submit', function(e) {

    e.preventDefault();

    const name = document.getElementById('name').value.trim();

    const email = document.getElementById('email').value.trim();

    const message = document.getElementById('message').value.trim();

    // Replace this with your real email address
    const recipient = 'your.email@example.com';

    if (recipient === 'your.email@example.com') {

        document.getElementById('status').textContent =
        'Please add your real email address in script.js before using this form.';

        return;

    }

    const subject = encodeURIComponent(
        'Portfolio Message from ' + name
    );

    const body = encodeURIComponent(
        message + '\nReply to: ' + email
    );

    // Open the visitor's email application
    window.location.href =
        `mailto:${recipient}?subject=${subject}&body=${body}`;

});
