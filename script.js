// ===============================
// CENAS
// ===============================



const scenes = {

    scene1: [
        "Você desperta dentro de uma casa que não reconhece. A arquitetura parece normal, mas a luz não tem fonte. A sala tem duas portas: uma azul e uma vermelha.",
        "Abrir a porta azul",
        "Abrir a porta vermelha",
        "img/CASA1.png"
    ],


    // PORTA AZUL
    scene2: [
        "A porta azul leva a um corredor estreito que parece maior por dentro do que por fora.",
        "Seguir pelo corredor",
        "Voltar para a sala",
        "img/CASA2.png"
    ],

    scene3: [
        "O corredor se alarga e termina em uma janela enorme, mostrando um céu lilás.",
        "Olhar pela janela",
        "Tentar abrir a janela",
        "img/CASA3.png"
    ],

    scene4: [
        "Você volta para a sala, mas ela está diferente. Agora há quadros nas paredes, todos em branco.",
        "Tocar um quadro",
        "Ignorar e observar a sala",
        "img/CASA4.png"
    ],


    // PORTA VERMELHA
    scene5: [
        "A porta vermelha abre para uma cozinha impecável. Uma chaleira está apitando, embora o fogão esteja desligado.",
        "Levantar a chaleira",
        "Abrir os armários",
        "img/CASA5.png"
    ],

    scene6: [
        "Ao pegar a chaleira, ela para de apitar. Dentro dela há uma chave metálica.",
        "Pegar a chave",
        "Largar a chaleira",
        "img/CASA6.png"
    ],

    scene7: [
        "Os armários estão vazios, exceto por um envelope com seu nome.",
        "Abrir o envelope",
        "Guardar para depois",
        "img/CASA7.png"
    ],


    // RAMOS PROFUNDOS
    scene8: [
        "Ao olhar pela janela, você vê a casa do lado de fora — mas de forma impossível, como se estivesse flutuando no céu.",
        "Bater na janela",
        "Voltar para o corredor",
        "img/CASA8.png"
    ],

    scene9: [
        "A janela está trancada. Há algo escrito no vidro: 'A casa te conhece.'",
        "Encostar o rosto",
        "Afastar-se imediatamente",
        "img/CASA9.png"
    ],

    scene10: [
        "Ao tocar o quadro, uma imagem aparece: você dormindo em uma cama que não reconhece.",
        "Tocar a imagem",
        "Recusar-se a olhar mais",
        "img/CASA10.png"
    ],

    scene11: [
        "Você observa a sala. Agora há uma porta nova, sem maçaneta.",
        "Tentar abrir a porta sem maçaneta",
        "Chamar por alguém",
        "img/CASA11.png"
    ],

    scene12: [
        "A chave vibra em sua mão, como se respondesse a algo.",
        "Usar a chave em qualquer porta",
        "Guardar a chave",
        "img/CASA6.png"
    ],

    scene13: [
        "O envelope contém uma frase escrita à mão: 'Não acredite na quarta porta.'",
        "Procurar a quarta porta",
        "Rasgar o envelope",
        "img/CASA13.png"
    ],


    // ===============================
    // FINAIS
    // ===============================

    final1: [
        "Ao bater na janela, ela se parte. Você cai em um céu sem chão. A casa observa enquanto você desaparece na luz lilás.",
        "",
        "",
        "img/CASA_FINAL1.jpg"
    ],

    final2: [
        "Você encosta o rosto no vidro. A casa muda ao seu redor e você percebe que está dentro de um sonho que não é seu.",
        "",
        "",
        "img/CASA_FINAL2.jpg"
    ],

    final3: [
        "Ao tocar a imagem, você acorda exatamente na cama mostrada no quadro. A casa sumiu, mas a sensação de ser observado permanece.",
        "",
        "",
        "img/CASA_FINAL3.jpg"
    ],

    final4: [
        "A porta sem maçaneta se abre sozinha. Do outro lado, só há escuridão. Você entra — e a casa finalmente descansa.",
        "",
        "",
        "img/CASA_FINAL4.jpg"
    ],

    final5: [
        "Você usa a chave em uma porta aleatória. Ela abre para uma saída. Quando olha para trás, a casa já não existe.",
        "",
        "",
        "img/CASA_FINAL5.jpg"
    ],

    final6: [
        "Você encontra a quarta porta. Quando a toca, o mundo reinicia ao redor. A casa está viva. E agora, você faz parte dela.",
        "",
        "",
        "img/CASA_FINAL6.jpg"
    ],

    final7: [
        "Ao rasgar o envelope, a casa escurece. A luz se apaga como se você tivesse quebrado uma regra essencial.",
        "",
        "",
        "img/CASA_FINAL7.jpg"
    ]
};



// ===============================
// SISTEMA DE PROGRESSÃO
// ===============================

// Cena inicial
let currentScene = "scene1";

function loadScene(key) {
    const scene = scenes[key];
    if (!scene) return;

    document.getElementById("text").textContent = scene[0];
    document.getElementById("btn1").textContent = scene[1];
    document.getElementById("btn2").textContent = scene[2];
    document.getElementById("img").src = scene[3];

    currentScene = key;

    // Se for final, desabilita botões
    if (scene[1] === "" && scene[2] === "") {
        document.getElementById("btn1").style.display = "none";
        document.getElementById("btn2").style.display = "none";
    } else {
        document.getElementById("btn1").style.display = "inline-block";
        document.getElementById("btn2").style.display = "inline-block";
    }
}


// MAPA DE CAMINHOS (árvore de decisões)
const transitions = {

    // scene1
    "scene1:Abrir a porta azul": "scene2",
    "scene1:Abrir a porta vermelha": "scene5",

    // scene2
    "scene2:Seguir pelo corredor": "scene3",
    "scene2:Voltar para a sala": "scene4",

    // scene3
    "scene3:Olhar pela janela": "scene8",
    "scene3:Tentar abrir a janela": "scene9",

    // scene4
    "scene4:Tocar um quadro": "scene10",
    "scene4:Ignorar e observar a sala": "scene11",

    // scene5
    "scene5:Levantar a chaleira": "scene6",
    "scene5:Abrir os armários": "scene7",

    // scene6
    "scene6:Pegar a chave": "scene12",
    "scene6:Largar a chaleira": "scene5",

    // scene7
    "scene7:Abrir o envelope": "scene13",
    "scene7:Guardar para depois": "scene5",

    // scene8
    "scene8:Bater na janela": "final1",
    "scene8:Voltar para o corredor": "scene2",

    // scene9
    "scene9:Encostar o rosto": "final2",
    "scene9:Afastar-se imediatamente": "scene2",

    // scene10
    "scene10:Tocar a imagem": "final3",
    "scene10:Recusar-se a olhar mais": "scene4",

    // scene11
    "scene11:Tentar abrir a porta sem maçaneta": "final4",
    "scene11:Chamar por alguém": "scene1",

    // scene12
    "scene12:Usar a chave em qualquer porta": "final5",
    "scene12:Guardar a chave": "scene1",

    // scene13
    "scene13:Procurar a quarta porta": "final6",
    "scene13:Rasgar o envelope": "final7"
};



// ===============================
// FUNÇÃO DOS BOTÕES
// ===============================
function step(buttonNumber) {

    const scene = scenes[currentScene];

    const choice = buttonNumber === 1 ? scene[1] : scene[2];

    const nextKey = transitions[currentScene + ":" + choice];

    if (nextKey) loadScene(nextKey);
}


// ===============================
// INÍCIO
// ===============================
window.onload = () => {
    loadScene("scene1");

    document.getElementById("btn1").onclick = () => step(1);
    document.getElementById("btn2").onclick = () => step(2);
};
