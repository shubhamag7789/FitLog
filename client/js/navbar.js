// Shared navbar component
function loadNavbar(activePage = 'dashboard') {
  const token = localStorage.getItem('token');
  const isLoggedIn = !!token;
  
  let navbar;
  
  if (isLoggedIn) {
    // Logged in user navbar
    navbar = `
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
        <div class="container">
          <a class="navbar-brand fw-bold" href="index.html">
            <i class="bi bi-heart-pulse me-2"></i>FITLOG
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item">
                <a class="nav-link ${activePage === 'dashboard' ? 'active' : ''}" href="index.html">
                  <i class="bi bi-house me-1"></i>Dashboard
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link ${activePage === 'add-workout' ? 'active' : ''}" href="add-workout.html">
                  <i class="bi bi-plus-circle me-1"></i>Add Workout
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link ${activePage === 'history' ? 'active' : ''}" href="history.html">
                  <i class="bi bi-clock-history me-1"></i>History
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link ${activePage === 'goal-tracker' ? 'active' : ''}" href="goal-tracker.html">
                  <i class="bi bi-bullseye me-1"></i>Goal Tracker
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#" id="logoutBtn">
                  <i class="bi bi-box-arrow-right me-1"></i>Logout
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    `;
  } else {
    // Guest user navbar
    navbar = `
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
        <div class="container">
          <a class="navbar-brand fw-bold" href="index.html">
            <i class="bi bi-heart-pulse me-2"></i>FITLOG
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item">
                <a class="nav-link" href="login.html">
                  <i class="bi bi-box-arrow-in-right me-1"></i>Login
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link btn btn-outline-light btn-sm ms-2" href="signup.html">
                  <i class="bi bi-person-plus me-1"></i>Sign Up
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    `;
  }
  
  document.body.insertAdjacentHTML('afterbegin', navbar);
  
  // Add logout functionality only if user is logged in
  if (isLoggedIn) {
    document.getElementById('logoutBtn').onclick = function() {
      if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('token');
        window.location.href = 'login.html';
      }
    };
  }
} 