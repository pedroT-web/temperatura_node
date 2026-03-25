async function fnCosumoApiCidade(city) {
    const resp = await fetch(`http://localhost:3000/clima/${city}`, { method: "GET" })
    const statusResp = resp.status

    if (statusResp == 401) {
        console.log("Deu Erro Na Consulta")
    } else {
        const dadosResp = await resp.json()
        const temperaturaAtual = dadosResp.current.temp_c

        document.getElementById("nomeCidade").innerHTML = `${dadosResp.location.name}`

        console.log(dadosResp)
        document.getElementById("grau_dia").innerText = `${temperaturaAtual}°C`

        const caminhoArrayDiaAtual = dadosResp.forecast.forecastday[0].day

        const tempMax = caminhoArrayDiaAtual.maxtemp_c
        console.log(tempMax)
        document.getElementById("temperaturaMax").innerText = `Temp. Máx: ${tempMax}°C`

        const tempMin = caminhoArrayDiaAtual.mintemp_c
        document.getElementById("temperaturaMin").innerText = `Temp. Mín: ${tempMin}°C`

        const umidade = caminhoArrayDiaAtual.avghumidity
        document.getElementById("umidade").innerText = `Umidade: ${umidade}%`


        const vento = caminhoArrayDiaAtual.maxwind_kph
        document.getElementById("ventania").innerText = `Vento: ${vento} km/h`

        const caminhoArrayDias = dadosResp.forecast.forecastday
        console.log(caminhoArrayDias)
        const localCards = document.querySelector(".container_cards_dias")
        for (i = 1; i <= 5; i++) {

            console.log(caminhoArrayDias[i].date)
            let card = `
            <div class="glass-card p-4 card_dias">
                <div class="container_dia mb-2 align-items-center">
                    <h2 class="text-white fs-6 proximoDia">${caminhoArrayDias[i].date}</h2>
                </div>
                <label class="tempMaxDias" id="data_atual">Temp. Máx: ${caminhoArrayDias[i].day.maxtemp_c}°C</label>
                <label class="tempMaxDias" id="data_atual">Temp. Máx: ${caminhoArrayDias[i].day.mintemp_c}°C</label>
                <label class="tempMaxDias" id="data_atual">Temp. Máx: ${caminhoArrayDias[i].day.avghumidity}%</label>
                <label class="tempMaxDias" id="data_atual">Temp. Máx: ${caminhoArrayDias[i].day.maxwind_kph}%</label>
            </div>
            `

            localCards.innerHTML += card
        }
    }

}

const btnPesquisar = document.getElementById("botaoEnviar")
btnPesquisar.addEventListener("click", () => {
    const cidade = document.getElementById("pesquisarCidade")
    fnCosumoApiCidade(cidade.value.toLowerCase().replace(/\s/g, '%20').normalize('NFD').replace(/[\u0300-\u036f]/g, ''))

    document.getElementById("textoTemperatura").innerText = "Clima Atual"
    cidade.value = ""



    const diasSemana = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
    const diaSemana = new Date().getDay()
    const dataAtual = new Date().toLocaleDateString('pt-BR', { day: "numeric", month: "long", year: "numeric" })
    document.getElementById("data_atual").innerText = ` ${diasSemana[diaSemana]} , ${dataAtual} `
})

