// dns => domain name system (URL)

const dns = require('dns')

dns.lookup("www.facebook.com", function(err,address,family) {
    if(err) throw err;

    console.log(`address =`, address)
    console.log(`family =`, family)
    
    //host address
    dns.lookupService(address,22,function(err,host,service) {
        if(err) throw err
        console.log(`host =`, host)
        console.log(`service =`, service)

    })
})

/*
www.facebook.com
address = 157.240.23.35
famil = 4
host = edge-star-mini-shv-01-maa2.facebook.com
service = ssh

*/
