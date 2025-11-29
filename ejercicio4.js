const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingresa 3 nombres separados por espacio: ", (entrada) => {

    const nombres = entrada.split(" ");

    console.log("Los nombres son:");
    for (let i = 0; i < nombres.length; i++) {
        console.log(nombres[i]);
    }

    rl.close();

});
