//declare model
const vocabModel = require('../models/vocabModel')

//declare functions
//Note 1: use "async... await" technique
const viewAllVocabs = async (req, res) => {
    try {
        //retrieve data from DB and save to an array
        let vocabs = await vocabModel.find({}).sort({ _id : -1})
        //return data to the API
        res.json(vocabs)
    } catch (err) {
        res.send(err)
    }
}
const addVocab = async (req, res) => {
    try{
        let vocab = req.body
        await vocabModel.create(vocab)
        res.json({"message": "Add vocab succeed"})
    } catch(err) {
        res.send(err)
    }
}

const deleteAllVocabs = async (req, res) => {
    try{
        await vocabModel.deleteMany()
        res.json({"message": "Delete all vocabs succeed "})
    } catch(err) {
        res.send(err)
    }
}

const viewVocab = async (req, res) => {
    try{
        let id = req.params.id
        let vocab = await vocabModel.findById(id)
        res.json(vocab)
    } catch(err) {
        res.send(err)
    }
}

const editVocab = async (req, res) => {
    try{
        let id = req.params.id
        let data = req.body
        await vocabModel.findByIdAndUpdate(id, data)
        res.json({"message": "Edit vocab succeed"})
    } catch(err) {
        res.send(err)
    }
}
const deleteVocab = async (req, res) => {
    try{
        let id = req.params.id
        await vocabModel.findByIdAndDelete(id)
        res.json({"message": "Delete vocab succeed"})
    } catch(err) {
        res.send(err)
    }
}
//export router
module.exports = {
    viewAllVocabs,
    addVocab,
    deleteAllVocabs,
    viewVocab,
    editVocab,
    deleteVocab
}