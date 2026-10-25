/**
 * Aanchal: Form Validation and Simulation Handlers
 */

document.addEventListener('DOMContentLoaded', () => {
  initPartnerForm();
  initContactForm();
});

/**
 * NGO & Community Partner Expression of Interest (EOI) Form
 */
function initPartnerForm() {
  const form = document.getElementById('partnerEoiForm');
  if (!form) return;

  const resultContainer = document.getElementById('partnerFormResult');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Fields
    const orgName = document.getElementById('orgName');
    const orgType = document.getElementById('orgType');
    const city = document.getElementById('orgCity');
    const purpose = document.getElementById('orgPurpose');
    const contactName = document.getElementById('contactName');
    const contactEmail = document.getElementById('contactEmail');
    const contactPhone = document.getElementById('contactPhone');
    const orgWebsite = document.getElementById('orgWebsite');
    const details = document.getElementById('orgDetails');
    const disclaimerAgree = document.getElementById('disclaimerAgree');

    // Validation rules
    if (!orgName.value.trim()) {
      showError(orgName, 'Please enter your organisation or group name.');
      isValid = false;
    } else {
      clearError(orgName);
    }

    if (!orgType.value) {
      showError(orgType, 'Please select your group or organisation type.');
      isValid = false;
    } else {
      clearError(orgType);
    }

    if (!city.value.trim()) {
      showError(city, 'Please indicate your city or primary operating area.');
      isValid = false;
    } else {
      clearError(city);
    }

    if (!contactName.value.trim()) {
      showError(contactName, 'Please provide the coordinator or contact person name.');
      isValid = false;
    } else {
      clearError(contactName);
    }

    if (!isValidEmail(contactEmail.value.trim())) {
      showError(contactEmail, 'Please provide a valid official email address.');
      isValid = false;
    } else {
      clearError(contactEmail);
    }

    if (!disclaimerAgree.checked) {
      showError(disclaimerAgree, 'You must acknowledge that this is an enquiry submission, not an established partnership.');
      isValid = false;
    } else {
      clearError(disclaimerAgree);
    }

    if (!isValid) {
      if (window.showToast) {
        window.showToast('Please fix the highlighted fields in the form.');
      }
      return;
    }

    // Generate unique mock enquiry tracking ID
    const refCode = 'AAN-EOI-' + Math.floor(100000 + Math.random() * 900000);
    const dateSubmitted = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    // Simulated Submission Success State
    form.style.display = 'none';
    if (resultContainer) {
      resultContainer.style.display = 'block';
      resultContainer.innerHTML = `
        <div style="background: var(--bg-surface); border: 2px solid var(--color-forest); border-radius: var(--radius-lg); padding: 2.5rem; text-align: center;">
          <div style="width: 60px; height: 60px; border-radius: 50%; background: var(--badge-public-bg); color: var(--badge-public-text); display: inline-flex; align-items: center; justify-content: center; margin-bottom: 1.25rem;">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <h3 style="font-family: var(--font-serif); font-size: 1.85rem; color: var(--color-forest); margin-bottom: 0.5rem;">
            Expression of Interest Received
          </h3>
          <p style="color: var(--text-secondary); max-width: 540px; margin: 0 auto 1.5rem; line-height: 1.6;">
            Thank you, <strong>${escapeHtml(contactName.value)}</strong> from <strong>${escapeHtml(orgName.value)}</strong>.
            Your enquiry has been logged in the prototype verification queue.
          </p>

          <div style="background: var(--color-ivory-light); border: 1px dashed var(--border-color); border-radius: var(--radius-md); padding: 1.25rem; max-width: 480px; margin: 0 auto 1.75rem; text-align: left; font-size: 0.9rem;">
            <p><strong>Tracking Reference:</strong> <span style="font-family: monospace; color: var(--color-forest); font-weight: 700;">${refCode}</span></p>
            <p><strong>Logged At:</strong> ${dateSubmitted}</p>
            <p><strong>Organisation Type:</strong> ${escapeHtml(orgType.options[orgType.selectedIndex].text)}</p>
            <p><strong>City / Region:</strong> ${escapeHtml(city.value)}</p>
            <p style="margin-top: 0.5rem; font-size: 0.82rem; color: var(--text-muted); border-top: 1px solid var(--border-color); padding-top: 0.5rem;">
              <em>Note: As an independent awareness initiative in prototype testing, submissions are reviewed manually by student volunteers to verify public charity credentials.</em>
            </p>
          </div>

          <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <button class="btn btn-secondary btn-sm" id="resetPartnerFormBtn">Submit Another Enquiry</button>
            <a href="find-initiatives.html" class="btn btn-primary btn-sm">Explore Existing Directory</a>
          </div>
        </div>
      `;

      const resetBtn = document.getElementById('resetPartnerFormBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          form.reset();
          form.style.display = 'block';
          resultContainer.style.display = 'none';
        });
      }

      if (window.showToast) {
        window.showToast('Enquiry simulated successfully!');
      }
    }
  });
}

/**
 * General Contact Form on About & Contact page
 */
function initContactForm() {
  const form = document.getElementById('generalContactForm');
  if (!form) return;

  const resultContainer = document.getElementById('contactFormResult');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const name = document.getElementById('contactFullName');
    const email = document.getElementById('contactSenderEmail');
    const subject = document.getElementById('contactSubject');
    const message = document.getElementById('contactMessage');

    if (!name.value.trim()) {
      showError(name, 'Please enter your name.');
      isValid = false;
    } else {
      clearError(name);
    }

    if (!isValidEmail(email.value.trim())) {
      showError(email, 'Please enter a valid email address.');
      isValid = false;
    } else {
      clearError(email);
    }

    if (!message.value.trim() || message.value.trim().length < 15) {
      showError(message, 'Please share your thoughts or enquiry (minimum 15 characters).');
      isValid = false;
    } else {
      clearError(message);
    }

    if (!isValid) return;

    const refCode = 'AAN-MSG-' + Math.floor(100000 + Math.random() * 900000);

    form.style.display = 'none';
    if (resultContainer) {
      resultContainer.style.display = 'block';
      resultContainer.innerHTML = `
        <div style="background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 2rem; text-align: center;">
          <h3 style="font-family: var(--font-serif); font-size: 1.6rem; color: var(--color-forest); margin-bottom: 0.5rem;">
            Message Sent to Aanchal Student Team
          </h3>
          <p style="color: var(--text-secondary); font-size: 0.95rem; max-width: 480px; margin: 0 auto 1.25rem;">
            Thank you for reaching out, <strong>${escapeHtml(name.value)}</strong>. Your enquiry ticket is <strong>${refCode}</strong>.
            Because this is an independent student project, replies are processed during weekly volunteer desk hours.
          </p>
          <button class="btn btn-secondary btn-sm" id="resetContactFormBtn">Send Another Message</button>
        </div>
      `;

      const resetBtn = document.getElementById('resetContactFormBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          form.reset();
          form.style.display = 'block';
          resultContainer.style.display = 'none';
        });
      }
    }
    if (window.showToast) {
      window.showToast('Message submitted (simulated prototype)');
    }
  });
}

function showError(field, message) {
  field.classList.add('is-invalid');
  const errorEl = field.parentElement.querySelector('.error-message');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add('visible');
  }
}

function clearError(field) {
  field.classList.remove('is-invalid');
  const errorEl = field.parentElement.querySelector('.error-message');
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.classList.remove('visible');
  }
}

function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
