const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const url = process.env.MONGODB_URI;

mongoose.set("strictQuery", false);

console.log("Connecting to MongoDB...");
mongoose.connect(url).then(() => {
  console.log("Connected to MongoDB Sucessfully!");
});

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    minLength: [3, "Name must be atleast 5 characters long"],
    required: true,
  },
  phone: {
    type: String,
    validate: {
      validator: function (v) {
        return /\d{3}-\d+/.test(v);
      },
      message: (props) => `${props.value} is not a valid phone number!`,
    },
    minLength: [8, "Phone Number must be atleast 8 digits long!"],
    required: [true, "User phone number required"],
  },
  important: Boolean,
});

personSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  },
});

module.exports = mongoose.model("Person", personSchema);
