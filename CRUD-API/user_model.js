// db schema => property and data types

const mongoose = require('mongoose')
const userSchema = new mongoose.Schema({
    // property & types
    name: {
        type: String,
        required: true,
        tim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        validate: {
            validator: (v) => {
                return /^[a-zA-Z0-9_\S]+@[a-zA-Z0-9]+?\.[]{2,10}/.test(v)
            },
            message: props => `${props.value} is not a valid email id..... `
        }
    },
    age: {
        type: Number,
        default: 0
    },
    isAdmin: {
        type: Boolean,
        default: true
    }
},{
    collection: "users",
    timestamps: true
})

module.exports = mongoose.model("User", userSchema)