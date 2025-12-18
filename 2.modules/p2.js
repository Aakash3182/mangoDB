// assert module

const assert = require(`assert`)

const x = [
    {
        name: "john"
    }
]

const y = {
    name:"smith"
}

const z =[
    {
        name:"john"
}
]

assert.deepStrictEqual(x,y)