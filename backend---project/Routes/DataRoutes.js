const MongooseStudent = require('../models/Student')
const Routes = require('express').Router()
require('dotenv').config

Routes.post('/users', (req,res) => {
    MongooseStudent.create(req.body)
    .then(students => res.json(students))
    .catch(err => res.json(err))
})

Routes.get('/', (req, res) => {
    MongooseStudent.find({})
    .then(users  => res.json(users))
    .catch (err => res.json(err))
})

Routes.get('/getUser/:id', (req,res) => {
    const id = req.params.id
    MongooseStudent.findById({_id: id})
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

Routes.put('/update/:id', (req,res) => {
    const id = req.params.id
    MongooseStudent.findByIdAndUpdate({_id: id}, 
    {first: req.body.first, last: req.body.last, email: req.body.email, department: req.body.department})
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

Routes.delete('/userdelete/:id', (req,res) => {
    const id = req.params.id
    MongooseStudent.findByIdAndDelete({_id: id})
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

module.exports = Routes