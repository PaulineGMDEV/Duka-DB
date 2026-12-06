const express=require('express');
const router=express.Router();

const{
    getProducts
}=require('../controllers/productsController');

/*GET products*/
router.get('/',getProducts);

module.exports=router;
