// Header scroll effect
const pageHeader = document.getElementById('pageHeader');
window.onscroll = function() {
    if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
        pageHeader.classList.add('bg-base-100-light/80', 'dark:bg-base-100-dark/80', 'backdrop-blur-md', 'shadow-lg');
        pageHeader.classList.remove('md:h-20');
        pageHeader.classList.add('md:h-16');
    } else {
        pageHeader.classList.remove('bg-base-100-light/80', 'dark:bg-base-100-dark/80', 'backdrop-blur-md', 'shadow-lg');
        pageHeader.classList.remove('md:h-16');
        pageHeader.classList.add('md:h-20');
    }
};

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const mobileMenu = document.getElementById('mobile-menu');
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenuIconOpen = document.getElementById('mobile-menu-icon-open');
        const mobileMenuIconClose = document.getElementById('mobile-menu-icon-close');

        // Close mobile menu if open
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            if (mobileMenuButton) {
                mobileMenuButton.setAttribute('aria-expanded', 'false');
            }
            if (mobileMenuIconOpen) {
                mobileMenuIconOpen.classList.remove('hidden');
                mobileMenuIconOpen.classList.add('block');
            }
            if (mobileMenuIconClose) {
                mobileMenuIconClose.classList.remove('block');
                mobileMenuIconClose.classList.add('hidden');
            }
        }
        
        if (targetId === '#') { // For logo or home link
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Calculate offset for sticky header if necessary
                const headerOffset = pageHeader ? pageHeader.offsetHeight : 0;
                const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - headerOffset - 10; // Extra 10px padding

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Mobile Menu Toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuIconOpen = document.getElementById('mobile-menu-icon-open');
const mobileMenuIconClose = document.getElementById('mobile-menu-icon-close');

if (mobileMenuButton && mobileMenu && mobileMenuIconOpen && mobileMenuIconClose) {
    mobileMenuButton.addEventListener('click', () => {
        const isExpanded = mobileMenuButton.getAttribute('aria-expanded') === 'true' || false;
        mobileMenuButton.setAttribute('aria-expanded', !isExpanded);
        mobileMenu.classList.toggle('hidden');
        mobileMenuIconOpen.classList.toggle('hidden');
        mobileMenuIconOpen.classList.toggle('block'); // These might need adjustment based on initial state
        mobileMenuIconClose.classList.toggle('block');
        mobileMenuIconClose.classList.toggle('hidden');
    });
}

// Theme Toggle
const themeToggleDesktop = document.getElementById('theme-toggle-desktop');
const themeToggleMobile = document.getElementById('theme-toggle-mobile');
const sunIconDesktop = document.getElementById('theme-icon-sun-desktop');
const moonIconDesktop = document.getElementById('theme-icon-moon-desktop');
const sunIconMobile = document.getElementById('theme-icon-sun-mobile');
const moonIconMobile = document.getElementById('theme-icon-moon-mobile');

const applyTheme = (theme) => {
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
        if(sunIconDesktop) sunIconDesktop.classList.remove('hidden');
        if(moonIconDesktop) moonIconDesktop.classList.add('hidden');
        if(sunIconMobile) sunIconMobile.classList.remove('hidden');
        if(moonIconMobile) moonIconMobile.classList.add('hidden');
    } else {
        document.documentElement.classList.remove('dark');
        if(sunIconDesktop) sunIconDesktop.classList.add('hidden');
        if(moonIconDesktop) moonIconDesktop.classList.remove('hidden');
        if(sunIconMobile) sunIconMobile.classList.add('hidden');
        if(moonIconMobile) moonIconMobile.classList.remove('hidden');
    }
};

const toggleTheme = () => {
    const currentTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
};

if (themeToggleDesktop && themeToggleMobile && sunIconDesktop && moonIconDesktop && sunIconMobile && moonIconMobile) {
    themeToggleDesktop.addEventListener('click', toggleTheme);
    themeToggleMobile.addEventListener('click', toggleTheme);

    // Apply initial theme
    const initialTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(initialTheme);
}

// Set current year in footer
const currentYearElement = document.getElementById('currentYear');
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

// "Why Us" Card Data and Injection (Now "Benefits")
const whyUsFeatures = [
    { title: "Professional Image", description: "A custom subdomain elevates your portfolio beyond generic free URLs, creating a more professional impression.", iconPath: "M12 14l9-5-9-5-9 5 9 5z m0 0v5m0-5l9 5m-9-5l-9 5" },
    { title: "Easy to Share & Remember", description: "A short, memorable URL is perfect for resumes, business cards, and networking.", iconPath: "M13 10V3L4 14h7v7l9-11h-7z" },
    { title: "Student Budget Friendly", description: "Affordable one-time fee of just ₹49. No hidden fees, no recurring costs.", iconPath: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" },
    { title: "Build Credibility", description: "Showcases your commitment and seriousness about your web presence and projects.", iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
    { title: "Simple Setup", description: "Easily point your subdomain to GitHub Pages, Netlify, Vercel, or other hosting providers.", iconPath: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" },
    { title: "Future Proof", description: "Own your digital address. As you grow, your portfolio link remains consistent and professional.", iconPath: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" }
];

const whyUsContainer = document.getElementById('why-us-cards');
if (whyUsContainer) {
    whyUsContainer.innerHTML = ''; // Clear existing cards if any
    whyUsFeatures.forEach((feature, index) => {
        const cardHTML = `
            <div class="glass-card bg-base-100-light/70 dark:bg-base-300-dark/70 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col items-center text-center animate-fadeInUp" style="animation-delay: ${index * 0.1 + 0.1}s;">
                <div class="p-3 rounded-full bg-primary-light/20 dark:bg-primary-dark/20 mb-4 inline-block">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-primary-light dark:text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="${feature.iconPath}" />
                    </svg>
                </div>
                <h3 class="text-xl font-semibold mb-2 text-neutral-light dark:text-neutral-dark">${feature.title}</h3>
                <p class="text-neutral-light-soft dark:text-neutral-dark-soft text-sm leading-relaxed">${feature.description}</p>
            </div>
        `;
        whyUsContainer.innerHTML += cardHTML;
    });
}

// "How It Works" Card Data and Injection
const howItWorksStepsData = [
    { number: 1, title: "Submit Request", description: "Fill out the quick form with your desired subdomain name.", iconPath: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" },
    { number: 2, title: "Make Payment", description: "Complete the ₹49 payment via UPI. Details provided after form submission.", iconPath: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
    { number: 3, title: "Get Confirmation", description: "Receive an email once your subdomain is live (24-72 hours).", iconPath: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
    { number: 4, title: "Go Live!", description: "Point your subdomain to your hosting (GitHub Pages, Netlify, etc.). We\'ll guide you!", iconPath: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" }
];
const howItWorksContainer = document.getElementById('how-it-works-steps');
if (howItWorksContainer) {
    howItWorksContainer.innerHTML = ''; // Clear existing steps
    howItWorksStepsData.forEach((step, index) => {
        const stepHTML = `
            <div class="glass-card bg-base-100-light/70 dark:bg-base-300-dark/70 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 text-center animate-fadeInUp" style="animation-delay: ${index * 0.1 + 0.1}s;">
                <div class="relative mb-4 pt-8">
                    <div class="absolute -top-0 left-1/2 -translate-x-1/2 flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br from-primary-light to-secondary-light dark:from-primary-dark dark:to-secondary-dark text-white font-bold text-xl shadow-md">
                        ${step.number}
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-primary-light dark:text-primary-dark mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="${step.iconPath}" />
                    </svg>
                </div>
                <h3 class="text-lg font-semibold mb-2 text-neutral-light dark:text-neutral-dark">${step.title}</h3>
                <p class="text-neutral-light-soft dark:text-neutral-dark-soft text-xs leading-relaxed">${step.description}</p>
            </div>
        `;
        howItWorksContainer.innerHTML += stepHTML;
    });
}

// Intersection Observer for animations
const animatedElements = document.querySelectorAll('.animate-fadeInUp, .animate-zoomIn');
if (animatedElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('start-animation'); // Ensure your CSS uses this class to trigger/play animations
                // observer.unobserve(entry.target); // Optional: stop observing after animation starts
            }
        });
    }, { threshold: 0.1 }); // Adjust threshold as needed

    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Form Submission Handling
const form = document.getElementById('subdomainRequestForm');
const formStatus = document.getElementById('form-submission-status');

if (form) {
    form.addEventListener('submit', async function(event) {
        event.preventDefault();
        const formData = new FormData(form);
        
        formStatus.innerHTML = '<p class="text-center text-neutral-light dark:text-neutral-dark">Submitting...</p>';
        formStatus.classList.remove('hidden');

        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                formStatus.innerHTML = '<div class="bg-green-100 dark:bg-green-900 border border-green-400 dark:border-green-600 text-green-700 dark:text-green-300 px-4 py-3 rounded-lg relative text-center" role="alert"><strong class="font-bold">Success!</strong><span class="block sm:inline"> Your request has been submitted. We will get back to you soon.</span></div>';
                form.reset(); // Clear the form
                // Optional: Add a class to trigger a success animation on the status message
                formStatus.querySelector('div').classList.add('animate-zoomIn'); 
            } else {
                // Handle server errors from Formspree (e.g., validation errors)
                const data = await response.json();
                if (Object.hasOwn(data, 'errors')) {
                    formStatus.innerHTML = `<div class="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg relative text-center" role="alert"><strong class="font-bold">Error!</strong><span class="block sm:inline"> ${data.errors.map(error => error.message).join(", ")}</span></div>`;
                } else {
                    formStatus.innerHTML = '<div class="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg relative text-center" role="alert"><strong class="font-bold">Error!</strong><span class="block sm:inline"> Oops! There was a problem submitting your form. Please try again.</span></div>';
                }
            }
        } catch (error) {
            // Handle network errors
            formStatus.innerHTML = '<div class="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg relative text-center" role="alert"><strong class="font-bold">Error!</strong><span class="block sm:inline"> Oops! There was a network problem. Please check your connection and try again.</span></div>';
        }
        // Make status message visible for a few seconds then hide, or let user close it
        // setTimeout(() => { formStatus.classList.add('hidden'); formStatus.innerHTML = ''; }, 7000); 
    });
}
