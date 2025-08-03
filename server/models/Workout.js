const mongoose = require('mongoose');

const WorkoutSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['cardio', 'resistance'], required: true },
  date: { type: Date, required: true },
  duration: { type: Number, required: true },
  calories: { type: Number, required: true },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Workout', WorkoutSchema); 