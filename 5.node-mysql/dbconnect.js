const mysql = require('mysql')
const assert = require('assert')

// connection object
const conStr = mysql.createConnection({
    host : "localhost",
    user: "root",
    password:"password",
    database: "dbusers"
})

/*

// connection method
conStr.connect(function(err){
    if(err) AssertionError.deepStrictEqual(err,null)
        console.log(`mysqldb connected`)
})

*/

Module.exports = conStr