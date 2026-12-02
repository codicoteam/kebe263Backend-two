const mongoose = require('mongoose');

// Admin-curated map of real places (suburbs/towns, picked via Google Places)
// to a density tier — lets the "list a property" form auto-suggest the right
// density instead of owners having to guess, and keeps the classification
// consistent across every listing in the same area.
const propertyLocationDensitySchema = new mongoose.Schema(
  {
    placeId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    lat: { type: Number, default: null },
    lng: { type: Number, default: null },
    density: { type: String, enum: ['high', 'middle', 'low'], required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

propertyLocationDensitySchema.index({ name: 'text' });

module.exports = mongoose.model('PropertyLocationDensity', propertyLocationDensitySchema);
