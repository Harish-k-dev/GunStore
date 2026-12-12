const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
    {
        fullName: { type: String, required: true, trim: true },
        email: { type: String, required: true, trim: true },
        phone: { type: String, required: true, trim: true },
        city: { type: String, required: true, trim: true },
        enquiryType: { type: String, default: "Product enquiry", trim: true },
        product: { type: String, default: "", trim: true },
        message: { type: String, required: true, trim: true },
        legalAge: { type: Boolean, required: true },
        consent: { type: Boolean, required: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Enquiry", enquirySchema);
