const express=require('express');
const app=express();
app.use(express.json());

/*Import products routes*/
const productsRoutes=require('./routes/productsRoutes');
/*Use products routes*/
app.use('/products',productsRoutes);
app.use('/categories',require('./routes/categoriesRoutes'));
app.use('/users',require('./routes/usersRoutes'));
app.use('/orders',require('./routes/ordersRoutes'));
app.use('/orderitems',require('./routes/orderitemsRoutes'));

const PORT=3000;

if (require.main === module) {
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);
    });
}

module.exports = app;