const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/propertyLocationDensity.controller');
const authenticate = require('../middleware/authenticate');
const isAdmin = require('../middleware/isAdmin');

/**
 * @swagger
 * tags:
 *   name: PropertyLocationDensity
 *   description: >
 *     Admin-curated map of real places (picked via Google Places) to a
 *     density tier (high/middle/low), which drives the per-listing unlock
 *     fee (see utils/propertyPricing.js). The "list a property" form looks
 *     up the chosen place here to suggest the right density automatically.
 */

// Any authenticated user (owner filling out the listing form, or a customer
// browsing/filtering properties) can read the classified list or look up a
// single place — none of this is sensitive, it's just area names + density
// tags. Only adding/editing/removing a classification is admin-only.
router.get('/lookup', authenticate, ctrl.lookup);
router.get('/', authenticate, ctrl.listAll);

router.post('/', authenticate, isAdmin, ctrl.create);
router.put('/:id', authenticate, isAdmin, ctrl.update);
router.delete('/:id', authenticate, isAdmin, ctrl.remove);

module.exports = router;
