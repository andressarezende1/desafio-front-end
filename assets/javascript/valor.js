    document.addEventListener('DOMContentLoaded', function(){
        const qtdInput = document.getElementById('qtd');
        const valorUniInput = document.getElementById('valor-uni');
        const valorTotalInput = document.getElementById('valor-total');

        function calcularValorTotal() {
            const qtd = parseFloat(qtdInput.value) || 0;
            const valorUnitario = parseFloat(valorUniInput.value) || 0;
            const total = qtd * valorUnitario;
            valorTotalInput.value = total.toFixed(2);
        }

        qtdInput.addEventListener('input', calcularValorTotal);
        valorUniInput.addEventListener('input', calcularValorTotal);
    });
    