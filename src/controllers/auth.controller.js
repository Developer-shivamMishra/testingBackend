const userModel = require("../models/user.model");
const jwt = require('jsonwebtoken')

const register = async (req, res) => {
  try {

    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(401).json({ message: "all fields are required" })
    }

    const user = await userModel.findOne({ email })
    if (user) {
      return res.status(409).json({ message: "user already exists" })
    }
    const newUser = await userModel.create({ name, email, password, ...(role && { role }) })

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: "1h" })

    res.cookie("token", token)

    return res.status(200).json({ message: "user registered successfully", data: newUser })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: "internal server error" })
  }

}

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(401).json({ message: "all fields are required" })
    }
    const user = await userModel.findOne({ email })
    if (!user) {
      return res.status(404).json({ message: "user not found" })
    }
    const comparePassword = await user.comparePassword(password)
    if (!comparePassword) {
      return res.status(401).json({ message: "invalid password" })
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" })

    res.cookie("token", token)

    return res.status(200).json({ message: "user logged in successfully", data: user })


  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: "internal server error" })
  }
}


const logout = async (req, res) => {
  try {
    res.clearCookie('token')
    return res.status(200).json({ message: "user logged out successfully" })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: "internal server error" })
  }
}

const getUser = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(404).json({ message: "user not found" })
    }

    return res.status(200).json({ message: "user fetched successfully", data: req.user })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: "internal server error" })
  }
}

module.exports = { register, login, logout, getUser }