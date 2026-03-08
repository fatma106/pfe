const express = require("express")
const router = express.Router()

const Contrat = require("../modules/contrat")

router.get("/", async (req,res)=>{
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
router.post("/", async (req,res)=>{
  try{
    const contrat = new Contrat(req.body)
    const saved = await contrat.save()
    res.status(201).json(saved)
  }
  catch(err){
    res.status(400).json({message:err.message})
  }
})


router.get("/:contratId", async (req,res)=>{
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


router.put("/:contratId", async (req,res)=>{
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


router.delete("/:contratId", async (req,res)=>{
  try{
    await Contrat.findByIdAndDelete(req.params.contratId)
    res.json({message:"Contrat supprimé"})
  }
  catch(err){
    res.status(500).json({message:err.message})
  }
})

module.exports = router