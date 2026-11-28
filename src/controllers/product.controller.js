const productsModel = require('../models/products.model');

const createProduct = async (req, res) => {
  try {
    const { name, price, catagory, stock, disc } = req.body;

    if (!name || !catagory) {
      return res.status(400).json({ message: 'Name and catagory are required' })
    }

    const Price = Number(price);
    if (price === undefined || price === null || price === '' || Number.isNaN(Price) || Price <= 0) {
      return res.status(400).json({ message: 'Price must be greater than 0' })
    }

    const product = await productsModel.create({
      seller: req.user.id,
      name,
      disc,
      price: Price,
      catagory,
      stock,
    });

    return res.status(201).json({
      message: 'Product created successfully',
      data: product,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'internal server error' });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await productsModel.find()
    return res.status(200).json({
      message: 'Products fetched successfully',
      data: products,
    });
  } catch (error) {
    return res.status(500).json({ message: 'internal server error' });
  }
};

module.exports = { createProduct, getAllProducts };
