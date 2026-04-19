const bars = document.querySelectorAll('.bar-fill');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width + '%';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => observer.observe(b));

  // Form validation & submission
  function validateEmail(e) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  }

  function setError(inputId, errId, show) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (show) {
      input.classList.add('error');
      err.classList.add('show');
    } else {
      input.classList.remove('error');
      err.classList.remove('show');
    }
    return !show;
  }

  function submitForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('message').value.trim();

    let valid = true;
    valid = setError('name', 'name-err', name === '') && valid;
    valid = setError('email', 'email-err', !validateEmail(email)) && valid;
    valid = setError('message', 'msg-err', msg === '') && valid;

    if (!valid) return;

    // Save to localStorage
    const feedback = JSON.parse(localStorage.getItem('portfolio_feedback') || '[]');
    const entry = {
      name,
      email,
      subject: document.getElementById('subject').value || 'General',
      message: msg,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    };
    feedback.unshift(entry);
    localStorage.setItem('portfolio_feedback', JSON.stringify(feedback));

    // Reset form
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('subject').value = '';
    document.getElementById('message').value = '';

    // Show success banner
    const banner = document.getElementById('success-banner');
    banner.classList.add('show');
    setTimeout(() => banner.classList.remove('show'), 5000);

    // Refresh feedback list
    renderFeedback();
  }

  function renderFeedback() {
    const feedback = JSON.parse(localStorage.getItem('portfolio_feedback') || '[]');
    const container = document.getElementById('feedback-items');
    if (feedback.length === 0) {
      container.innerHTML = '<p class="no-feedback">No feedback yet. Be the first to leave a message!</p>';
      return;
    }
    container.innerHTML = feedback.map(f => `
      <div class="feedback-item">
        <div class="fb-meta">
          <div class="fb-avatar">${f.name.charAt(0).toUpperCase()}</div>
          <div>
            <div class="fb-name">${escapeHTML(f.name)} &middot; <span style="font-weight:400;color:var(--text-muted)">${escapeHTML(f.subject)}</span></div>
            <div class="fb-date">${f.date}</div>
          </div>
        </div>
        <p>${escapeHTML(f.message)}</p>
      </div>
    `).join('');
  }

  function escapeHTML(str) {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  // Load existing feedback on page load
  renderFeedback();