const express = require('express');
const router = express.Router()
const basoController = require('../controller/basoController')
const auth = require('../middlewares/auth')
const checkRole = require('../middlewares/role')

//4. Implementasi Get
router.get('/', auth, basoController.TampilData)

//5. Implementasi Post
router.post('/', auth, checkRole('admin'), basoController.CreateData)


//6. Implementasi Put
router.put('/:id', auth, checkRole('admin'), basoController.UpdateData)


//7. Implementasi Delete
router.delete('/:id', auth, checkRole('admin'), basoController.DeleteData)


//8. Implementasi Get by :id
router.get('/:id', basoController.TampilById)


module.exports = router