const mysql=require('mysql2/promise')
const dotenv=require('dotenv')

dotenv.config()

const pool=mysql.createPool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    waitForConnections:true,
    connectionLimit:10,
    queueLimit:0
})

pool.getConnection()
.then(connection=>{
    console.log("berhasil terhubung ke database")
    connection.release()
})
.catch(error=>{
    console.log("gagal berhubung ke database", error)
})

module.exports=pool