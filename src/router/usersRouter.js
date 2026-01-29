const express = require('express');
const router = express.Router()
const usersController = require('../controller/usersController');

router.get('/users', usersController.TampilDataUser)
router.post('/register', usersController.CreateDataUser)
router.put('/:id', usersController.UpdateDataUser)
router.delete('/:id', usersController.DeleteDataUser)
router.get('/:id', usersController.TampilDataUserById)

module.exports = router