const mongoose = require("mongoose")

const contratSchema = mongoose.Schema({

  numeroContrat: {
    type: String,
    required: true,
    unique: true
  },

  assure: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Assure",
    required: true
  },

  // Optionnel : seulement si c'est un contrat AUTO (sinon null)
  vehicule: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Vehicule",
    required: false,
    default: null
  },

  typeAssurance: {
    type: String,
    enum: ["AUTO", "SANTE", "HABITATION", "VIE"],
    required: true
  },

  garanties: [{
    nom: { type: String, required: true },          // ex: "Tous risques", "Vol", "Incendie"
    plafond: { type: Number, required: false },     // montant max couvert
    franchise: { type: Number, required: false }    // montant restant à la charge assuré
  }],

  montantPrime: {
    type: Number,
    required: true
  },

  periodicitePaiement: {
    type: String,
    enum: ["MENSUEL", "TRIMESTRIEL", "SEMESTRIEL", "ANNUEL"],
    default: "ANNUEL"
  },

  dateDebut: {
    type: Date,
    required: true
  },

  dateFin: {
    type: Date,
    required: true
  },

  statut: {
    type: String,
    enum: ["EN_ATTENTE", "ACTIF", "SUSPENDU", "RESILIE", "EXPIRE"],
    default: "EN_ATTENTE"
  },

  description: {
    type: String
  },

  dateCreation: {
    type: Date,
    default: Date.now
  }

})

module.exports = mongoose.model("Contrat", contratSchema);
