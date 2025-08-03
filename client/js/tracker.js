// Goal Tracker Logic for Goal Tracker Page
if (document.getElementById('goalForm')) {
  document.getElementById('goalForm').onsubmit = function(e) {
    e.preventDefault();
    const goal = parseInt(document.getElementById('goalValue').value, 10);
    if (goal > 0) {
      localStorage.setItem('workoutGoal', goal);
      updateGoalMeter();
      document.getElementById('goalMessage').textContent = 'Goal set!';
    }
  };
  // Load goal and update meter on page load
  updateGoalMeter();
}

function updateGoalMeter() {
  const goal = parseInt(localStorage.getItem('workoutGoal'), 10) || 0;
  // Fetch workouts for the logged-in user
  const token = localStorage.getItem('token');
  if (!token) return;
  fetch('http://localhost:5000/api/workouts', {
    headers: { 'Authorization': 'Bearer ' + token }
  })
    .then(res => res.json())
    .then(data => {
      let total = 0;
      if (Array.isArray(data)) {
        total = data.reduce((sum, w) => sum + Number(w.duration), 0);
      }
      const percent = goal ? Math.min(100, Math.round((total / goal) * 100)) : 0;
      const left = Math.max(0, goal - total);
      // SVG circle math
      const radius = 54;
      const circumference = 2 * Math.PI * radius;
      const offset = circumference * (1 - percent / 100);
      const progressCircle = document.getElementById('goalProgress');
      if (progressCircle) {
        progressCircle.setAttribute('stroke-dasharray', circumference);
        progressCircle.setAttribute('stroke-dashoffset', offset);
      }
      const goalText = document.getElementById('goalText');
      if (goalText) goalText.textContent = percent + '%';
      const goalDetails = document.getElementById('goalDetails');
      if (goalDetails) {
        goalDetails.textContent = goal
          ? (left > 0 ? `${left} min left to reach your goal!` : `Goal achieved! 🎉`)
          : 'Set a goal to start tracking!';
      }
    });
}

// Calorie Goal Tracker Logic
if (document.getElementById('calorieGoalForm')) {
  document.getElementById('calorieGoalForm').onsubmit = function(e) {
    e.preventDefault();
    const goal = parseInt(document.getElementById('calorieGoalValue').value, 10);
    if (goal > 0) {
      localStorage.setItem('calorieGoal', goal);
      updateCalorieGoalMeter();
      document.getElementById('calorieGoalMessage').textContent = 'Calorie goal set!';
    }
  };
  // Load goal and update meter on page load
  updateCalorieGoalMeter();
}

function updateCalorieGoalMeter() {
  const goal = parseInt(localStorage.getItem('calorieGoal'), 10) || 0;
  // Fetch workouts for the logged-in user
  const token = localStorage.getItem('token');
  if (!token) return;
  fetch('http://localhost:5000/api/workouts', {
    headers: { 'Authorization': 'Bearer ' + token }
  })
    .then(res => res.json())
    .then(data => {
      let total = 0;
      if (Array.isArray(data)) {
        total = data.reduce((sum, w) => sum + Number(w.calories), 0);
      }
      const percent = goal ? Math.min(100, Math.round((total / goal) * 100)) : 0;
      const left = Math.max(0, goal - total);
      // SVG circle math
      const radius = 54;
      const circumference = 2 * Math.PI * radius;
      const offset = circumference * (1 - percent / 100);
      const progressCircle = document.getElementById('calorieGoalProgress');
      if (progressCircle) {
        progressCircle.setAttribute('stroke-dasharray', circumference);
        progressCircle.setAttribute('stroke-dashoffset', offset);
      }
      const goalText = document.getElementById('calorieGoalText');
      if (goalText) goalText.textContent = percent + '%';
      const goalDetails = document.getElementById('calorieGoalDetails');
      if (goalDetails) {
        goalDetails.textContent = goal
          ? (left > 0 ? `${left} cal left to reach your goal!` : `Calorie goal achieved! 🎉`)
          : 'Set a calorie goal to start tracking!';
      }
    });
} 