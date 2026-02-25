const Product = require('../models/product');
const { mutipleMongooseToObject } = require('../../util/mongoose');

class SiteController {
    // [GET] /
    async index(req, res) {
        try {
            let products = await Product.find({});
            res.render('home', { products: mutipleMongooseToObject(products) });
        } catch (error) {
            res.status(400).json({ error: 'ERROR!!!' });
        }
    }

    // [GET] /home/:search
    search(req, res) {
        res.render('search');
    }
}

module.exports = new SiteController();
