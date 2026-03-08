const mongoose = require("mongoose")

const vehiculeSchema = mongoose.Schema({

    assure: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Assure",
        required: true
    },

    // ===== IDENTITÉ DU VÉHICULE =====
    marque: {
        type: String,
        required: true
    },

    modele: {
        type: String,
        required: true
    },

    anneeFabrication: {
        type: Number,
        required: true
    },

    typeCarrosserie: {
        type: String,
        enum: ["BERLINE", "SUV", "CITADINE", "PICKUP", "COUPE", "MONOSPACE"],
        required: true
    },

    typeMoteur: {
        type: String,
        enum: ["ESSENCE", "DIESEL", "HYBRIDE", "ELECTRIQUE"],
        required: true
    },

    cylindree: {
        type: Number, // en litres ou cm³
        required: true
    },

    puissance: {
        type: Number, // en chevaux (ch) ou kW
        required: true
    },

    coupleMoteur: {
        type: Number, // en Nm
    },

    transmission: {
        type: String,
        enum: ["MANUELLE", "AUTOMATIQUE"],
        required: true
    },

    nombreVitesses: {
        type: Number
    },

    nombrePortes: {
        type: Number,
        required: true
    },

    nombrePlaces: {
        type: Number,
        required: true
    },

    couleur: {
        type: String,
        required: true
    },

    immatriculation: {
        type: String,
        required: true,
        unique: true
    },

    dateCreation: {
        type: Date,
        default: Date.now
    }

})

module.exports = mongoose.model("Vehicule", vehiculeSchema)