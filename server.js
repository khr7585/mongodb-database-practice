// const mongoose = require("mongoose");
// mongoose.connect("mongodb://127.0.0.1:27017/college")
// .then(() => {
//     console.log("Database Connected");
// })
// .catch((err) => {
//     console.log(err);
// });

//SCHEMAS
//1.STRING-a string stores text
// const studentSchema = new mongoose.Schema({
//     name: String
// });

//2.NUMBER-a number stores numerical value
// const studentSchema = new mongoose.Schema({
//     age: Number
// });

//3.BOOLEAN-a boolean stores two values
// const studentSchema=new mongoose.Schema({
//     isActive:Boolean
// })

//4.DATE-a date stores date and time
// const studentSchema = new mongoose.Schema({
//     createdAt: Date
// });

//5.ARRAY-an array stores multiple values
// const studentSchema = new mongoose.Schema({
//     skills: [String]
// });

//6.OBJECT-an object stores relatable information
// const studentSchema = new mongoose.Schema({
//     address: {
//         city: String,
//         state: String,
//         pincode: Number
//     }
// });

//MODEL-A Model uses the schema to interact with the database.
// const Student = mongoose.model("Student", studentSchema);

//EXAMPLE
// const mongoose = require("mongoose");
// // Connect Database
// mongoose.connect("mongodb://127.0.0.1:27017/college")
// .then(() => console.log("Database Connected"))
// .catch(err => console.log(err));
// // Schema
// const studentSchema = new mongoose.Schema({
//     name: String,
//     age: Number,
//     isActive: Boolean,
//     joinedAt: Date,
//     skills: [String],
//     address: {
//         city: String,
//         state: String,
//         pincode: Number
//     }
// });
// // Model
// const Student = mongoose.model("Student", studentSchema);
// // Create Document
// const student = new Student({
//     name: "Hemanth",
//     age: 21,
//     isActive: true,
//     joinedAt: new Date(),
//     skills: ["HTML", "CSS", "JavaScript"],
//     address: {
//         city: "Madanapalle",
//         state: "Andhra Pradesh",
//         pincode: 517325
//     }
// });
// // Save
// student.save()
// .then(() => {
//     console.log("Student Saved");
// })
// .catch((err) => {
//     console.log(err);
// });

//CRUD OPERATIONS
//1.CREATE-Create means adding a new document to MongoDB
// const student = new Student({
//     name: "Hemanth",
//     age: 21,
//     email: "abc@gmail.com"
// });
// await student.save();

//2.READ-read means retriving data from the mongodb
// const students = await Student.find();
//READ ONE DOCUMENT->const student = await Student.findById(id);
//EXAMPLE->const student = await Student.findById(
// "687f3ab56b7f123456789012"
// );

//3.UPDATE-update means changing existing data
// await Student.findByIdAndUpdate(id,{
//     age:22
// });

//4.DELETE-delete means deleting a document
// await Student.findByIdAndDelete(id);
