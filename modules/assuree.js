const mongoose = require("mongoose")

const assureSchema = mongoose.Schema({
    nom: { 
        type: String, 
        required: true 
    },
    prenom: { 
        type: String, 
        required: true 
    },
    cin: { 
        type: String, 
        required: true, 
        unique: true 
    },
    dateNaissance: { 
        type: Date, 
        required: true 
    },
    adresse: { 
        type: String, 
        required: true 
    },
    telephone: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        required: true,
        unique: true
    },
    statut: {
        type: String,
        enum: ["ACTIF", "SUSPENDU"],
        default: "ACTIF"
    },
    dateCreation: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model("Assure", assureSchema)