const service = require('../services/propertyLocationDensity.service');
const { success } = require('../utils/apiResponse');

const listAll = async (req, res, next) => {
  try {
    const locations = await service.listAll();
    return success(res, 'Locations fetched', { locations });
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const location = await service.create(req.user._id, req.body);
    return success(res, 'Location classified', { location });
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const location = await service.update(req.params.id, req.body);
    return success(res, 'Location updated', { location });
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    await service.remove(req.params.id);
    return success(res, 'Location removed', {});
  } catch (err) { next(err); }
};

const lookup = async (req, res, next) => {
  try {
    const match = await service.lookupByPlaceId(req.query.placeId);
    return success(res, 'Lookup complete', { match });
  } catch (err) { next(err); }
};

module.exports = { listAll, create, update, remove, lookup };
