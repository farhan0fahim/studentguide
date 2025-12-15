document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Load saved theme preference from local storage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme && savedTheme === 'alternate') {
        body.classList.add('theme-alternate');
        themeToggle.textContent = 'Switch to Yellow/Purple';
    } else {
        // Default theme is Yellow/Purple
        themeToggle.textContent = 'Switch to Electric Blue';
    }

    // Event listener for the button click
    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('theme-alternate')) {
            // Switch to default theme (Yellow/Purple)
            body.classList.remove('theme-alternate');
            localStorage.setItem('theme', 'default');
            themeToggle.textContent = 'Switch to Electric Blue';
        } else {
            // Switch to Alternate theme (Electric Blue)
            body.classList.add('theme-alternate');
            localStorage.setItem('theme', 'alternate');
            themeToggle.textContent = 'Switch to Yellow/Purple';
        }
    });
});