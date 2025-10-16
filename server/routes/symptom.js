const express = require('express');
const router = express.Router();
const suggest = require('../utils/symptomSuggest');

router.post('/', (req,res)=>{
  const {symptoms} = req.body;
  const result = suggest(symptoms);
  res.json(result);
});

module.exports = router;
