const conStr = require('./dbconnect')
const assert = require('./assert')

//create database
conStr.connect(function (err){
    if(err) assert.deepStrictEqual(err);

    //sql query
    let q = `CREATE DATABASE DBUSERS`

    //EXE
    conStr.querry
    
})