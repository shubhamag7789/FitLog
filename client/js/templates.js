// HTML Templates for FITLOG
const Templates = {
  // Auth Templates
  auth: {
    successMessage: (msg) => `
      <div class="alert alert-success alert-dismissible fade show" role="alert">
        <i class="bi bi-check-circle me-2"></i>${msg}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>
    `,
    
    errorMessage: (msg) => `
      <div class="alert alert-danger alert-dismissible fade show" role="alert">
        <i class="bi bi-exclamation-triangle me-2"></i>${msg}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>
    `,
    
    infoMessage: (msg) => `
      <div class="alert alert-info text-center">
        <i class="bi bi-info-circle me-2"></i>${msg}
      </div>
    `,
    
    networkError: () => `
      <div class="alert alert-danger text-center">
        <i class="bi bi-exclamation-triangle me-2"></i>Network error. Please try again.
      </div>
    `
  },

  // Workout Templates
  workout: {
    // Empty state templates
    noWorkoutsFound: () => `
      <div class="text-center py-5">
        <i class="bi bi-inbox text-muted" style="font-size: 4rem;"></i>
        <h4 class="text-muted mt-3">No workouts found</h4>
        <p class="text-muted">Start your fitness journey by adding your first workout!</p>
        <a href="add-workout.html" class="btn btn-primary">
          <i class="bi bi-plus-circle me-1"></i>Add Your First Workout
        </a>
      </div>
    `,
    
    noFilteredWorkouts: (filterType) => `
      <div class="text-center py-5">
        <i class="bi bi-funnel text-muted" style="font-size: 4rem;"></i>
        <h4 class="text-muted mt-3">No ${filterType} workouts found</h4>
        <p class="text-muted">Try changing the filter or add a new ${filterType} workout!</p>
        <a href="add-workout.html" class="btn btn-primary">
          <i class="bi bi-plus-circle me-1"></i>Add New Workout
        </a>
      </div>
    `,
    
    // Workout card template
    workoutCard: (workout) => {
      const workoutDate = new Date(workout.date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      
      const isCardio = workout.type === 'cardio';
      const iconSrc = isCardio ? 'images/cardio.png' : 'images/ress.png';
      const cardColor = isCardio ? 'border-success' : 'border-warning';
      const badgeColor = isCardio ? 'bg-success' : 'bg-warning';
      
      return `
        <div class="col-lg-6 col-xl-4 mb-4">
          <div class="card h-100 shadow-sm ${cardColor} border-2">
            <div class="card-header bg-transparent border-0 d-flex justify-content-between align-items-center">
              <div class="d-flex align-items-center">
                <img src="${iconSrc}" alt="${workout.type}" class="workout-type-icon me-2" style="width: 24px; height: 24px;">
                <span class="badge ${badgeColor} text-dark fw-bold">${workout.type.toUpperCase()}</span>
              </div>
              <div class="dropdown">
                <button class="btn btn-sm btn-outline-secondary" type="button" data-bs-toggle="dropdown">
                  <i class="bi bi-three-dots-vertical"></i>
                </button>
                <ul class="dropdown-menu">
                  <li><a class="dropdown-item edit-btn" href="#" data-id="${workout._id}" data-type="${workout.type}" data-date="${workout.date.slice(0,10)}" data-duration="${workout.duration}" data-calories="${workout.calories}" data-notes="${workout.notes || ''}">
                    <i class="bi bi-pencil me-2"></i>Edit
                  </a></li>
                  <li><hr class="dropdown-divider"></li>
                  <li><a class="dropdown-item delete-btn text-danger" href="#" data-id="${workout._id}">
                    <i class="bi bi-trash me-2"></i>Delete
                  </a></li>
                </ul>
              </div>
            </div>
            <div class="card-body">
              <h6 class="card-title fw-bold text-primary">${workoutDate}</h6>
              
              <div class="row g-3 mb-3">
                <div class="col-6">
                  <div class="d-flex align-items-center">
                    <i class="bi bi-clock text-muted me-2"></i>
                    <div>
                      <small class="text-muted d-block">Duration</small>
                      <strong>${workout.duration} min</strong>
                    </div>
                  </div>
                </div>
                <div class="col-6">
                  <div class="d-flex align-items-center">
                    <i class="bi bi-fire text-danger me-2"></i>
                    <div>
                      <small class="text-muted d-block">Calories</small>
                      <strong>${workout.calories} cal</strong>
                    </div>
                  </div>
                </div>
              </div>
              
              ${workout.notes ? `
                <div class="mt-3">
                  <small class="text-muted d-block mb-1">Notes</small>
                  <p class="card-text small mb-0">${workout.notes}</p>
                </div>
              ` : ''}
            </div>
            <div class="card-footer bg-transparent border-0 pt-0">
              <small class="text-muted">
                <i class="bi bi-calendar3 me-1"></i>Added on ${new Date(workout.createdAt).toLocaleDateString()}
              </small>
            </div>
          </div>
        </div>
      `;
    },
    
    // Workout grid container
    workoutGrid: (workoutCards) => `
      <div class="row">${workoutCards}</div>
    `,
    
    // Form message template
    formMessage: (msg, type) => `
      <div class="alert alert-${type === 'success' ? 'success' : 'danger'} alert-dismissible fade show" role="alert">
        <i class="bi bi-${type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2"></i>${msg}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>
    `
  },

  // Dashboard Templates
  dashboard: {
    // Stats cards
    statsCard: (icon, value, label, color) => `
      <div class="card stats-card text-center border-0 shadow-custom h-100">
        <div class="card-body py-4">
          <i class="bi bi-${icon} text-${color} mb-2" style="font-size: 2.2rem;"></i>
          <h2 class="fw-bold mb-0">${value}</h2>
          <div class="text-muted">${label}</div>
        </div>
      </div>
    `,
    
    // Quick action cards
    quickActionCard: (icon, title, description, buttonText, buttonClass, link) => `
      <div class="card h-100 shadow-sm border-0 quick-action-card">
        <div class="card-body text-center">
          <i class="bi bi-${icon} text-${buttonClass.replace('btn-outline-', '')} mb-3 quick-action-icon"></i>
          <h5 class="card-title">${title}</h5>
          <p class="card-text text-muted">${description}</p>
          <a href="${link}" class="btn ${buttonClass}">
            <i class="bi bi-${icon.includes('plus') ? 'plus' : 'eye'} me-1"></i>${buttonText}
          </a>
        </div>
      </div>
    `
  },

  // Goal Tracker Templates
  goalTracker: {
    // Goal progress circle
    goalCircle: (id, color) => `
      <svg id="${id}" width="120" height="120">
        <circle cx="60" cy="60" r="54" stroke="#eee" stroke-width="12" fill="none"/>
        <circle id="${id}Progress" cx="60" cy="60" r="54" stroke="${color}" stroke-width="12" fill="none"
          stroke-dasharray="339.292" stroke-dashoffset="0" stroke-linecap="round" transform="rotate(-90 60 60)"/>
        <text id="${id}Text" x="60" y="68" text-anchor="middle" font-size="1.5em" fill="#333">0%</text>
      </svg>
    `,
    
    // Goal message
    goalMessage: (msg, type) => `
      <div class="alert alert-${type === 'success' ? 'success' : 'danger'} alert-dismissible fade show" role="alert">
        <i class="bi bi-${type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2"></i>${msg}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>
    `
  }
}; 