const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  image: [{ type: String }],
  category: { type: String, required: true },
  subCategory: { type: String },
  price: { type: Number, required: true },

  unit: { 
    type: String, 
    enum: ['weight', 'volume', 'height'], 
    required: true 
  },

  subunit: { 
    type: String, 
    required: true,
    validate: {
      validator: function(value) {
        const validSubunits = {
          weight: ['kg', 'g', 'mg'],
          volume: ['ml', 'l', 'cl'],
          height: ['cm', 'm', 'mm']
        };
        return validSubunits[this.unit] && validSubunits[this.unit].includes(value);
      },
      message: props => `'${props.value}' is not a valid subunit for unit '${props.instance.unit}'`
    }
  }

}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
