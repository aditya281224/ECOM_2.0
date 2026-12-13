import Product from "../models/product.model.js";
import { uploadFile} from "../services/storage.service.js";

export const createProduct = async(req,res) => {
const {title,description,amount,currency} = req.body;
const seller = req.user;


const images = await Promise.all(req.files.map(async(file) => {
  return await uploadFile({
    buffer:file.buffer,
    fileName:file.originalname,
    
  })
}))

const product = await Product.create({
  title,
  description,
  price:{
    amount:amount,
    currency:currency
  },
  seller:seller._id,
  images

})

res.status(201).json({
  message:"Product created successfully",
  success:true,
  product })
}


export const getSellerProducts = async(req,res) => {
  const seller = req.user;
  const products = await Product.find({seller:seller._id});
  if(!products){
    return res.status(404).json({
      message:"No products found for this seller",
      success:false
    })
  }
  return res.status(200).json({
    message:"Products fetched successfully",
    success:true,
    products
  })
}


export const getAllProducts = async(req,res) =>{
  const products = await Product.find();

  return res.status(200).json({
    message:"Products fetched successfully",
    success:true,
    products
  })
}