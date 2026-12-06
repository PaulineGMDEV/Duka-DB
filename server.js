const express=require('express');
const app=express();
app.use(express.json());

/*Import products routes*/
const productsRoutes=require('./routes/productsRoutes');
/*Use products routes*/
app.use('/products',productsRoutes);

const PORT=3000;

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});