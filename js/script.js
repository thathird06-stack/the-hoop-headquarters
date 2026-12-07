
/* =========================================================
   THE HOOP HEADQUARTERS
   JavaScript adapted from the professor's Finished Site
   ========================================================= */


/* =========================================================
   1. MOBILE MENU
   ========================================================= */

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#site-nav');

function setMenu(isOpen) {
    if (!menuButton || !menu) return;

    document.body.classList.toggle('menu-open', isOpen);

    menuButton.setAttribute(
        'aria-expanded',
        String(isOpen)
    );

    menuButton.setAttribute(
        'aria-label',
        isOpen ? 'Close menu' : 'Open menu'
    );
}

if (menuButton && menu) {

    // Open or close the menu when the button is clicked
    menuButton.addEventListener('click', () => {
        const isOpen =
            menuButton.getAttribute('aria-expanded') === 'true';

        setMenu(!isOpen);
    });

    // Close the menu when a navigation link is clicked
    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            setMenu(false);
        });
    });

    // Close the menu when Escape is pressed
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            setMenu(false);
        }
    });

    // Reset the menu when switching to desktop view
    window.matchMedia('(min-width: 768px)')
        .addEventListener('change', (event) => {
            if (event.matches) {
                setMenu(false);
            }
        });
}


/* =========================================================
   2. COLOR PICKER
   Adapted from the professor's original JavaScript.
   Runs only if a color picker exists on the page.
   ========================================================= */

const swatches = document.querySelectorAll('.swatch');
const tokenValue = document.querySelector('#token-value');

if (tokenValue) {

    swatches.forEach((swatch) => {

        swatch.addEventListener('click', () => {

            const color = swatch.dataset.color;

            document.documentElement.style.setProperty(
                '--color-accent',
                `var(${color})`
            );

            tokenValue.textContent = color;

            swatches.forEach((item) => {
                item.setAttribute(
                    'aria-pressed',
                    String(item === swatch)
                );
            });

        });

    });

}


/* =========================================================
   3. SCROLL ANIMATIONS
   Adapted from the professor's Finished Site.
   ========================================================= */

const playWhenSeen = document.querySelectorAll(
    '.code-cursor, .footer__wordmark'
);

if ('IntersectionObserver' in window) {

    const watcher = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add('in-view');

                watcher.unobserve(entry.target);

            }

        });

    }, { threshold: 0.5 });

    playWhenSeen.forEach((element) => {
        watcher.observe(element);
    });

}

/* =========================================================
   4. BOUNCING BASKETBALL CURSOR
   AI-assisted: ChatGPT (OpenAI), November 23, 2026.
   ========================================================= */

// Finds all three learning card buttons.
const cardButtons = document.querySelectorAll('.learning-card span');

// Creates a new element for the basketball.
const basketball = document.createElement('div');

// Connects the basketball to its CSS styling.
basketball.className = 'basketball-cursor';

// Places a basketball emoji inside the element.
basketball.textContent = '🏀';

// Hides the decorative ball from screen readers.
basketball.setAttribute('aria-hidden', 'true');

// Adds the basketball to the webpage.
document.body.appendChild(basketball);

// Applies the effect to each of the three buttons.
cardButtons.forEach((button) => {

    // Detects mouse movement over the button.
    button.addEventListener('mousemove', (event) => {

        // Keeps the normal cursor for reduced-motion users.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        // Hides the regular mouse cursor.
        button.style.cursor = 'none';

        // Displays the basketball.
        basketball.style.display = 'block';

        // Follows the horizontal mouse position.
        basketball.style.left = `${event.clientX - 14}px`;

        // Follows the vertical mouse position.
        basketball.style.top = `${event.clientY - 14}px`;

    });

    // Detects when the mouse leaves the button.
    button.addEventListener('mouseleave', () => {

        // Hides the basketball.
        basketball.style.display = 'none';

        // Restores the regular cursor.
        button.style.cursor = '';

    });

});
/* =========================================================
   5. LIGHT AND DARK MODE
   AI-assisted: ChatGPT (OpenAI), December 4, 2026.

   Prompt summary: Add a light and dark mode button
   that works on all five pages and remembers which
   mode the visitor selected.

   JavaScript creates the button, checks the system
   preference, switches themes, and saves the selected
   theme using localStorage.

   See citation 19 in citations.txt.
   ========================================================= */

// Creates the theme toggle button.
const themeButton = document.createElement('button');
themeButton.className = 'theme-toggle';
themeButton.type = 'button';

// Finds the website header.
const themeHeader = document.querySelector('.site-header__inner');

// Checks the user's saved theme and system preference.
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia(
    '(prefers-color-scheme: dark)'
).matches;

// Applies the selected theme.
function setTheme(theme) {
    document.documentElement.dataset.theme = theme;

    themeButton.textContent =
        theme === 'dark' ? 'Light Mode' : 'Dark Mode';
}

// Loads the preferred theme.
setTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

// Adds the button to the header.
if (themeHeader) {
    themeHeader.appendChild(themeButton);
}

// Switches themes when the button is clicked.
themeButton.addEventListener('click', () => {
    const currentTheme = document.documentElement.dataset.theme;

    const newTheme =
        currentTheme === 'dark' ? 'light' : 'dark';

    setTheme(newTheme);

    // Remembers the user's selection.
    localStorage.setItem('theme', newTheme);
});
