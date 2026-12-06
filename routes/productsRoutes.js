const express=require('express');
const router=express.Router();

const{
    getProducts,
    getProductsById
}=require('../controllers/productsController');

/*GET all products*/
router.get('/',getProducts);

/*GET product by id*/
router.get('/:id',getProductsById);

module.exports=router;

