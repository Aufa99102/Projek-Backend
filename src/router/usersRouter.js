const express = require('express');
const router = express.Router()
const usersController = require('../controller/usersController');
const auth = require('../middlewares/auth')

router.get('/users', usersController.TampilDataUser)
router.post('/register',usersController.CreateDataUser)
router.post('/login', usersController.login)
router.post('/logout', auth, usersController.logout)
router.put('/:id',   usersController.UpdateDataUser)
router.delete('/:id',  usersController.DeleteDataUser)
router.get('/:id', usersController.TampilDataUserById)

module.exports = router