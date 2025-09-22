const path = require("path")

const productForm = (req,res)=>{
    res.sendFile(path.join(__dirname,"../view/product.html"))
}

const postProduct =(req,res)=>{
    const data = req.body;
    console.log(data);
res.json({
    value:data.productName,
})
}




module.exports ={
    productForm,
    postProduct
}