module.exports = {
    getRank: (users, message) => {
      let userlist = []
      for(var key in users){
        userlist.push([users[key].user_id, users[key].banco, users[key].efectivo])
      }
      userlist.sort((user1,user2) =>{ 
        if((user1[1]+user1[2]) > (user2[1]+user2[2])){
          return -1;  
        } 
        if ((user1[1]+user1[2]) < (user2[1]+user2[2])){ 
          return 1;
        }  
        return 0;
      })
      return userlist
    }
  };