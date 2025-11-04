import { Router, Request, Response } from "express";
import { auth } from "../middleware/auth";
import isAdmin from "../middleware/isAdmin";
import upload from "../middleware/uploadImage";
import { uploadToCloudinary } from "../utils/uploadToCloudinary";
import Product from "../models/Product";
import Blog from "../models/Blog";

const router = Router();

// Protect all routes
router.use(auth, isAdmin);

// Add Product
router.post("/product", upload.single("imageFile"), async (req: Request, res: Response) => {
  try {
    const { name, description, price } = req.body;
    if (!req.file) return res.status(400).json({ message: "Image file is required" });

    const result = await uploadToCloudinary(req.file.buffer, "products");
    const product = await Product.create({
      name,
      description,
      price,
      image: result.secure_url,
    });

    res.status(201).json(product);
  } catch (err: any) {
    console.error("Product upload error:", err);
    res.status(500).json({ message: err.message });
  }
});

// Update Product
router.put("/product/:id", async (req: Request, res: Response) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// Delete Product
router.delete("/product/:id", async (req: Request, res: Response) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// Add Blog
router.post("/blog", upload.single("imageFile"), async (req: Request, res: Response) => {
  try {
    const { title, content } = req.body;
    if (!req.file) return res.status(400).json({ message: "Image file is required" });

    const result = await uploadToCloudinary(req.file.buffer, "blogs");
    const blog = await Blog.create({
      title,
      content,
      image: result.secure_url,
    });

    res.status(201).json(blog);
  } catch (err: any) {
    console.error("Blog upload error:", err);
    res.status(500).json({ message: err.message });
  }
});

// Update Blog
router.put("/blog/:id", async (req: Request, res: Response) => {
  try {
    const updated = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// Delete Blog
router.delete("/blog/:id", async (req: Request, res: Response) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
