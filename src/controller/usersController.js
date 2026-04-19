const db = require('../config/db')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { addToBlacklist } = require('../utils/tokenBlacklist')

const TampilDataUser = async (req, res, next) => {
    try{
        const query = "SELECT * FROM tb_users"
        const [rows] = await db.execute(query)
        await res.status(200).json({
            message: 'Berhasil Menampilkan Data',
            data: rows
        })
    }catch (error) {
        next (error)
    }
}

const TampilDataUserById = async (req,res, next) => {
    try{
        const {id} = req.params
        const query = "SELECT * FROM tb_users WHERE id = ?"
        const [rows] = await db.execute(query, [id])
        if (rows.length === 0 ) {
            await res.status(404).json({
                status: "error",
                message: `data dengan id: ${id} tidak dapat ditemukan`
            })
        }
        return res.status(200).json({
            message: `Berhasil Menampilkan data pada id: ${id}`,
            data: rows
        })
    }catch (error){
        next (error)
    }
}

const CreateDataUser = async (req, res, next) => {
    try{
        const data = {
            nama: req.body.nama,
            email: req.body.email,
            password: req.body.password,
            role: req.body.role
        }

        if (!data.nama || !data.password || !data.email || !data.role) {
            return res.status(400).json({
                status: 'error',
                message: 'nama, email, password, dan role wajib diisi'
            })
        }

        const hashing = await bcrypt.hash(data.password, 10)
        const query = "INSERT INTO tb_users (nama, email, password, role) VALUES (?,?,?,?)"
        await db.execute (query, [data.nama, data.email, hashing, 'user' ])
        return res.status(201).json({
            status: 'success',
            message: "Registerasi berhasil"
        })
    } catch (error) {
        next (error)
    }
}

const login = async (req, res, next) => {
    try{
        const {nama, email, password, role} = req.body

        if (!nama || !email || !password || !role) {
            return res.status(400).json ({
                message: 'semua data wajib di isi'
            })
        }

        // cek nama mu di sini
        const query = 'SELECT * FROM tb_users WHERE nama = ?'
        const [rows] = await db.execute(query, [nama])

        if (rows.length === 0) {
            return res.status(401).json({
                message: 'Nama atau Password salah'
            })
        }

        const user = rows[0];

        // bandingkan password mu di sini dengan password database
        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(401).json ({
                message: 'Nama atau Password salah'
            })
        }

        // buat token mu untuk user
        const token = jwt.sign(
            {id: user.id,
             nama: user.nama,
             role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        return res.status(200).json({
            message: 'login berhasil',
            token: token
        })
        
    } catch (error) {
        next (error);
    }
}

const logout = (req,res) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(400).json ({
            message: 'token tidak ditemukan'
        })
    }

    addToBlacklist(token)

    return res.status(200).json({
        message: 'Logout berhasil'
    })
}

    

const UpdateDataUser = async (req, res, next) => {
    try{
        const {id} = req.params 
        const data = {
            nama: req.body.nama,
            email: req.body.email,
            password: req.body.password,
            role: req.body.role
        }

        if (!req.body.nama || !req.body.email || !req.body.password || !req.body.role) {
            return res.status(400).json({
                message: 'semua data wajib di isi'
            })
        }

        const query = "UPDATE tb_users SET nama = ?, email = ?, password = ?, role = ? WHERE id = ?"
        await db.execute (query, [data.nama, data.email, data.password, data.role, id])
        return res.status(200).json({
            message: `Berhasil Update data pada id: ${id}`
        })
    } catch (error) {
        next (error)
    }
}

const DeleteDataUser = async (req,res) => {
    try{
        const {id} = req.params
        const query = "DELETE FROM tb_users WHERE id = ?"
        await db.execute(query, [id])
        return res.status(200).json({
            message: `Berhasil Menghapus data pada id: ${id}`
        })
    }catch (error) {
        throw error
    }
}

module.exports = {
    TampilDataUser,
    TampilDataUserById,
    CreateDataUser,
    login,
    logout,
    UpdateDataUser,
    DeleteDataUser
}