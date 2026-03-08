const express=require('express');
const mongoose =require("mongoose")
const dotenv =require('dotenv')
const cors = require('cors')
const app = express();
//config dotenv
dotenv.config()
//Les cors
app.use(cors())
//BodyParser Middleware
app.use(express.json());

const assureRouter = require("./routes/assuree.route"); 
app.use("/api/assures", assureRouter);
const vehiculeRouter = require("./routes/vehicule.route")
app.use("/api/vehicules", vehiculeRouter)
const contratRouter = require("./routes/contrat.route")
app.use("/api/contrats", contratRouter)
// Connexion à la base données
mongoose.connect(process.env.DATABASE)
.then(() => {console.log("DataBase Successfully Connected");})
.catch(err => { console.log("Unable to connect to database", err);
process.exit(); });
// requête
app.get("/",(req,res)=>{
res.send("bonjour");

});
app.listen(process.env.PORT, () => {
console.log(`Server is listening on port ${process.env.PORT}`); });
module.exports = app;