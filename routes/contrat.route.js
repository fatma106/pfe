const express = require("express")
const router = express.Router()
const {authorizeRoles} = require("../middleware/authorizeRoles")
const Contrat = require("../modules/contrat")
const verifyToken = require("../middleware/auth");
router.get("/",verifyToken,authorizeRoles("AGENT_ASSURANCE") , async (req,res)=>{
  try{
    const contrats = await Contrat.find()
      .populate("assure")
      .populate("vehicule")

    res.json(contrats)
  }
  catch(err){
    res.status(500).json({message:err.message})
  }
})

// ajouter contrat
router.post("/",verifyToken,authorizeRoles("AGENT_ASSURANCE") , async (req,res)=>{
  try{
    const contrat = new Contrat(req.body)
    const saved = await contrat.save()
    res.status(201).json(saved)
  }
  catch(err){
    res.status(400).json({message:err.message})
  }
})


router.get("/:contratId",verifyToken,authorizeRoles("AGENT_ASSURANCE") , async (req,res)=>{
  try{
    const contrat = await Contrat.findById(req.params.contratId)
      .populate("assure")
      .populate("vehicule")

    res.json(contrat)
  }
  catch(err){
    res.status(500).json({message:err.message})
  }
})


router.put("/:contratId",verifyToken,authorizeRoles("AGENT_ASSURANCE") , async (req,res)=>{
  try{
    const contrat = await Contrat.findByIdAndUpdate(
      req.params.contratId,
      req.body,
      {new:true}
    )
    res.json(contrat)
  }
  catch(err){
    res.status(500).json({message:err.message})
  }
})


router.delete("/:contratId",verifyToken,authorizeRoles("AGENT_ASSURANCE") , async (req,res)=>{
  try{
    await Contrat.findByIdAndDelete(req.params.contratId)
    res.json({message:"Contrat supprimé"})
  }
  catch(err){
    res.status(500).json({message:err.message})
  }
})

module.exports = router