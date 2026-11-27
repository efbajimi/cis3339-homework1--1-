const mongoose = require('mongoose');
const httpError = require('./httpError');

// Rejects values that are not valid MongoDB record IDs
function checkId(id, label) {
    if (typeof id !== 'string' || !mongoose.isObjectIdOrHexString(id)) {
        throw httpError(400, `A valid ${label} ID is required`);
    }
}

module.exports = checkId;
