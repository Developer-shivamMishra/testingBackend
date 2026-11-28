const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: 'Not authorized, please login first' });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: 'User is not a seller' });
        }

        return next();
    };
};

module.exports = authorize;
