let resposta = document.getElementById('resposta')

let numGer = []
let economico = [], normal = [], elevado = []

function gerNum(qtde, min, max){
    let soma = 0
    for(let i = 0; i < qtde; i++){
        soma += i
        numGer.push(Math.floor(Math.random() * (max - min) + min))
    }
    resposta.innerHTML += `<b>Todos Os Valores Gerados: </b> ${(numGer)} <br>`
    resposta.innerHTML += `Soma de todos os valores: ${soma}<br><br>`
    resposta.innerHTML += '<hr>'
}
function verEconomico(){
    let soma = 0, media= 0.0
    for(let i = 0; i < numGer.length; i++){
        if(numGer[i] >= 1 && numGer[i] <= 50){
            soma += numGer[i]
            economico.push(numGer[i])
        }
    }
    resposta.innerHTML += `<br><b>Tabela - Consumo Econômico<b><br>`
    resposta.innerHTML += `${economico}<br>`
    resposta.innerHTML += `A soma dos valores é: ${soma}<br>`
    media = soma / economico.length
    resposta.innerHTML += `A media dos valores é: ${media.toFixed(2)}<br>`
    resposta.innerHTML += '<hr>'
}
function verNormal(){
    let soma = 0, media= 0.0
    for(let i = 0; i < numGer.length; i++){
        if(numGer[i] >= 51 && numGer[i] <= 100){
            soma += numGer[i]
            normal.push(numGer[i])
        }
    }
    resposta.innerHTML += `<br><b>Tabela - Consumo Econômico<b><br>`
    resposta.innerHTML += `${normal}<br>`
    resposta.innerHTML += `A soma dos valores é: ${soma}<br>`
    media = soma / normal.length
    resposta.innerHTML += `A media dos valores é: ${media.toFixed(2)}<br>`
    resposta.innerHTML += '<hr>'
}
function verElevado(){
    let soma = 0, media= 0.0
    for(let i = 0; i < numGer.length; i++){
        if(numGer[i] >= 101 && numGer[i] <= 150){
            soma += numGer[i]
            elevado.push(numGer[i])
        }
    }
    resposta.innerHTML += '<br><b>Tabela - Consumo Elevado<b><br>'
    resposta.innerHTML += `[${elevado}]<br>`
    resposta.innerHTML += `A soma dos valores é: ${soma}<br>`
    media = soma / elevado.length
    resposta.innerHTML += `A media dos valores é: ${media.toFixed(2)}<br>`
    resposta.innerHTML += '<hr>'
}

function principal(){
    let qtde = 20, min = 1, max = 150  

    // zera os arrays passados para os novos virem
    numGer = []
    economico = []
    normal = []
    elevado = []

    resposta.innerHTML = ''
    
    gerNum(qtde, min, max)
    

    verEconomico()
    verNormal()
    verElevado()
   
}