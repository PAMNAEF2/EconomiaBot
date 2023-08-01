let servidores_cooldown_cobrar = new Map();

function verificar(guild, user){
    if(servidores_cooldown_cobrar.has(guild)){
        if(servidores_cooldown_cobrar.get(guild).includes(user)){
            return true
        }
        return false
    
    }else{
        servidores_cooldown_cobrar.set(guild, [])
        return false
    }
}

function agregar(guild, user){
    servidores_cooldown_cobrar.get(guild).push(user)
    setTimeout( () => {
        remover(guild, user)
    }, 86400000)
}

function remover(guild, user){
    let servidores = servidores_cooldown_cobrar.get(guild)
    servidores.splice(servidores.indexOf(user), 1)
}

module.exports = {
    verificar,
    agregar,
    remover,
}