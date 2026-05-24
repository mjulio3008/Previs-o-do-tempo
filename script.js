
const key = '98db926d71d6b178f901405158611900';


function atualizarTela(dados) {
    document.querySelector('.city').innerHTML = `Tempo em ${dados.name}`;
    document.querySelector('.temp').innerHTML = `${Math.round(dados.main.temp)}\u00B0C`;
    document.querySelector('.text-previsao').innerHTML = `Tempo: ${dados.weather[0].description}`;
    document.querySelector('.umidade').innerHTML = `Umidade: ${dados.main.humidity}%`;
    document.querySelector('.previsao').src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}@2x.png`;
    document.querySelector('.previsao').alt = dados.weather[0].description;
}

async function buscarCidade(cidade) {
    if (!cidade.trim()) {
        alert('Digite o nome de uma cidade.');
        return;
    }

    try {
        const resposta = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cidade)}&appid=${key}&units=metric&lang=pt_br`);
        const dados = await resposta.json();

        if (!resposta.ok) {
            alert('Cidade nao encontrada.');
            return;
        }

        atualizarTela(dados);
    } catch (erro) {
        alert('Nao foi possivel buscar a previsao agora.');
    }
}

function cliqueiNoBotao() {
    const cidade = document.querySelector('.input-city').value;
    buscarCidade(cidade);
}
