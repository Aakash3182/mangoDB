// path module

const path = require('path')
console.log(`path sep =`, path.sep) // index path

//join path 
const filePath = path.join("/home","account","user","profile.png")
console.log(`filename =`, filePath)

//base path
const basePath = path.basename(filePath)
console.log(`basename =`, basePath)

//absolute path
const abPath = path.resolve(__dirname, "data", "text.txt")
console.log(`absolute path = `, abPath)


/*
    path sep = \
filename = \home\account\user\profile.png
basename = profile.png
absolute path =  D:\MangoDB\2.modules\data\text.txt

 */