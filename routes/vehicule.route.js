const express = require("express")
const router = express.Router()
const {authorizeRoles} = require("../middleware/authorizeRoles")
const Vehicule = require("../modules/vehicule")
const verifyToken = require("../middleware/auth");
// récupérer tous les véhicules
router.get("/",verifyToken,authorizeRoles("AGENT_ASSURANCE") , async (req,res)=>{
    try{
        const vehicules = await Vehicule.find().populate("assure")
        res.json(vehicules)
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
})

// ajouter véhicule
router.post("/",verifyToken,authorizeRoles("AGENT_ASSURANCE") , async (req,res)=>{
    try{
        const vehicule = new Vehicule(req.body)
        const saved = await vehicule.save()
        res.status(201).json(saved)
    }
    catch(err){
        res.status(400).json({message:err.message})
    }
})

// récupérer véhicule par id
router.get("/:vehiculeId",verifyToken,authorizeRoles("AGENT_ASSURANCE") , async (req,res)=>{
    try{
        const vehicule = await Vehicule.findById(req.params.vehiculeId).populate("assure")
        res.json(vehicule)
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
})

// modifier véhicule
router.put("/:vehiculeId",verifyToken,authorizeRoles("AGENT_ASSURANCE") , async (req,res)=>{
    try{
        const vehicule = await Vehicule.findByIdAndUpdate(
            req.params.vehiculeId,
            req.body,
            {new:true}
        )
        res.json(vehicule)
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
})

// supprimer véhicule
router.delete("/:vehiculeId",verifyToken,authorizeRoles("AGENT_ASSURANCE") , async (req,res)=>{
    try{
        await Vehicule.findByIdAndDelete(req.params.vehiculeId)
        res.json({message:"Vehicule supprimé"})
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
})

module.exports = router