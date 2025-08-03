// Add Workout
if (document.getElementById('workoutForm')) {
  document.getElementById('workoutForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = 'login.html';
      return;
    }
    const type = document.getElementById('type').value;
    const date = document.getElementById('date').value;
    const duration = document.getElementById('duration').value;
    const calories = document.getElementById('calories').value;
    const notes = document.getElementById('notes').value;
    if (!type || !date || !duration || !calories) {
      showMessage('All fields except notes are required.', 'error');
      return;
    }
    try {
      const res = await fetch('http://localhost:5000/api/workouts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({ type, date, duration, calories, notes })
      });
      const data = await res.json();
      if (res.ok) {
        showMessage('Workout added!', 'success');
        setTimeout(() => window.location.href = 'history.html', 1000);
        document.getElementById('workoutForm').reset();
      } else {
        showMessage(data.message || 'Failed to add workout.', 'error');
      }
    } catch (err) {
      showMessage('Network error. Please try again.', 'error');
    }
  });
}

// Show Workout History
if (document.getElementById('workoutHistory')) {
  loadHistory();
  
  // Add filter functionality
  const filterSelect = document.getElementById('workoutFilter');
  if (filterSelect) {
    filterSelect.addEventListener('change', function() {
      filterWorkouts(this.value);
    });
  }
}

let allWorkouts = []; // Store all workouts globally

function loadHistory() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = 'login.html';
  } else {
    fetch('http://localhost:5000/api/workouts', {
      headers: { 'Authorization': 'Bearer ' + token }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          allWorkouts = data; // Store all workouts
          renderHistory(data);
          updateWorkoutCount(data.length);
        } else {
          document.getElementById('workoutHistory').innerHTML = Templates.auth.infoMessage(data.message || 'Failed to load history.');
        }
      })
      .catch(() => {
        document.getElementById('workoutHistory').innerHTML = Templates.auth.networkError();
      });
  }
}

function filterWorkouts(filterType) {
  let filteredWorkouts = [];
  
  if (filterType === 'all') {
    filteredWorkouts = allWorkouts;
  } else if (filterType === 'cardio') {
    filteredWorkouts = allWorkouts.filter(workout => workout.type === 'cardio');
  } else if (filterType === 'resistance') {
    filteredWorkouts = allWorkouts.filter(workout => workout.type === 'resistance');
  }
  
  renderHistory(filteredWorkouts);
  updateWorkoutCount(filteredWorkouts.length);
}

function updateWorkoutCount(count) {
  const countElement = document.getElementById('workoutCount');
  if (countElement) {
    countElement.textContent = count;
  }
}

function renderHistory(workouts) {
  const container = document.getElementById('workoutHistory');
  const filterSelect = document.getElementById('workoutFilter');
  const currentFilter = filterSelect ? filterSelect.value : 'all';
  
  if (!workouts.length) {
    if (currentFilter === 'all') {
      container.innerHTML = Templates.workout.noWorkoutsFound();
    } else {
      container.innerHTML = Templates.workout.noFilteredWorkouts(currentFilter);
    }
    return;
  }
  
  // Create cards for each workout
  const workoutCards = workouts.map(w => Templates.workout.workoutCard(w)).join('');
  
  container.innerHTML = Templates.workout.workoutGrid(workoutCards);

  // Add event listeners for delete buttons
  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.onclick = async function(e) {
      e.preventDefault();
      const id = this.getAttribute('data-id');
      if (confirm('Are you sure you want to delete this workout?')) {
        await deleteWorkout(id);
      }
    };
  });

  // Add event listeners for edit buttons
  document.querySelectorAll('.edit-btn').forEach(btn => {
    btn.onclick = async function(e) {
      e.preventDefault();
      const id = this.getAttribute('data-id');
      const oldType = this.getAttribute('data-type');
      const oldDate = this.getAttribute('data-date');
      const oldDuration = this.getAttribute('data-duration');
      const oldCalories = this.getAttribute('data-calories');
      const oldNotes = this.getAttribute('data-notes');
      
      // Prompt user for new values
      const type = prompt('Type (cardio/resistance):', oldType) || oldType;
      const date = prompt('Date (YYYY-MM-DD):', oldDate) || oldDate;
      const duration = prompt('Duration (minutes):', oldDuration) || oldDuration;
      const calories = prompt('Calories burned:', oldCalories) || oldCalories;
      const notes = prompt('Notes (optional):', oldNotes) || oldNotes;
      
      await editWorkout(id, { type, date, duration, calories, notes });
    };
  });
}

async function deleteWorkout(id) {
  const token = localStorage.getItem('token');
  try {
    const res = await fetch(`http://localhost:5000/api/workouts/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': 'Bearer ' + token }
    });
    const data = await res.json();
    if (res.ok) {
      loadHistory();
    } else {
      alert(data.message || 'Failed to delete workout.');
    }
  } catch (err) {
    alert('Network error.');
  }
}

async function editWorkout(id, updated) {
  const token = localStorage.getItem('token');
  try {
    const res = await fetch(`http://localhost:5000/api/workouts/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
      body: JSON.stringify(updated)
    });
    const data = await res.json();
    if (res.ok) {
      loadHistory();
    } else {
      alert(data.message || 'Failed to edit workout.');
    }
  } catch (err) {
    alert('Network error.');
  }
}

function showMessage(msg, type) {
  const messageDiv = document.getElementById('message');
  if (messageDiv) {
    messageDiv.innerHTML = Templates.workout.formMessage(msg, type);
  }
} 

// Dashboard Stats Logic
if (document.getElementById('statTotalWorkouts')) {
  updateDashboardStats();
}

function updateDashboardStats() {
  const token = localStorage.getItem('token');
  if (!token) return;
  fetch('http://localhost:5000/api/workouts', {
    headers: { 'Authorization': 'Bearer ' + token }
  })
    .then(res => res.json())
    .then(data => {
      let totalWorkouts = 0, totalMinutes = 0, totalCalories = 0;
      if (Array.isArray(data)) {
        totalWorkouts = data.length;
        totalMinutes = data.reduce((sum, w) => sum + Number(w.duration), 0);
        totalCalories = data.reduce((sum, w) => sum + Number(w.calories), 0);
      }
      document.getElementById('statTotalWorkouts').textContent = totalWorkouts;
      document.getElementById('statTotalMinutes').textContent = totalMinutes;
      document.getElementById('statTotalCalories').textContent = totalCalories;
    });
} 