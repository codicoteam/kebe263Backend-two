const PropertyLocationDensity = require('../models/propertyLocationDensity.model');

const listAll = async () => PropertyLocationDensity.find().sort({ name: 1 });

const create = async (adminId, { placeId, name, lat, lng, density }) => {
  if (!placeId || !name || !density) {
    throw { status: 400, message: 'placeId, name, and density are required' };
  }
  if (!['high', 'middle', 'low'].includes(density)) {
    throw { status: 400, message: 'density must be high, middle, or low' };
  }

  const existing = await PropertyLocationDensity.findOne({ placeId });
  if (existing) {
    existing.density = density;
    existing.name = name;
    if (lat != null) existing.lat = Number(lat);
    if (lng != null) existing.lng = Number(lng);
    await existing.save();
    return existing;
  }

  return PropertyLocationDensity.create({
    placeId, name, density,
    lat: lat != null ? Number(lat) : null,
    lng: lng != null ? Number(lng) : null,
    createdBy: adminId,
  });
};

const update = async (id, { density }) => {
  if (!['high', 'middle', 'low'].includes(density)) {
    throw { status: 400, message: 'density must be high, middle, or low' };
  }
  const doc = await PropertyLocationDensity.findByIdAndUpdate(id, { density }, { new: true });
  if (!doc) throw { status: 404, message: 'Location not found' };
  return doc;
};

const remove = async (id) => {
  const doc = await PropertyLocationDensity.findByIdAndDelete(id);
  if (!doc) throw { status: 404, message: 'Location not found' };
};

// Used by the "list a property" form to suggest a density the moment the
// owner picks a location that an admin has already classified.
const lookupByPlaceId = async (placeId) => {
  if (!placeId) return null;
  return PropertyLocationDensity.findOne({ placeId }).select('density name');
};

module.exports = { listAll, create, update, remove, lookupByPlaceId };
