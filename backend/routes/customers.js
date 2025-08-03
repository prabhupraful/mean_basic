const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');

// Get all customers
router.get('/', async (req,res)=>{
    try{
        const customers = await Customer.find();
        res.status(200).json(customers);
    }catch(err){
        res.status(500).json({messagee: " An error occured in the code", Err:err});
    }
  
})

// POST : create a new customer 
router.post('/' , async (req,res)=>{
    try{
        const customers = new Customer(req.body);
        const savedCustomer = await customers.save();
        res.status(200).json(savedCustomer);
    }catch(err){
        res.status(500).json({message : " An error occured", Err:err});
    }
})

// GET : get a customer by ID
router.get('/:id', async (req, res) => {
    try{
        const id = req.params.id;
        const customer = await Customer.findOne({_id: id});
        res.status(200).json(customer);
    }catch(err){
        res.status(500).json({message: " An error occured", Err:err});
    }
});

// PUT : update a customer by ID
router.put('/:id', async (req, res) => {
    try{
        const id = req.params.id;
        const updatedCustomer = await Customer.findByIdAndUpdate(
            {_id: id},
            {$set: req.body},
            {new: true});
            res.status(200).json(updatedCustomer);
    }catch(err){
        res.status(500).json({message: " An error occured", Err:err});
    }
});

// DELETE : delete a customer by ID
router.delete('/:id', async (req, res) => {
    try{
        const id = req.params.id;
        const deleteCustomer = await Customer.deleteOne({_id: id});
        res.status(200).json(deleteCustomer);
    }catch(err){
        res.status(500).json({message: " An error occured", Err:err});
    }
});

module.exports = router;