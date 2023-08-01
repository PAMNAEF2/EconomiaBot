module.exports = {
  getInv: (users, message) => {
    let userlist = []
    for(var key of users.items){
      userlist.push([key.cantidad, users[key].nombre]);
    }
    userlist.sort((user1,user2) =>{
      return user2[1] - user1[1] || user2[2] - user1[2]
    })
    return userlist
  }
};