const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');


const authMiddleWare = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      return res.status(401).json({ message: 'token not found' });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decode.id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'user not found' });
    }

    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({ message: 'invalid or expired token' });
  }


}

module.exports = authMiddleWare