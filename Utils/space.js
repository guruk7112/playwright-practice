const {Client} =require('pg');

const client=new Client({
    user:'postgres',
    host:'localhost',
    database:'postgres',
    password:'7112',
    port:5432,
});

async function runquery(){
await client.connect();

const res=await client.query('select * from login_credentials');
console.log(res.rows);

await client.end();
}
runquery();
