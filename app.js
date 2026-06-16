let lNumSecret = [];
let nSecreto = gnS();
let tentativas = 1

function eTT(tag,txt){
    let camp = docment.querySelector(tag);
    camp.innerHTML = txt;
    rsponsiveVoice.speak(txt, 'Brazilian Portuguese famele',);
}

function exTXT(){
    eTT('h1', 'Número secreto');
    eTT('p', 'Tente adivinhar o número secreto entre 1 e 100!');
}

function vChute (){
    let chute = document.querySelector('input').value;
    let ptent = tentativas > 1 ? 'tentativas' : 'tentativa';
    if(chute == nSecreto){
        eTT('h1', `Parabéns! Você acertou em ${tentativas} ${ptent}!`);
        eTT('p', 'O número secreto era ' + nSecreto);
    } else {
        if(chute < nSecreto){
             eTT('p', 'o número é maior');
        } else {
            eTT('p', 'o número é menor');  
        }
        tentativas++;
        limpcamp();
    }
}
function gnS(){
    let nChose = parseInt(Math.random() * 100 + 1);
    if (lNumSecret.includes(nChose)) {
        return gnS();
    } else {
        lNumSecret.push(nChose);
        return nChose;
    }
}

function limpcamp (){
    chute = document.querySelector('input');
    chute.value = '';
}

function resetGame(){
    nSecreto = gnS();
    tentativas = 1;
    limpcamp();
    exTXT();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}