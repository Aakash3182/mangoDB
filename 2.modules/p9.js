const dns = require('dns')

dns.resolve4("www.facebook.com", function (err, address, family) {
  if (err) throw err;

  data.forEach(item => {
    dns.reverse(item, function (err, host) {
      if (err) throw err
      console.log(`reverse dns = `, item, ":", JSON.stringify(host));
    });
  });
});
