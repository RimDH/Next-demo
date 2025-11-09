import mongoose, { Schema } from "mongoose";

const EmployeeSchema = new Schema({
    name: { type: String, required: true, trim: true },
    position: { type: String, required: true },
    salary: { type: Number, required: true, min: 0 },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Employee || mongoose.model("Employee", EmployeeSchema);
