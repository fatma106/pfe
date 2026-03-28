const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true
  },

  prenom: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  motDePasseHash: {
    type: String,
    required: true
  },

  telephone: {
    type: String
  },

  role: {
    type: String,
    enum: [
      "CLIENT",
      "AGENT_ASSURANCE",
      "AGENT_SINISTRE",
      "EXPERT",
      "ADMIN"
    ],
    required: true
  },

  isActive: {
    type: Boolean,
    default: true
  },

  dateCreation: {
    type: Date,
    default: Date.now
  }
});

// middleware avant sauvegarde
userSchema.pre("save", async function () {
  if (!this.isModified("motDePasseHash")) return;

  const salt = await bcrypt.genSalt(10);
  this.motDePasseHash = await bcrypt.hash(this.motDePasseHash, salt);
});

module.exports = mongoose.model("Utilisateur", userSchema);