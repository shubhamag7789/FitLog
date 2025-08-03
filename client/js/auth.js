document.addEventListener('DOMContentLoaded', () => {
  // Signup logic
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;

      if (!username || !email || !password) {
        showMessage('All fields are required.', 'error');
        return;
      }

      try {
        const res = await fetch('http://localhost:5000/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, email, password })
        });
        const data = await res.json();
        if (res.ok) {
          showMessage('Account created! Please login.', 'success');
          setTimeout(() => window.location.href = 'login.html', 2000);
        } else {
          showMessage(data.message || 'Failed to create account.', 'error');
        }
      } catch (err) {
        showMessage('Network error. Please try again.', 'error');
      }
    });
  }

  // Login logic
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;

      if (!email || !password) {
        showMessage('Email and password are required.', 'error');
        return;
      }

      try {
        const res = await fetch('http://localhost:5000/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (res.ok) {
          localStorage.setItem('token', data.token);
          showMessage('Login successful! Redirecting...', 'success');
          setTimeout(() => window.location.href = 'index.html', 1000);
        } else {
          showMessage(data.message || 'Login failed.', 'error');
        }
      } catch (err) {
        showMessage('Network error. Please try again.', 'error');
      }
    });
  }

  // Check if user is logged in
  function checkAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = 'login.html';
    }
  }
});

function showMessage(msg, type) {
  const messageDiv = document.getElementById('message');
  if (messageDiv) {
    if (type === 'success') {
      messageDiv.innerHTML = Templates.auth.successMessage(msg);
    } else {
      messageDiv.innerHTML = Templates.auth.errorMessage(msg);
    }
  }
} 