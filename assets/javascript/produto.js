function addProduto(){
    document.getElementById('modal-produto').style.display = 'flex';
}

function fecharModal(){
    document.getElementById('modal-produto').style.display = 'none';
}

window.onclick = function(event){
    let modal = document.getElementById('modal-produto');
    if(event.target === modal) {
        modal.style.display = 'none';
    }
}

function salvarProduto(){
    alert('Produto Adicionado');
}