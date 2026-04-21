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

let quadrato = (numero) => numero * numero


quadrato(9)

// Snack 3

function eseguiOperazione(numero1, numero2, operazione) {
    let risultato = operazione(numero1, numero2)
    console.log(risultato)
}

eseguiOperazione(2, 10, somma1)

// Snack 4 

/*function creaTimer(secondi) {
    let tempo = () => console.log('Tempo scaduto!')
    setTimeout(tempo, secondi)

}

creaTimer(5000)*/

// Snack 5

/*function stampaOgniSecondo(messaggio) {

    let intervallo = setInterval(messaggio, 1000)
    const stop = () => {
        clearInterval(intervallo)
        console.log('Intervallo scaduto a 5 secondi')
    }
    setTimeout(stop, 5000)

}*/




// Snack 6

function creaContatoreAutomatico(intervallo) {
    let count = 0;
    return () => {
        setInterval(() => {
            count++;
            console.log(`Il contatore è arrivato a ${count}`);
        }, intervallo)
    }
}

const contaOgniSecondo = creaContatoreAutomatico(1000);
// contaOgniSecondo()

// Snack 7

/*function eseguiEFerma(messaggio, intervallo, durata) {

    const intervalId = setInterval(() => {
        console.log(messaggio)
    }, intervallo);

    setTimeout(() => {

        clearInterval(intervalId)

    }, durata)

}

eseguiEFerma('Sto eseguendo...', 1000, 5000)*/

// Snack 8

function contoAllaRovescia(n) {

    let number = n
    let intervalId = setInterval(() => {
        if (number > 0) {
            console.log(number);
            number--;
        } else {
            console.log('Tempo scaduto!')
            clearInterval(intervalId)
        }
    }, 1000)


}

contoAllaRovescia(5)

// Snack 9

function sequenzaOperazioni(operazioni, intervallo) {

    operazioni.forEach((operazione, index) => {
        setTimeout(() => {
            operazione()
        }, intervallo * index)
    });

}

sequenzaOperazioni([

    () => console.log('Operzione 1'),
    () => console.log('Operzione 2'),
    () => console.log('Operzione 3')

], 2000)

// Snack 10

function creaThrottler(func, tempo) {

    let ultimaEsecuzione = 0

    return function (...args) {

        const ora = Date.now()

        if (ora - ultimaEsecuzione >= tempo) {
            ultimaEsecuzione = ora
            func(...args)
        }
    }

}

const throttledLog = creaThrottler(() => console.log("Eseguito!"), 2000);

throttledLog(); // ✅ "Eseguito!"
throttledLog(); // ❌ Ignorato (chiamato troppo presto)
setTimeout(throttledLog, 2500); // ✅ "Eseguito!" (dopo 2.5 secondi)