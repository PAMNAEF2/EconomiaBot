module.exports = {
  getTienda: (users, message) => {
    let userlist = []
    for(var key in users){
      /*let usuario = message.guild.members.cache.has(key) ? message.guild.members.cache.get(key).user.tag : `Salio (${key})`*/
      userlist.push([users[key].objeto, users[key].data.precio, users[key].stock])
    }
    userlist.sort((user1,user2) =>{
      return user2[1] - user1[1] || user2[2] - user1[2]
    })
    return userlist
  }
};