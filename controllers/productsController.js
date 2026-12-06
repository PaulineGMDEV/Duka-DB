const pool=require('../db');

/*Get products*/
const getProducts=async(req,res)=>{
    try{
        const result=await pool.query(`
            SELECT
            products.id,
            products.product_name,
            products.description,
            products.price,
            products.stock_quantity,
            categories.category_name
            FROM products
            INNER JOIN categories
            ON products.category_id=categories.id`);


        res.status(200).json(result.rows);

    } catch (error) {
        res.status(500).json({ 
         message:error.message
     });
   }
};

module.exports={
    getProducts
};


/*get one product by id*/
const getProductsById=async(req,res)=>{
    try{
        const{id}=req.params;

        const result=await pool.query(
            `SELECT *FROM products WHERE id=$1`,[id]
        );

        if(result.rows.length===0){
            return res.status(404).json({
                message:'Product not found'
            });
        }
    
res.status(200).json(result.rows[0]);
}catch (error){
    res.status(500).json({
        message:error.message
    });
  }
};

module.exports={
    getProducts,
    getProductsById
};