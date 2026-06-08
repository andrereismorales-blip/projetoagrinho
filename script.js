document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-agrinho');
    const mensagemSucesso = document.getElementById('mensagem-sucesso');

    form.addEventListener('submit', (e) => {
        // Impede a página de recarregar
        e.preventDefault();

        // Captura os dados digitados (Pronto para conectar a um servidor futuramente)
        const dadosProjeto = {
            nome: document.getElementById('nome-projeto').value,
            professor: document.getElementById('nome-professor').value,
            linkDrive: document.getElementById('link-drive').value,
            descricao: document.getElementById('descricao').value
        };

        // Simulação de envio com animação fluida
        form.style.opacity = '0';
        
        setTimeout(() => {
            form.classList.add('escondido');
            mensagemSucesso.classList.remove('escondido');
            mensagemSucesso.style.opacity = '0';
            
            // Efeito suave de fade-in para a mensagem de sucesso
            setTimeout(() => {
                mensagemSucesso.style.transition = 'opacity 0.5s ease';
                mensagemSucesso.style.opacity = '1';
            }, 50);
            
            console.log("Inscrição Registrada com Sucesso:", dadosProjeto);
        }, 300);
    });
});
