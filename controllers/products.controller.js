
const productservice = require('../services/products.service');
const httpTextMessages = require('../utils/httpTextMessages');


const getAllProducts = async (req, res) => {
try {
    
const products = await productservice.getAllProducts(req,res);

return res.status(200).json({ status: httpTextMessages.SUCCESS, data: products });
} catch (error) {
    return res.status(500).json({ message: "Error fetching products", error: error.message });
}       
}

const getProductById = async (req, res) => {
try {
    const { id } = req.params;
const productById = await productservice.getProductById(req,res,id);
return res.status(200).json({status: httpTextMessages.SUCCESS, data:productById})

} catch (error) {
    return res.status(500).json({ message: "Error fetching product", error: error.message });
}

}


const createProduct= async (req,res) => {
    try {

        const  productData= req.body;

console.log(req.files);
productData.images = req.files.map(file => file.filename);
        const newProduct =await productservice.createProduct(productData)
return res.status(201).json({ status: httpTextMessages.SUCCESS, data: newProduct });

    } catch (error) {
        return res.status(500).json({ message: "Error creating product", error: error.message });
    }
}


const updateProduct = async (req,res) => {
try {
    
const Updatedproduct= await productservice.updateProduct(req,res);
console.log(Updatedproduct);

return res.status(200).json({ status: httpTextMessages.SUCCESS, data: Updatedproduct });



} catch (error) {
    return res.status(500).json({ message: "Error updating product", error: error.message });
}

}

const deleteProduct = async (req,res) => {
try {
    const deletedProduct =await productservice.deleteProduct(req,res);
return res.status(200).json({ status: httpTextMessages.SUCCESS, data: deletedProduct });
} catch (error) {
    return res.status(500).json({ message: "Error deleting product", error: error.message });
}


}

module.exports = {
    getAllProducts,
    getProductById, 
    createProduct,
    updateProduct,
    deleteProduct
}