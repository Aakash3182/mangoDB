const cluster = require('cluster')

if(cluster.isWorker) {
    console.log(`new thread is created and running...`)
} else {
    // individual threads being created
    cluster.fork()
    cluster.fork()
    cluster.fork()
}