// const { response } = require("express");
// const {Pool} = require("pg") ; 
// const pool=new Pool({
//     user:"postgres",
//     password:"Admin",
//     host:"localhost",
//     port:5432
// })

// pool.query("CREATE DATABASE yt_login_system;").then((response) => {
//     console.log("DATABASE CREATED👌")
//     console.log(response)
    
// }).catch((err) => {
//     console.log(err)
// });

// module.exports=pool;


const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  password: "Admin",     // your DB password
  host: "localhost",
  port: 5432,
  database: "yt_login_system"
});

// Optional: test connection
pool.connect()
  .then(() => console.log("Connected to PostgreSQL..."))
  .catch(err => console.error("DB connection error:", err));

module.exports = pool;  // ✅ export the pool instance


// const createTblQry = `
// CREATE TABLE IF NOT EXISTS accounts (
//   user_id SERIAL PRIMARY KEY,
//   username VARCHAR(50) UNIQUE NOT NULL,
//   password TEXT NOT NULL,
//   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// );
// `;

// // Sends SQL to PostgreSQL
// // Returns a Promise
// pool
//   .query(createTblQry)
//   .then(() => {
// // Runs if query succeeds
// // Table was either:
// // newly created ✅
// // already existed ✅
// // process.exit(0) = clean exit (no hanging process)
//     console.log("Table CREATED / EXISTS 👌");
//     process.exit(0);
//   })
//   .catch((err) => {
//     console.error("ERROR:", err.message);
//     process.exit(1);
//   });

  // module.exports=pool;
