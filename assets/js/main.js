/**
 * Kyiv: progressive enhancement for the mobile menu and the newsletter form.
 * Colours are pure CSS (color-mix on --ghost-accent-color); no JavaScript needed.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initMembershipForm('membership-form', 'form-error', 'form-success', 'form-loading');
});

/**
 * Mobile navigation toggle. Escape closes the menu and returns focus to the button.
 */
function initMobileNav() {
  const toggleButton = document.querySelector('[data-collapse-toggle]');
  const navMenu = document.getElementById('navbar-cta');

  if (!toggleButton || !navMenu) {
    return;
  }

  const setOpen = (open) => {
    toggleButton.setAttribute('aria-expanded', String(open));
    navMenu.classList.toggle('hidden', !open);
  };

  toggleButton.addEventListener('click', () => {
    setOpen(toggleButton.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleButton.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggleButton.focus();
    }
  });
}

/**
 * Show Ghost's loading, success and error states on a members form.
 * @param {string} formId - ID of the membership form
 * @param {string} errorId - ID of the error message element
 * @param {string} successId - ID of the success message element
 * @param {string} loadingId - ID of the loading message element
 */
function initMembershipForm(formId, errorId, successId, loadingId) {
  const membershipForm = document.getElementById(formId);
  const formError = document.getElementById(errorId);
  const formSuccess = document.getElementById(successId);
  const loading = document.getElementById(loadingId);

  if (!membershipForm || !formError || !formSuccess || !loading) {
    return;
  }

  function updateFormMessages() {
    formError.classList.toggle('hidden', !membershipForm.classList.contains('error'));
    formSuccess.classList.toggle('hidden', !membershipForm.classList.contains('success'));
  }

  updateFormMessages();

  membershipForm.addEventListener('submit', () => {
    loading.classList.remove('hidden');
    // Ghost sets the form's classes after its request finishes
    setTimeout(() => {
      updateFormMessages();
      loading.classList.add('hidden');
    }, 1000);
  });
}
