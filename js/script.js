let tela = document.getElementById('screens');
let bntComecar = document.querySelector('#bntComecar');
let bntEdit = document.querySelector('#bntEdit');
let bntVoltar = document.querySelector('#bntVoltar');
let foot = document.getElementById('foot');
function Tela2() {
    setTimeout(() => {
        tela.style.transform = "translateX(-100vw)";
        foot.style.display = "flex";
    }, 300);
}

function Tela3() {
    setTimeout(() => {
        tela.style.transform = "translateX(-200vw)";
    }, 300);
}

function Voltar() {
    setTimeout(() => {
        tela.style.transform = "translateX(-100vw)";
    }, 300);
}

bntComecar.addEventListener('click', function () { Tela2() });
bntEdit.addEventListener('click', function () { Tela3() });
bntVoltar.addEventListener('click', function () { Voltar() });