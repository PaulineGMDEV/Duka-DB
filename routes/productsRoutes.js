const express=require('express');
const router=express.Router();

const{
    getProducts,
    getProductsById,
    createProduct
}=require('../controllers/productsController');

/*GET all products*/
router.get('/',getProducts);

/*GET product by id*/
router.get('/:id',getProductsById);

/*POST create a new product*/
router.post('/',createProduct);

module.exports=router;

