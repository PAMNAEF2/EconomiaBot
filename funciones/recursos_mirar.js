module.exports = {
  getRecursos: (users, message) => {
    let userlist = []
    for(var key in users){
      userlist.push([users[key].nombre, users[key].data.precioventa, users[key].stock])
    }
    userlist.sort((user1,user2) =>{
      return user2[1] - user1[1] || user2[2] - user1[2]
    })
    return userlist
  }
};