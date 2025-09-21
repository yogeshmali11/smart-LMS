import mongoose, { mongo } from "mongoose";
import { Schema } from "mongoose";

const categoryModel = new Schema({
    name: {type: String, required: true, unique: true},
});

const Category = mongoose.model('Category', categoryModel);
export default Category;