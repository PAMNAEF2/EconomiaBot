let servidores_cooldown = new Map();
let puntos_cooldown = new Map();

function verificar(guild, user){
    if(servidores_cooldown.has(guild)){
        if(servidores_cooldown.get(guild).includes(user)){
            return true
        }
        return false
    
    }else{
        servidores_cooldown.set(guild, [])
        return false
    }
}

function agregar(guild, user){
    servidores_cooldown.get(guild).push(user)
    setTimeout( () => {
        remover(guild, user)
    }, 8640000)
}

function agregar2sem(guild, user){
    servidores_cooldown.get(guild).push(user)
    setTimeout( () => {
        remover(guild, user)
    }, 1209600000)
}

function agregar2(guild, user){
    servidores_cooldown.get(guild).push(user)
    setTimeout( () => {
        remover(guild, user)
    }, 10000)
}

function remover(guild, user){
    let servidores = servidores_cooldown.get(guild)
    servidores.splice(servidores.indexOf(user), 1)
}

function verificarpuntos(guild, user){
    if(puntos_cooldown.has(guild)){
        if(puntos_cooldown.get(guild).includes(user)){
            return true
        }
        return false
    
    }else{
        puntos_cooldown.set(guild, [])
        return false
    }
}

function agregarpuntos(guild, user){
    puntos_cooldown.get(guild).push(user)
    setTimeout( () => {
        removerpuntos(guild, user)
    }, 18000000)
}

function removerpuntos(guild, user){
    let servidores = puntos_cooldown.get(guild)
    servidores.splice(servidores.indexOf(user), 1)
}

module.exports = {
    verificar,
    agregar,
    remover,
    agregar2sem,
    agregar2,
    verificarpuntos,
    agregarpuntos,
    removerpuntos
}