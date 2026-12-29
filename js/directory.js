/**
 * Aanchal: Directory Search and Filter Component
 */

document.addEventListener('DOMContentLoaded', () => {
  const directoryContainer = document.getElementById('directoryGrid');
  if (!directoryContainer) return; // Only run on pages with the directory grid

  const searchInput = document.getElementById('directorySearch');
  const cityFilter = document.getElementById('filterCity');
  const itemFilter = document.getElementById('filterItem');
  const methodFilter = document.getElementById('filterMethod');
  const statusFilter = document.getElementById('filterStatus');
  const countBadge = document.getElementById('resultCount');
  const resetBtn = document.getElementById('resetFilters');

  // Modal elements
  const modalOverlay = document.getElementById('initiativeModal');
  const modalBody = document.getElementById('modalDetailsBody');
  const modalClose = document.getElementById('modalCloseBtn');

  // Ensure dataset is available
  const data = typeof INITIATIVES_DATA !== 'undefined' ? INITIATIVES_DATA : [];

  function filterInitiatives() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const city = cityFilter ? cityFilter.value : 'all';
    const item = itemFilter ? itemFilter.value : 'all';
    const method = methodFilter ? methodFilter.value : 'all';
    const status = statusFilter ? statusFilter.value : 'all';

    const filtered = data.filter(itemRecord => {
      // City matching
      if (city !== 'all') {
        const matchesCity = itemRecord.city.toLowerCase() === city.toLowerCase() ||
                            itemRecord.city.toLowerCase() === 'pan-india' ||
                            itemRecord.serviceArea.toLowerCase().includes(city.toLowerCase());
        if (!matchesCity) return false;
      }

      // Status matching
      if (status !== 'all') {
        if (status === 'sample' && !itemRecord.isDemoSample) return false;
        if (status === 'public' && itemRecord.isDemoSample) return false;
      }

      // Method matching
      if (method !== 'all') {
        const hasMethod = itemRecord.donationMethods.some(m => 
          m.toLowerCase().includes(method.toLowerCase())
        );
        if (!hasMethod) return false;
      }

      // Item matching
      if (item !== 'all') {
        const hasItem = itemRecord.acceptedItems.some(i => 
          i.toLowerCase().includes(item.toLowerCase())
        );
        if (!hasItem) return false;
      }

      // Text search matching
      if (query) {
        const searchCorpus = `
          ${itemRecord.name}
          ${itemRecord.city}
          ${itemRecord.serviceArea}
          ${itemRecord.tagline}
          ${itemRecord.description}
          ${itemRecord.acceptedItems.join(' ')}
        `.toLowerCase();

        if (!searchCorpus.includes(query)) return false;
      }

      return true;
    });

    renderCards(filtered);
    if (countBadge) {
      countBadge.textContent = `${filtered.length} initiative${filtered.length === 1 ? '' : 's'} found`;
    }
  }

  function renderCards(records) {
    if (records.length === 0) {
      directoryContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3.5rem 1rem; background: var(--bg-surface); border: 1px dashed var(--border-color); border-radius: var(--radius-lg);">
          <svg style="margin: 0 auto 1rem; color: var(--text-muted);" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <h3 style="font-family: var(--font-serif); font-size: 1.4rem; color: var(--color-forest); margin-bottom: 0.5rem;">No matching initiatives found</h3>
          <p style="color: var(--text-secondary); max-width: 480px; margin: 0 auto 1.5rem;">Try adjusting your search terms, changing the city filter, or exploring pan-India public initiatives.</p>
          <button class="btn btn-secondary btn-sm" id="emptyStateReset">Reset All Filters</button>
        </div>
      `;
      const emptyReset = document.getElementById('emptyStateReset');
      if (emptyReset) {
        emptyReset.addEventListener('click', resetAll);
      }
      return;
    }

    directoryContainer.innerHTML = records.map(record => {
      const isSample = record.isDemoSample;
      const badgeClass = isSample ? 'badge-sample' : 'badge-public';
      const badgeIcon = isSample 
        ? `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
        : `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;

      return `
        <article class="initiative-card">
          <div class="initiative-card-top">
            <span class="badge ${badgeClass}">
              ${badgeIcon}
              ${record.verificationStatus}
            </span>
            <span class="card-city">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              ${record.city}
            </span>
          </div>

          <h3 class="initiative-title">${record.name}</h3>
          <p class="initiative-tagline">${record.tagline}</p>

          <div class="card-meta-list">
            <div class="card-meta-item">
              <strong>Coverage:</strong>
              <span>${record.serviceArea}</span>
            </div>
            <div class="card-meta-item">
              <strong>Methods:</strong>
              <span>${record.donationMethods.join(' • ')}</span>
            </div>
          </div>

          <div style="margin-bottom: 0.5rem;">
            <span style="font-size: 0.76rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted);">Accepted Clothes:</span>
          </div>
          <div class="card-pills-list">
            ${record.acceptedItems.slice(0, 3).map(item => `<span class="pill-item">${item}</span>`).join('')}
            ${record.acceptedItems.length > 3 ? `<span class="pill-item" style="font-weight: 600;">+${record.acceptedItems.length - 3} more</span>` : ''}
          </div>

          <div class="initiative-card-footer">
            <button class="btn btn-outline-subtle btn-sm view-details-btn" data-id="${record.id}">
              View Guidelines & Details
            </button>
            ${record.contactInfo.verifiedUrl ? `
              <a href="${record.contactInfo.website}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" title="Visit verified official site">
                Official Site
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            ` : `
              <button class="btn btn-outline-subtle btn-sm" onclick="showToast('Demonstration record: Sample link in prototype mode')">
                Sample Info
              </button>
            `}
          </div>
        </article>
      `;
    }).join('');

    // Attach click handlers to details buttons
    document.querySelectorAll('.view-details-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const record = data.find(r => r.id === id);
        if (record) {
          // Some browsers don't focus a button on click. The dialog restores
          // focus to whichever element was active when showModal() ran.
          btn.focus({ preventScroll: true });
          openDetailModal(record);
        }
      });
    });
  }

  function openDetailModal(record) {
    if (!modalOverlay || !modalBody) return;

    modalBody.innerHTML = `
      <div style="margin-bottom: 1.25rem;">
        <span class="badge ${record.isDemoSample ? 'badge-sample' : 'badge-public'}" style="margin-bottom: 0.75rem;">
          ${record.verificationStatus}
        </span>
        <h2 id="modalTitle" style="font-family: var(--font-serif); font-size: 1.8rem; color: var(--color-forest); margin-bottom: 0.5rem;">
          ${record.name}
        </h2>
        <p style="font-size: 1rem; color: var(--text-secondary); line-height: 1.5;">${record.description}</p>
      </div>

      <div class="callout callout-info" style="margin: 1.25rem 0;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="16" x2="12" y2="12"></line>
          <line x1="12" y1="8" x2="12.01" y2="8"></line>
        </svg>
        <div>
          <strong>Transparency Notice:</strong> ${record.transparencyNote}
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(14rem, 100%), 1fr)); gap: 1.5rem; margin-bottom: 1.5rem;">
        <div style="background: var(--color-ivory-light); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
          <h4 style="font-size: 0.95rem; font-weight: 700; color: #198754; margin-bottom: 0.75rem;">✓ Accepted Clothing</h4>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.88rem; color: var(--text-secondary);">
            ${record.acceptedItems.map(i => `<li>• ${i}</li>`).join('')}
          </ul>
        </div>
        <div style="background: #FDF9F8; padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
          <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--color-terracotta-dark); margin-bottom: 0.75rem;">✕ Not Accepted</h4>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.88rem; color: var(--text-secondary);">
            ${record.unacceptedItems.map(i => `<li>• ${i}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div style="background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.25rem; margin-bottom: 1.5rem;">
        <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--color-forest); margin-bottom: 0.5rem;">Preparation & Dignity Checklist</h4>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.88rem; color: var(--text-secondary);">
          ${record.prepChecklist.map(p => `<li>✔ ${p}</li>`).join('')}
        </ul>
      </div>

      <div style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 1.5rem;">
        <p><strong>Operating Hours:</strong> ${record.operatingHours}</p>
        <p style="margin-top: 0.35rem;"><strong>Center Notes:</strong> ${record.addressNotes}</p>
      </div>

      <div style="display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; border-top: 1px solid var(--border-color); padding-top: 1.25rem;">
        ${record.contactInfo.verifiedUrl ? `
          <a href="${record.contactInfo.website}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            Visit Official Website (${new URL(record.contactInfo.website).hostname})
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          </a>
        ` : `
          <button class="btn btn-primary" onclick="window.showToast('This is an illustrative demonstration record')">
            Illustrative Sample Entry
          </button>
        `}
        <button id="modalFooterCloseBtn" class="btn btn-outline-subtle">
          Close
        </button>
      </div>
    `;

    const footerClose = document.getElementById('modalFooterCloseBtn');
    footerClose.addEventListener('click', () => modalOverlay.close());
    modalOverlay.showModal();
    modalOverlay.querySelector('.modal-dialog').scrollTop = 0;
  }

  function resetAll() {
    if (searchInput) searchInput.value = '';
    if (cityFilter) cityFilter.value = 'all';
    if (itemFilter) itemFilter.value = 'all';
    if (methodFilter) methodFilter.value = 'all';
    if (statusFilter) statusFilter.value = 'all';
    filterInitiatives();
    if (window.showToast) {
      window.showToast('Filters reset to show all initiatives');
    }
  }

  // Event Listeners
  if (searchInput) searchInput.addEventListener('input', filterInitiatives);
  if (cityFilter) cityFilter.addEventListener('change', filterInitiatives);
  if (itemFilter) itemFilter.addEventListener('change', filterInitiatives);
  if (methodFilter) methodFilter.addEventListener('change', filterInitiatives);
  if (statusFilter) statusFilter.addEventListener('change', filterInitiatives);
  if (resetBtn) resetBtn.addEventListener('click', resetAll);

  if (modalClose) {
    modalClose.addEventListener('click', () => modalOverlay.close());
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.close();
      }
    });

    // Wrap at the two close buttons instead of tabbing into browser chrome.
    modalOverlay.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const footerClose = document.getElementById('modalFooterCloseBtn');
      if (e.shiftKey && (e.target === modalClose || e.target === modalOverlay)) {
        e.preventDefault();
        footerClose.focus();
      } else if (!e.shiftKey && e.target === footerClose) {
        e.preventDefault();
        modalClose.focus();
      }
    });
  }

  // Initial render
  filterInitiatives();
});
