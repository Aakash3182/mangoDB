const userRoute = require('express').Router()
const{addUser, readAll, readSingle, updateUser, deleteUser} = require('./user_controller')

//add user 
userRoute.post(`/add`, addUser)

//read all user 
userRoute.get(`/all`, readAll)

//read single user 
userRoute.get(`/single/:id`, readSingle)

//update user 
userRoute.patch(`/update/:id`, updateUser)

//delete user 
userRoute.delete(`/delete/:id`, deleteUser)

module.exports = userRoute