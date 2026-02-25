const Product = require('../models/product');
const { mutipleMongooseToObject } = require('../../util/mongoose');

class MeController {
    // [GET] /me/stored/products
    async products(req, res) {
        try{
            const products = await Product.find({});
            res.render('me/my-products', { products: mutipleMongooseToObject(products) });
        }
        catch (error) {
            res.status(400).json({ error: 'ERROR!!!' });
        }
    }

}

module.exports = new MeController();
