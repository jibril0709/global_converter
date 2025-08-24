const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// texte -> hex
function textToHex(text) {
    return text
        .split("")
        .map(ch => ch.charCodeAt(0).toString(16).toUpperCase())
        .join(" ");
}

// hex -> texte
function hexToText(hexStr) {
    return hexStr
        .split(" ")
        .map(code => String.fromCharCode(parseInt(code, 16)))
        .join("");
}

rl.question("Texte ou hexadécimal à convertir : ", (input) => {
    rl.question("Conversion (toHex / toText) : ", (choice) => {
        if (choice === "toHex") {
            console.log("Résultat :", textToHex(input));
        } else if (choice === "toText") {
            console.log("Résultat :", hexToText(input));
        } else {
            console.log("Choix invalide !");
        }
        rl.close();
    });
});
