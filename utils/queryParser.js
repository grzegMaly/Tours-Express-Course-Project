module.exports = (req, res, next) => {
    req.queryObj = {};
    for (const [key, val] of Object.entries(req.query)) {
        if (key.includes('[') && key.endsWith(']')) {
            let [field, op] = key.split('[');
            op = op.slice(0, -1);

            if (!req.queryObj[field]) {
                req.queryObj[field] = {};
            }
            req.queryObj[field][op] = val;
        } else {
            req.queryObj[key] = val;
        }
    }
    next();
};