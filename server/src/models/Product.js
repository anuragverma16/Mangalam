const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, required: true, unique: true, index: true },
    brand: { type: String, default: 'Mangalam', trim: true },
    category: { type: String, required: true, enum: ['women', 'new-arrivals'] },
    subcategory: { type: String, default: '', trim: true },
    originalPrice: { type: Number, required: true, min: 0.01 },
    sellingPrice: { type: Number, required: true, min: 0.01 },
    sizes: { type: [String], default: [] },
    colors: { type: [String], default: [] },
    fabric: { type: String, default: '', trim: true },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    images: {
      type: [{ type: String, required: true }],
      validate: {
        validator: (images) => images.length > 0,
        message: 'At least one product image is required.',
      },
    },
    imagePublicIds: { type: [String], default: [] },
    stock: { type: Number, required: true, min: 0, validate: Number.isInteger },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
    isNewArrival: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
    washCare: { type: String, default: '', trim: true },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_document, value) => {
        value.id = value._id.toString();
        delete value._id;
        delete value.__v;
        delete value.imagePublicIds;
        return value;
      },
    },
  }
);

module.exports = mongoose.model('Product', productSchema);
