const {Pool} =require('pg');

const pool=new Pool({ 
    user:'postgres',
    host:'localhost',
    database:'postgres',
    password:'7112',
    port:5432,
});

const res = await pool.query('SELECT * FROM users');

