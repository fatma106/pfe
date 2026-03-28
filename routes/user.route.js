const express = require('express');
const router = express.Router();
const User = require("../modules/user");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const verifyToken = require("../middleware/auth");
// créer un nouvel utilisateur
router.post("/register", verifyToken, async (req, res) => {
  try {
    let { email, password, prenom, nom, role, telephone } = req.body;

    if (!email || !password || !prenom || !nom || !role) {
      return res.status(400).json({
        success: false,
        message: "Tous les champs obligatoires doivent être remplis"
      });
    }

    email = email.trim().toLowerCase();
    role = role.trim().toUpperCase();

    const connectedUserRole = req.user.role;

    let allowedRoles = [];

    if (connectedUserRole === "ADMIN") {
      allowedRoles = ["AGENT_ASSURANCE", "AGENT_SINISTRE", "EXPERT"];
    } else if (connectedUserRole === "AGENT_ASSURANCE") {
      allowedRoles = ["CLIENT"];
    } else {
      return res.status(403).json({
        success: false,
        message: "Vous n'avez pas le droit de créer des comptes"
      });
    }

    if (!allowedRoles.includes(role)) {
      return res.status(403).json({
        success: false,
        message: `Avec le rôle ${connectedUserRole}, vous pouvez seulement créer : ${allowedRoles.join(", ")}`
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Utilisateur existe déjà"
      });
    }

    const newUser = new User({
      email,
      motDePasseHash: password,
      prenom,
      nom,
      role,
      telephone
    });

    const createdUser = await newUser.save();

    const userWithoutPassword = createdUser.toObject();
    delete userWithoutPassword.motDePasseHash;

    return res.status(201).json({
      success: true,
      message: "Compte créé avec succès",
      user: userWithoutPassword
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// récupérer tous les utilisateurs -> ADMIN seulement
router.get('/', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Accès refusé"
      });
    }

    const users = await User.find().select("-motDePasseHash");
    return res.status(200).json(users);

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// changer le statut actif / inactif -> ADMIN seulement
router.patch('/status/edit', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Accès refusé"
      });
    }

    let { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email obligatoire"
      });
    }

    email = email.trim().toLowerCase();

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur introuvable"
      });
    }

    // optionnel : empêcher de désactiver l'admin principal
    if (user.role === "ADMIN") {
      return res.status(400).json({
        success: false,
        message: "Impossible de modifier le statut d'un administrateur"
      });
    }

    user.isActive = !user.isActive;
    await user.save();

    const userWithoutPassword = user.toObject();
    delete userWithoutPassword.motDePasseHash;

    return res.status(200).json({
      success: true,
      message: "Statut modifié avec succès",
      user: userWithoutPassword
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// se connecter
router.post('/login', async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send({
        success: false,
        message: "Email et mot de passe sont obligatoires"
      });
    }

    email = email.trim().toLowerCase();

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "Compte introuvable"
      });
    }

    const isCorrectPassword = await bcrypt.compare(password, user.motDePasseHash);

    if (!isCorrectPassword) {
      return res.status(401).send({
        success: false,
        message: "Identifiants invalides"
      });
    }

    if (!user.isActive) {
      return res.status(403).send({
        success: false,
        message: "Votre compte est inactif, veuillez contacter l'administrateur"
      });
    }

    const token = jwt.sign(
      {
        iduser: user._id,
        email: user.email,
        role: user.role
      },
      process.env.SECRET,
      { expiresIn: "1h" }
    );

    const userWithoutPassword = user.toObject();
    delete userWithoutPassword.motDePasseHash;

    return res.status(200).send({
      success: true,
      user: userWithoutPassword,
      token
    });

  } catch (err) {
    return res.status(500).send({
      success: false,
      message: err.message
    });
  }
});

module.exports = router;