module.exports = {
    getPda: (users, message) => {
      let userlist = []
      for(var key in users){
        userlist.push([users[key]._id, users[key].multa_dinero, users[key].articulo, users[key].multa, users[key].vigente]) 
      }
      userlist.sort((user1,user2) =>{
        return user2[1] - user1[1] || user2[2] - user1[2]
      })
      return userlist
    }
  };