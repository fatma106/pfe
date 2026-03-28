const express = require('express');
const mongoose = require("mongoose");
const dotenv = require('dotenv');
const cors = require('cors');

const app = express();

// config dotenv
dotenv.config();

// cors
app.use(cors());

// body parser
app.use(express.json());

const assureRouter = require("./routes/assuree.route");
const vehiculeRouter = require("./routes/vehicule.route");
const contratRouter = require("./routes/contrat.route");
const userRouter = require("./routes/user.route");
const User = require("./modules/user");

// routes
app.use("/api/assures", assureRouter);
app.use("/api/vehicules", vehiculeRouter);
app.use("/api/contrats", contratRouter);
app.use("/api/users", userRouter);
mongoose.connect(process.env.DATABASE)
  .then(async () => {
    console.log("DataBase Successfully Connected");

    await createAdmin();

    app.listen(process.env.PORT || 3001, () => {
      console.log(`Server is listening on port ${process.env.PORT || 3001}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });

module.exports = app;

// route test
app.get("/", (req,res)=>{
  res.send("bonjour");
});

app.listen(process.env.PORT, () => {
  console.log(`Server is listening on port ${process.env.PORT}`);
});
const createAdmin = async () => {
  try {
    const adminEmail = "admin@gmail.com";

    const adminExists = await User.findOne({ email: adminEmail });

    if (!adminExists) {
      const admin = new User({
        nom: "Admin",
        prenom: "System",
        email: "fatmaadmin@gmail.com",
        motDePasseHash: "admin123",
        role: "ADMIN",
        telephone: "27975004",
        isActive: true
      });

      await admin.save();
      console.log("Compte admin créé avec succès");
    } else {
      console.log("Compte admin existe déjà");
    }
  } catch (error) {
    console.log("Erreur lors de la création de l'admin :", error.message);
  }
};

module.exports = app;