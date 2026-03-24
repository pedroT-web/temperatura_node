async function fnCosumoApiCidade(city) {
    const resp = await fetch(`http://localhost:3000/clima/${city}`, { method: "GET" })
    const statusResp = resp.status

    if (statusResp == 401) {
        console.log("Deu Erro Na Consulta")
    } else {
        const dadosResp = await resp.json()
        document.getElementById("nomeCidade").innerHTML = `${dadosResp.location.name}`
    }

}

const btnPesquisar = document.getElementById("botaoEnviar")
btnPesquisar.addEventListener("click", () => {
    const cidade = document.getElementById("pesquisarCidade")
    fnCosumoApiCidade(cidade.value.toLowerCase().replace(/\s/g, '%20'))

    cidade.value = ""
})