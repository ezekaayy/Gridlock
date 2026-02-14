import mongoose, { model, Schema } from "mongoose";

interface IProduct {
    name: string,
    owner: mongoose.Types.ObjectId,
    publishedDate: Date,
    description: string,
    editedAt: Date,
    createdAt: Date,
    updatedAt: Date,
}

const productSchema = new Schema<IProduct>({
    name: {
        type: String,
        required: true,
        trim: true
    },
    owner: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true,
    },
    publishedDate: {
        type: Date,
        required: true,
        default: Date.now
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    editedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true,
});

const Product = model<IProduct>("Product", productSchema);

export type { IProduct };
export { Product };