/**
 * Modal Handler
 * Manages opening, closing, and interaction of project modals
 */

document.addEventListener('DOMContentLoaded', function () {
    // Get all project cards and modals
    const projectCards = document.querySelectorAll('.project-card');
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal__close');

    // Open modal on card click
    projectCards.forEach((card) => {
        card.addEventListener('click', function () {
            const modalId = this.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent body scroll
            }
        });
    });

    // Close modal on close button click
    closeButtons.forEach((button) => {
        button.addEventListener('click', function (e) {
            e.stopPropagation();
            const modal = this.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto'; // Restore body scroll
            }
        });
    });

    // Close modal on overlay click (outside the content)
    modals.forEach((modal) => {
        modal.addEventListener('click', function (e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.style.overflow = 'auto'; // Restore body scroll
            }
        });
    });

    // Close modal on Escape key press
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            modals.forEach((modal) => {
                if (modal.classList.contains('active')) {
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto'; // Restore body scroll
                }
            });
        }
    });
});
