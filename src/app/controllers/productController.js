const Product = require('../models/product');
const { mongooseToObject } = require('../../util/mongoose');

const siteController = require('./SiteController');

class ProductController {
    // [GET] /products/:slug
    async show(req, res) {
        try {
            const product = await Product.findOne({ slug: req.params.slug });
            res.render('products/show', { product: mongooseToObject(product) });
        } catch (error) {
            res.status(400).json({ error: 'ERROR!!!' });
        }
    }

    // [GET] /products/create
    create(req, res, next) {
        res.render('products/create');
    }

    // [POST] /products/store
    async store(req, res) {
        try {
            const formData = req.body;
            const product = new Product(formData);
            await product.save();

            return siteController.index(req, res);
        } catch (error) {
            res.status(400).json({ error: 'ERROR!!!' });
        }
    }

    // [GET] /products/:id/edit
    async edit(req, res) {
        try {
            const product = await Product.findById(req.params.id);
            res.render('products/edit', { product: mongooseToObject(product) });
        }
        catch(error) {
            res.status(400).json({ error: 'ERROR!!!' });
        } 
    }

    // [PUT] /products/:id
    async update(req, res) {
        try {
            const updatedProduct = await Product.findByIdAndUpdate(
                req.params.id,
                {
                    name: req.body.name,
                    description: req.body.description
                },
                {
                    new: true
                }
            );
            
            res.redirect('/me/stored/myproducts');
        }
        catch(error) {
            res.status(400).json({ error: 'ERROR!!!' });
        }
    }

    // [DELETE] /products/:id
    async delete(req, res) {
        try {
            const deletedProduct = await Product.findByIdAndDelete(req.params.id);

            res.redirect('/me/stored/myproducts');
        }
        catch(error) {
            res.status(400).json({ error: 'ERROR!!!' });
        }
    }

}

module.exports = new ProductController();
