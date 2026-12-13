import {Router} from "express";
import { createProduct, getSellerProducts, getAllProducts } from "../controllers/products.controller.js";
import { authenticateSeller } from "../middleware/auth.middleware.js";
import { createProductValidator } from "../middleware/product.validator.js";
import multer from "multer";
const router = Router();

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, 
 });

router.post("/", authenticateSeller,upload.array("images", 7),createProductValidator, createProduct);
router.get("/seller",authenticateSeller,getSellerProducts);

router.get("/",getAllProducts);

export default router;
