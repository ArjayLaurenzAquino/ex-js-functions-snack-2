// Snack 1

function somma1(numero1, numero2) {
    let risultato = numero1 + numero2
    console.log(`La somma di ${numero1} e ${numero2} è uguale a ${risultato}`)
}

somma1(2, 5)

let somma2 = function (numero1, numero2) {
    let risultato = numero1 + numero2
    console.log(`La somma di ${numero1} e ${numero2} è uguale a ${risultato}`)
}

somma2(3, 7)

let somma3 = (numero1, numero2) => {
    let risultato = numero1 + numero2
    console.log(`La somma di ${numero1} e ${numero2} è uguale a ${risultato}`)
}

somma3(9, 20)


// Snack 2

let quadrato = (numero) => {
    let risultato = numero * numero
    console.log(`Il quadrato di ${numero} è ${risultato}`)
}

quadrato(9)

// Snack 3

function eseguiOperazione(numero1, numero2, operazione) {
    let risultato = operazione(numero1, numero2)
    console.log(risultato)
}

eseguiOperazione(2, 10, somma1)

// Snack 4 

function creaTimer(secondi) {
    let tempo = () => console.log('Tempo scaduto!')
    setTimeout(tempo, secondi)

}

creaTimer(5000)