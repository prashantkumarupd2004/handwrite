import mongoose from 'mongoose';

const FileSchema = new mongoose.Schema({
  url: { type: String, required: true },
  publicId: { type: String },
  originalName: { type: String },
  fileType: { type: String }, // 'image' | 'pdf'
});

const OrderSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    subject: { type: String, required: true, trim: true },
    pages: { type: Number, required: true, min: 1 },
    deadline: { type: Date, required: true },
    penColor: { type: String, required: true, default: 'Blue' },
    specialInstructions: { type: String, default: '' },
    files: [FileSchema],
    price: { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'approved', 'writing', 'dispatched', 'delivered'],
      default: 'pending',
    },
    assignedWorker: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    rejectionReason: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.Order || mongoose.model('Order', OrderSchema);
