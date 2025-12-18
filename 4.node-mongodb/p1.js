const client = require('./dbconnect')

//inserting data into the mongodb collection

let data =[
    {
        name: "john",
        email:"john@gmail.com",
        age:22,
        isAdmin: false
    },
    {
        name: "Tom",
        email:"Tom@gmail.com",
        age:23,
        isAdmin: true
    },
    {
        name: "Mary",
        email:"Mary@gmail.com",
        age:27,
        isAdmin: false
    }
]

async function main() {
    await client.connect()
    console.log(`mongodb connected`)

    // select db
    const db = client.db("dbtest")
    const cl = db.collection("users")
    await cl.insertMany(data)
    return"..done, Data inserted successfully"
}

main().then(res => {
    console.log(rse)
}).catch(err => console.log(err.message))