const { Readable } = require('node:stream');
const { createHash, timingSafeEqual } = require('node:crypto');
const cloudinary = require('cloudinary').v2;
const express = require('express');
const mongoose = require('mongoose');
const { rateLimit } = require('express-rate-limit');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const ContactMessage = require('../models/ContactMessage');
const Product = require('../models/Product');
const authenticateAdmin = require('../middleware/adminAuth');

const router = express.Router();
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many sign-in attempts. Try again in 15 minutes.' },
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 5, fields: 16, fieldSize: 64 * 1024 },
  fileFilter: (_request, file, callback) => {
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.mimetype)) {
      const error = new Error('Use JPG, PNG, WEBP or AVIF product images.');
      error.statusCode = 400;
      callback(error);
      return;
    }
    callback(null, true);
  },
});

const slugify = (value) => value
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .trim()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const splitList = (value) => {
  if (typeof value !== 'string' || value.trim() === '') return [];
  return [...new Set(value.split(',').map((item) => item.trim()).filter(Boolean))];
};

const parseBoolean = (value) => value === true || value === 'true';
const constantTimeEqual = (left, right) => timingSafeEqual(
  createHash('sha256').update(left).digest(),
  createHash('sha256').update(right).digest()
);

const uploadToCloudinary = (file) => {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    const error = new Error('Cloudinary is not configured on the server.');
    error.statusCode = 503;
    throw error;
  }

  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true,
  });

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: process.env.CLOUDINARY_PRODUCT_FOLDER || 'mangalam/products',
        resource_type: 'image',
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
      },
      (error, result) => {
        if (error) {
          error.statusCode = 502;
          reject(error);
          return;
        }
        resolve({ url: result.secure_url, publicId: result.public_id });
      }
    );
    Readable.from(file.buffer).pipe(stream);
  });
};

const parseProductInput = (body) => {
  const input = body || {};
  const {
    name,
    category,
    subcategory = '',
    sellingPrice,
    originalPrice,
    stock,
    description,
    fabric = '',
    washCare = '',
    sizes = '',
    colors = '',
  } = input;
  const price = Number(sellingPrice);
  const mrp = Number(originalPrice);
  const quantity = Number(stock);

  if (
    typeof name !== 'string' ||
    name.trim().length < 2 ||
    !['women', 'new-arrivals'].includes(category) ||
    typeof subcategory !== 'string' ||
    !Number.isFinite(price) ||
    price <= 0 ||
    !Number.isFinite(mrp) ||
    mrp < price ||
    !Number.isInteger(quantity) ||
    quantity < 0 ||
    typeof description !== 'string' ||
    description.trim().length < 5
  ) {
    return { error: 'Check the product name, category, prices, stock and description.' };
  }

  return {
    data: {
      name: name.trim(),
      category,
      subcategory: slugify(subcategory),
      originalPrice: mrp,
      sellingPrice: price,
      stock: quantity,
      description: description.trim(),
      fabric: typeof fabric === 'string' ? fabric.trim() : '',
      washCare: typeof washCare === 'string' ? washCare.trim() : '',
      sizes: splitList(sizes),
      colors: splitList(colors),
      isNewArrival: category === 'new-arrivals' || parseBoolean(input.isNewArrival),
      isBestSeller: parseBoolean(input.isBestSeller),
      isFeatured: parseBoolean(input.isFeatured),
    },
  };
};

const createUniqueSlug = async (name, excludeId) => {
  const baseSlug = slugify(name);
  if (!baseSlug) {
    const error = new Error('The product name must contain letters or numbers.');
    error.statusCode = 400;
    throw error;
  }
  let slug = baseSlug;
  let suffix = 2;
  while (await Product.exists({
    slug,
    ...(excludeId ? { _id: { $ne: excludeId } } : {}),
  })) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
  return slug;
};

const destroyCloudinaryImages = async (publicIds) => {
  if (!publicIds || publicIds.length === 0) return;

  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    const error = new Error('Cloudinary is not configured on the server.');
    error.statusCode = 503;
    throw error;
  }

  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true,
  });

  const results = await Promise.all(publicIds.map((publicId) => cloudinary.uploader.destroy(publicId)));
  if (results.some(({ result }) => !['ok', 'not found'].includes(result))) {
    throw new Error('One or more product images could not be deleted from storage.');
  }
};

router.post('/login', loginLimiter, async (request, response, next) => {
  try {
    const { email, password } = request.body || {};
    const emailMatches = typeof email === 'string' &&
      constantTimeEqual(email.trim().toLowerCase(), process.env.ADMIN_EMAIL.trim().toLowerCase());
    const passwordMatches = typeof password === 'string' &&
      constantTimeEqual(password, process.env.ADMIN_PASSWORD);
    if (
      !emailMatches ||
      !passwordMatches
    ) {
      response.status(401).json({ message: 'The admin email or password is incorrect.' });
      return;
    }

    const token = jwt.sign(
      { role: 'admin' },
      process.env.JWT_SECRET,
      { subject: process.env.ADMIN_EMAIL, expiresIn: '8h' }
    );
    response.json({ token });
  } catch (error) {
    next(error);
  }
});

router.get('/products', authenticateAdmin, async (_request, response, next) => {
  try {
    const products = await Product.find({ category: { $in: ['women', 'new-arrivals'] } }).sort({ createdAt: -1 });
    response.json({ products });
  } catch (error) {
    next(error);
  }
});

router.get('/messages', authenticateAdmin, async (_request, response, next) => {
  try {
    await ContactMessage.updateMany({ status: 'new' }, { $set: { status: 'read' } });
    const messages = await ContactMessage.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .select('name email message status createdAt');
    response.json({ messages });
  } catch (error) {
    next(error);
  }
});

router.post('/products', authenticateAdmin, upload.array('images', 5), async (request, response, next) => {
  let uploadedImages = [];
  try {
    const parsedInput = parseProductInput(request.body);
    if (parsedInput.error) {
      response.status(400).json({ message: parsedInput.error });
      return;
    }
    if (!request.files || request.files.length === 0) {
      response.status(400).json({ message: 'Upload at least one product image.' });
      return;
    }

    for (const file of request.files) {
      uploadedImages.push(await uploadToCloudinary(file));
    }
    const product = await Product.create({
      ...parsedInput.data,
      slug: await createUniqueSlug(parsedInput.data.name),
      images: uploadedImages.map((image) => image.url),
      imagePublicIds: uploadedImages.map((image) => image.publicId),
    });

    response.status(201).json({ product });
  } catch (error) {
    if (uploadedImages.length > 0) {
      try {
        await destroyCloudinaryImages(uploadedImages.map((image) => image.publicId));
      } catch (cleanupError) {
        console.error('Unable to clean up uploaded product images:', cleanupError);
      }
    }
    if (error.code === 11000) {
      response.status(409).json({ message: 'A product with this name already exists. Change the product name and retry.' });
      return;
    }
    next(error);
  }
});

router.put('/products/:id', authenticateAdmin, upload.array('images', 5), async (request, response, next) => {
  let uploadedImages = [];
  try {
    if (!mongoose.Types.ObjectId.isValid(request.params.id)) {
      response.status(400).json({ message: 'The product ID is invalid.' });
      return;
    }

    const product = await Product.findById(request.params.id);
    if (!product) {
      response.status(404).json({ message: 'The product could not be found.' });
      return;
    }

    const parsedInput = parseProductInput(request.body);
    if (parsedInput.error) {
      response.status(400).json({ message: parsedInput.error });
      return;
    }

    const slug = parsedInput.data.name === product.name
      ? product.slug
      : await createUniqueSlug(parsedInput.data.name, product._id);
    const oldImagePublicIds = product.imagePublicIds || [];
    for (const file of request.files || []) {
      uploadedImages.push(await uploadToCloudinary(file));
    }

    Object.assign(product, parsedInput.data, { slug });
    if (uploadedImages.length > 0) {
      product.images = uploadedImages.map((image) => image.url);
      product.imagePublicIds = uploadedImages.map((image) => image.publicId);
    }
    await product.save();

    let warning;
    if (uploadedImages.length > 0 && oldImagePublicIds.length > 0) {
      try {
        await destroyCloudinaryImages(oldImagePublicIds);
      } catch (cleanupError) {
        console.error('Product updated but old image cleanup failed:', cleanupError);
        warning = 'Product updated, but some old product images could not be removed from storage.';
      }
    }
    response.json({ product, ...(warning ? { warning } : {}) });
  } catch (error) {
    if (uploadedImages.length > 0) {
      try {
        await destroyCloudinaryImages(uploadedImages.map((image) => image.publicId));
      } catch (cleanupError) {
        console.error('Unable to clean up replacement product images:', cleanupError);
      }
    }
    if (error.code === 11000) {
      response.status(409).json({ message: 'A product with this name already exists. Change the product name and retry.' });
      return;
    }
    next(error);
  }
});

router.delete('/products/:id', authenticateAdmin, async (request, response, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(request.params.id)) {
      response.status(400).json({ message: 'The product ID is invalid.' });
      return;
    }

    const product = await Product.findById(request.params.id);
    if (!product) {
      response.status(404).json({ message: 'The product could not be found.' });
      return;
    }

    const imagePublicIds = product.imagePublicIds || [];
    await product.deleteOne();

    let warning;
    try {
      await destroyCloudinaryImages(imagePublicIds);
    } catch (cleanupError) {
      console.error('Product deleted but image cleanup failed:', cleanupError);
      warning = 'Product deleted, but some product images could not be removed from storage.';
    }
    response.json({ message: 'Product deleted.', ...(warning ? { warning } : {}) });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
