/**
 * Aanchal: Clothing Drive Toolkit & Interactive Checklist Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  initChecklist();
  initTemplateTabs();
  initCopyButtons();
});

/**
 * Interactive Checklist with LocalStorage Persistence & Print
 */
function initChecklist() {
  const checkboxes = document.querySelectorAll('.checklist-checkbox');
  const progressBar = document.getElementById('checklistProgress');
  const progressText = document.getElementById('progressText');
  const resetBtn = document.getElementById('resetChecklistBtn');
  const printBtn = document.getElementById('printChecklistBtn');

  if (!checkboxes.length) return;

  const STORAGE_KEY = 'aanchal_drive_checklist_state';

  // Load saved state from LocalStorage
  let savedState = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) savedState = JSON.parse(raw);
  } catch (e) {
    console.error('LocalStorage unavailable:', e);
  }

  // Restore checkboxes
  checkboxes.forEach((cb, idx) => {
    const isChecked = Boolean(savedState[idx]);
    cb.checked = isChecked;
    const parentRow = cb.closest('.checklist-item-row');
    if (parentRow) {
      parentRow.classList.toggle('completed', isChecked);
    }

    cb.addEventListener('change', () => {
      savedState[idx] = cb.checked;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
      } catch (e) {}

      if (parentRow) {
        parentRow.classList.toggle('completed', cb.checked);
      }
      updateProgress();
    });
  });

  function updateProgress() {
    const total = checkboxes.length;
    const completed = Array.from(checkboxes).filter(cb => cb.checked).length;
    const percent = Math.round((completed / total) * 100);

    if (progressBar) {
      progressBar.style.width = `${percent}%`;
    }
    if (progressText) {
      progressText.textContent = `${completed} of ${total} steps completed (${percent}%)`;
    }
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      checkboxes.forEach((cb, idx) => {
        cb.checked = false;
        savedState[idx] = false;
        const parentRow = cb.closest('.checklist-item-row');
        if (parentRow) parentRow.classList.remove('completed');
      });
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
      updateProgress();
      if (window.showToast) {
        window.showToast('Checklist progress reset');
      }
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // Initial calculation
  updateProgress();
}

/**
 * Announcement Template Tabs
 */
function initTemplateTabs() {
  const tabs = document.querySelectorAll('.template-tab-btn');
  const panes = document.querySelectorAll('.template-pane');

  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-target');

      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });
}

/**
 * Copy to Clipboard Functionality
 */
function initCopyButtons() {
  const copyButtons = document.querySelectorAll('.copy-template-btn');

  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTextId = btn.getAttribute('data-clipboard-target');
      const targetEl = document.getElementById(targetTextId);

      if (!targetEl) return;

      const text = targetEl.innerText || targetEl.value;
      navigator.clipboard.writeText(text).then(() => {
        if (window.showToast) {
          window.showToast('Template copied to clipboard!');
        } else {
          alert('Template copied to clipboard!');
        }
      }).catch(err => {
        console.error('Failed to copy: ', err);
        if (window.showToast) {
          window.showToast('Failed to copy automatically. Please select text manually.');
        }
      });
    });
  });
}
