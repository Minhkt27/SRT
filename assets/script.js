// SRT website — shared behavior
document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const burger = document.querySelector('.burger');
  const links = document.querySelector('.nav-links');
  if (burger && links) {
    burger.addEventListener('click', () => {
      links.classList.toggle('open');
      burger.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
    }));
  }

  // Active nav link based on current file
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  // Contact form — sent through Web3Forms
  const form = document.querySelector('#contact-form');
  if (form) {
    const status = document.querySelector('#form-status');
    const button = form.querySelector('button[type="submit"]');
    const showStatus = (text, color) => {
      status.textContent = text;
      status.style.color = color;
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      data.set('subject', 'Yêu cầu tư vấn từ website SRT — ' + data.get('name').trim());

      button.disabled = true;
      showStatus('Đang gửi yêu cầu...', '#4A5468');
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data
        });
        const result = await res.json();
        if (!res.ok || !result.success) throw new Error(result.message || 'HTTP ' + res.status);
        form.reset();
        showStatus('Đã gửi yêu cầu. SRT sẽ phản hồi trong 24 giờ làm việc.', '#1A7F37');
      } catch (err) {
        console.error('Contact form:', err);
        showStatus('Chưa gửi được yêu cầu. Vui lòng gọi 02466526714 hoặc email info@srtsolution.com.', '#C62828');
      } finally {
        button.disabled = false;
      }
    });
  }
});
