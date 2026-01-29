const db = require('../config/db')

const TampilData = async (req, res, next)=>{
    try{
        const query = 'SELECT * FROM product'
        const [rows] = await db.execute(query)
        await res.status(200).json({
            status: 'success',
            message: 'Berhasil get data',
            data: rows
        })
    } catch(error) {
        next (error)
    }
}

const TampilById = async (req, res, next) => {
    try{
        const {id} = req.params;
        const query = 'SELECT * FROM product WHERE id = ?';
        const [rows] = await db.execute(query, [id]);
        if (rows.length === 0) {
        await res.status(404).json({
            status: 'Error',
            message: `Gagal mendapatkan data dari id: ${id}`
        })
    }
    return res.status(200).json({
        status: 'seccess',
        message: `Berhasil get data dari id: ${id}`,
        data: rows
    })
    } catch (error) {
        next (error)
    }
}

const CreateData = async (req, res, next) => {
    try{
        const data = {
            nama: req.body.nama,
            harga: req.body.harga
        }
        const query = 'INSERT INTO product (nama,harga) VALUE (?, ?)'
        await db.execute(query, [data.nama, data.harga])
        return res.status(201).json ({
            message: "Berhasil menyimpan data"
        })
    } catch (error) {
        next (error)
    }
}

const UpdateData = async (req, res, next) => {
    try {
        const {id} = req.params;
        const data = {
            nama: req.body.nama,
            harga: req.body.harga
        }

        if (!req.body.nama || !req.body.harga) {
            return res.status(400).json({
                message: 'nama dan harga wajib diisi'
            })
        }

        if (isNaN(req.body.harga)) {
            return res.status(400).json({
                message: 'harga harus berupa angka'
            })
        }

        const query = 'UPDATE product SET nama = ?, harga = ? WHERE id = ?'
        await db.execute(query, [data.nama, data.harga, id])
        return res.status(200).json({
            status: 'seccess', 
            message: 'Berhasil update data'
        })
    } catch (error) {
        next (error)
    }
}

const DeleteData = async (req, res, next) => {
    try {
        const {id} = req.params;
        const query = 'DELETE FROM product WHERE id = ?'
        await db.execute(query, [id])
        return res.status(200).json({
            status: 'seccess',
            message: 'Berhasil delete data'
        })
    } catch (error) {
        next (error)
    }
}

module.exports = {
    TampilData,
    CreateData,
    UpdateData,
    DeleteData,
    TampilById
}