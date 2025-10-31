// --- 1. Project Modal Logic ---

// Get the modal DOM element once
const projectModalElement = document.getElementById('projectModal');

// Ensure Bootstrap is available before trying to instantiate Modal
if (typeof bootstrap !== 'undefined' && projectModalElement) {
    // Instantiate the Bootstrap Modal object
    const projectModal = new bootstrap.Modal(projectModalElement);

    // Get the inner elements for content injection
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalTech = document.getElementById('modal-tech');
    // NEW: Get the element where the links will be placed
    const modalLinks = document.getElementById('modal-links'); 

    /**
     * Shows project details in a Bootstrap modal.
     * This function is called from the onclick attributes on the project cards in index.html.
     * @param {string} title - The title of the project.
     * @param {string} description - The full description of the project.
     * @param {string} technologies - Comma-separated list of technologies used.
     * @param {string} githubLink - The URL for the GitHub repository.
     * @param {string} liveLink - The URL for the live demo.
     */
    window.showProjectDetails = function(title, description, technologies, githubLink, liveLink) {
        // 1. Inject content
        modalTitle.textContent = title;
        modalDescription.innerHTML = description;
        
        // 2. Clear previous tech tags and add new ones
        modalTech.innerHTML = '';
        technologies.split(', ').forEach(tech => {
            const span = document.createElement('span');
            // Using your existing badge classes for consistent styling
            span.className = 'badge rounded-pill bg-primary bg-opacity-50 border border-primary me-2 mb-1'; 
            span.textContent = tech;
            modalTech.appendChild(span);
        });
        
        // 3. Generate Link Buttons (NEW LOGIC)
        let linkButtonsHTML = '';
        
        if (liveLink) {
            linkButtonsHTML += `<a href="${liveLink}" target="_blank" class="btn btn-primary me-2 mb-2">🚀 View Live Demo</a>`;
        }
        
        if (githubLink) {
            linkButtonsHTML += `<a href="${githubLink}" target="_blank" class="btn btn-dark mb-2">💾 GitHub Repo</a>`;
        }

        // Inject the buttons into the links container
        modalLinks.innerHTML = linkButtonsHTML;
        
        // 4. Show the modal using the Bootstrap JS API
        projectModal.show();
    }
} else {
    // Log an error if Bootstrap didn't load correctly (important for debugging)
    console.error("Bootstrap library or projectModalElement is not loaded. Modal functionality will not work.");
}


// --- 2. Simple Form Submission Handling (Simulated) ---
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Disable button and show loading state
        const submitButton = contactForm.querySelector('button');
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        // Simulate server response delay
        setTimeout(() => {
            contactForm.reset();
            submitButton.textContent = 'Send Message';
            submitButton.disabled = false;
            
            // Show success status
            formStatus.textContent = 'Thank you! Your message has been sent (simulated).';
            formStatus.classList.remove('d-none'); 
            
            // Hide status message after 5 seconds
            setTimeout(() => {
                formStatus.classList.add('d-none');
            }, 5000);

        }, 2000);
    });
}