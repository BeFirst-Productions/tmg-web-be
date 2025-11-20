
const instagramService = require('../services/instagramService');

async function getLatestMedia(req, res, next) {
  try {
    const limit = Math.min(12, Number(req.query.limit) || 6);
    const result = await instagramService.fetchLatestMedia({ limit });
    return res.json({ fromCache: result.fromCache, data: result.items });
  } catch (err) {
    return next(err);
  }
}

async function getMeta(req, res, next) {
  try {
    const meta = await instagramService.getMeta();
    return res.json({ ok: true, meta });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getLatestMedia,
  getMeta
};
