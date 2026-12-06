const express=require('express');
const router=express.Router();

const{
    getProducts,
    getProductsById,
    createProduct,
    updateProduct,
    deleteProduct
}=require('../controllers/productsController');

/*GET all products*/
router.get('/',getProducts);

/*GET product by id*/
router.get('/:id',getProductsById);

/*POST create a new product*/
router.post('/',createProduct);

/*PUT update a product*/
router.put('/:id',updateProduct);

/*DELETE a product*/
router.delete('/:id',deleteProduct);

module.exports=router;

