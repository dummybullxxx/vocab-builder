//declare "mongoose"
const mongoose = require('mongoose')
//declare model schema
//along with validation
const vocabSchema = new mongoose.Schema(
    {
        english: {
            type: String,
            required: true
        },
        german: {
            type: String,
            required: true
        },
        polish: {
            type: String,
            required: true
        }
    },
    {
        versionKey: false
    }
)

//declare model
const vocabModel = mongoose.model('vocabs', vocabSchema) //vocabs: table
//export model
module.exports = vocabModel