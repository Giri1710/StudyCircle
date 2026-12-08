const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    department: { type: String, default: '' },
    interests: [String],
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: false,
      transform(doc, ret) {
        // Never expose the password hash or internal version key.
        delete ret.password;
        delete ret.__v;
        // Additive convenience: the login response uses `id`, profile uses `_id`.
        ret.id = String(ret._id);
        return ret;
      },
    },
  }
);

module.exports = mongoose.model('User', userSchema);
