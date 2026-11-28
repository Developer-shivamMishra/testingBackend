const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        name: {
            type: String,
            required: true,
            trim: true,
        },
        disc: {
            type: String,
            trim: true,
        },
        price: {
            type: Number,
            required: true,
            validate: {
                validator: (value) => value > 0,
                message: 'Price must be greater than 0',
            },
        },
        catagory: {
            type: String,
            required: true,
            trim: true,
        },
        stock: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true }
);

const productsModel = mongoose.model('product', productSchema);
module.exports = productsModel;