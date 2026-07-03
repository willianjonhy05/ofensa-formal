document.addEventListener('DOMContentLoaded', () => {
    const textoOfensa = document.getElementById('texto-ofensa');
    const btnGerar = document.getElementById('btn-gerar');
    const btnCopiar = document.getElementById('btn-copiar');
    
    let ultimaFraseIndex = -1;

    // Função para sortear frase
    function gerarOfensa() {
        let novoIndex;
        
        // Evita que a mesma frase saia duas vezes seguidas
        do {
            novoIndex = Math.floor(Math.random() * frasesFormais.length);
        } while (novoIndex === ultimaFraseIndex);

        ultimaFraseIndex = novoIndex;
        const frase = frasesFormais[novoIndex];
        
        // Efeito de fade simples
        textoOfensa.style.opacity = 0;
        setTimeout(() => {
            textoOfensa.innerText = frase;
            textoOfensa.style.opacity = 1;
            atualizarLinksSociais(frase);
        }, 200);
    }

    // Função para copiar texto
    async function copiarTexto() {
        const frase = textoOfensa.innerText;
        if (ultimaFraseIndex === -1) return;

        try {
            await navigator.clipboard.writeText(frase);
            
            // Feedback visual no botão
            const iconeOriginal = btnCopiar.innerHTML;
            btnCopiar.innerHTML = '<i class="fas fa-check" style="color: #4ade80;"></i>';
            setTimeout(() => {
                btnCopiar.innerHTML = iconeOriginal;
            }, 2000);
        } catch (err) {
            console.error('Falha ao copiar: ', err);
        }
    }

    // Configuração dos links de compartilhamento
    function atualizarLinksSociais(frase) {
        const siteUrl = 'https://ofensaformal.vps7985.panel.icontainer.cloud/';
        const encodedFrase = encodeURIComponent(`"${frase}" - Gerado no site Ofensa Formal`);
        const encodedSiteUrl = encodeURIComponent(siteUrl);

        // WhatsApp: incluir frase + link
        document.getElementById('share-whatsapp').href = `https://wa.me/?text=${encodedFrase}%20${encodedSiteUrl}`;

        // Telegram: suporta url + text
        document.getElementById('share-telegram').href = `https://t.me/share/url?url=${encodedSiteUrl}&text=${encodedFrase}`;

        // Twitter: text + url
        document.getElementById('share-twitter').href = `https://x.com/intent/tweet?text=${encodedFrase}&url=${encodedSiteUrl}`;

        // Facebook: usar u (url) e quote para incluir a frase
        document.getElementById('share-facebook').href = `https://www.facebook.com/sharer/sharer.php?u=${encodedSiteUrl}&quote=${encodedFrase}`;
        
    }

    // Event Listeners
    btnGerar.addEventListener('click', gerarOfensa);
    btnCopiar.addEventListener('click', copiarTexto);
});