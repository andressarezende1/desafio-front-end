function consultaCEP() {
    let cep = document.getElementById('cep').value;
    let url = 'https://viacep.com.br/ws/' +  cep + '/json/';
    fetch(url)
        .then(response => response.json())
        .then(data => {
                if(data.erro) {
                    alert("CEP nã encontrado!");
                    return;
                }
            document.getElementById('address').value = data.logradouro;
            document.getElementById('number').value = data.unidade;
            document.getElementById('complement').value = data.complemento;
            document.getElementById('bairro').value = data.bairro;
            document.getElementById('municipio').value = data.localidade;
            document.getElementById('estado').value = data.uf;
        })
        .catch (error => console.error('Erro ao consultar o CEP', error));
}
