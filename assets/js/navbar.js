// Function to update navbar for journalist
function showJournalistNavbar() {
    document.querySelectorAll('.journalist-only').forEach(link => link.classList.remove('d-none'));
    document.querySelectorAll('.guest-only').forEach(link => link.classList.add('d-none'));
    document.querySelectorAll('.auth-only').forEach(link => link.classList.remove('d-none'));
}

// Function to update navbar for guest
function showGuestNavbar() {
    document.querySelectorAll('.journalist-only').forEach(link => link.classList.add('d-none'));
    document.querySelectorAll('.guest-only').forEach(link => link.classList.remove('d-none'));
    document.querySelectorAll('.auth-only').forEach(link => link.classList.add('d-none'));
}

// Simulate login as journalist
function simulateJournalistLogin() {
    localStorage.setItem('loggedIn', 'journalist'); // persist login
    showJournalistNavbar();
    alert("You are now logged in as Journalist!");
}

// Logout
function logout() {
    localStorage.removeItem('loggedIn'); // remove persisted login
    showGuestNavbar();
    alert("Logged out!");
}

// Attach click events to Login/Register links
document.querySelectorAll('.guest-only a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        simulateJournalistLogin();
    });
});

// On page load, check login state
window.addEventListener('DOMContentLoaded', () => {
    const loggedIn = localStorage.getItem('loggedIn');
    if (loggedIn === 'journalist') {
        showJournalistNavbar();
    } else {
        showGuestNavbar();
    }
});
