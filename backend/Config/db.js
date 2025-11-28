import mysql from 'mysql2';

const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'password',
    database:'todo2'
});

db.connect((err) => {
    if(err){
        console.error("Mysql connection failed",err);
    }
    else{
        console.log("Mysql connected successfully");
    }
})

export default db;