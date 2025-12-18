const mongo = require('mongodb')

// url 
const URL = "mongodb://localhost:27017/dbtest"

const client = new mongo.MongoClient(URL)

    /* 

async function main() {
    await client.connect()
    console.log(`mangodb connected successfully`)
    return "...done "
}

main().then(res => {
    console.log(res)
}).catch(err => console.log(err.message))

    */

module.exports = client