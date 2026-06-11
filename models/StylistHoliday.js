import mongoose from 'mongoose';

const stylistHolidaySchema = new mongoose.Schema({
  stylistId: { type: String, required: true },
  stylistName: { type: String, required: true },
  date: { type: Date, required: true },
  // If both empty → full day holiday. If set → only those hours are blocked.
  fromTime: { type: String, default: '' },  // e.g. "13:00"
  toTime: { type: String, default: '' },    // e.g. "17:00"
  reason: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

stylistHolidaySchema.index({ stylistId: 1, date: 1, fromTime: 1, toTime: 1 });

// Virtual: is this a full day holiday?
stylistHolidaySchema.virtual('isFullDay').get(function () {
  return !this.fromTime && !this.toTime;
});

stylistHolidaySchema.set('toJSON', { virtuals: true });

const StylistHoliday = mongoose.model('StylistHoliday', stylistHolidaySchema);
export default StylistHoliday;
