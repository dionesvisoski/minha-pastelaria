// ========== OBJETO COM TODOS OS ITENS DO CARDÁPIO ==========
// Organizado por categoria, cada item tem nome, preço e opcionalmente sabores disponíveis
const itens = {
    // Pastéis tradicionais simples
    tradicionais: [
        { nome: 'CARNE', preco: 10.00 },
        { nome: 'QUEIJO', preco: 10.00 },
        { nome: 'PIZZA', preco: 13.00 },
        { nome: 'FRANGO-CATUPIRY', preco: 13.00 },
        { nome: 'FRANGO-JILÓ', preco: 13.00 },
        { nome: 'PALMITO', preco: 13.00 },
        { nome: 'CALABREZA', preco: 13.00 },
        { nome: 'PRESUNTO MUSSARELA', preco: 11.00 },
        { nome: 'CARNE-SECA', preco: 16.00 },
        { nome: 'MUSSARELA', preco: 10.00 },
        { nome: 'HOT DOG', preco: 16.00 },
        { nome: 'GAIROVA', preco: 16.00 },
        { nome: 'BACON', preco: 13.00 }
    ],
    // Pastéis com combinações de ingredientes
    mistos: [
        { nome: 'CARNE-MILHO', preco: 14.00 },
        { nome: 'CARNE-BACON', preco: 16.00 },
        { nome: 'CARNE-AZEITONA', preco: 14.00 },
        { nome: 'CARNE-CATUPIRY', preco: 15.00 },
        { nome: 'CARNE-QUEIJO', preco: 16.00 },
        { nome: 'CARNE-MUSSARELA', preco: 16.00 },
        { nome: 'CARNE-CALABREZA', preco: 17.00 },
        { nome: 'CARNE-PALMITO', preco: 18.00 },
        { nome: 'CARNE-GAIROVA', preco: 19.00 },
        { nome: 'CARNE-PIZZA', preco: 19.00 },
        { nome: 'CARNE-PIZZA-BACON', preco: 22.00 },
        { nome: 'CARNE-QUEIJO-MILHO-BACON', preco: 24.00 },
        { nome: 'CARNE-OVO', preco: 14.00 },
        { nome: 'CARNE-QUEIJO-OVO', preco: 19.00 },
        { nome: 'CAPRESE', preco: 18.00 },
        { nome: 'QUEIJO-MILHO', preco: 14.00 },
        { nome: 'QUEIJO-AZEITONA', preco: 14.00 },
        { nome: 'QUEIJO-BACON', preco: 16.00 },
        { nome: 'QUEIJO-CATUPIRY', preco: 15.00 },
        { nome: 'QUEIJO-PALMITO', preco: 18.00 },
        { nome: 'QUEIJO-MUSSARELA', preco: 18.00 },
        { nome: 'QUEIJO-CALABREZA', preco: 17.00 },
        { nome: 'QUEIJO-FRANGO', preco: 18.00 },
        { nome: 'PIZZA-AZEITONA', preco: 15.00 },
        { nome: 'PIZZA-CATUPIRY', preco: 16.00 },
        { nome: 'PIZZA-BACON', preco: 16.00 },
        { nome: 'PIZZA-QUEIJO', preco: 18.00 },
        { nome: 'PIZZA-CATUPIRY-BACON', preco: 18.00 },
        { nome: 'PIZZA-PALMITO', preco: 18.00 },
        { nome: 'PIZZA-CALABREZA', preco: 18.00 },
        { nome: 'FRANGO-BACON', preco: 16.00 },
        { nome: 'FRANGO-CATUPIRY-BACON', preco: 18.00 },
        { nome: 'FRANGO-MUSSARELA', preco: 18.00 },
        { nome: 'FRANGO-PALMITO', preco: 18.00 },
        { nome: 'FRANGO-PIZZA', preco: 18.00 },
        { nome: 'FRANGO-GAIROVA', preco: 19.00 },
        { nome: 'PALMITO-BACON', preco: 18.00 },
        { nome: 'PALMITO-MUSSARELA', preco: 18.00 },
        { nome: 'CALABREZA-CATUPIRY', preco: 15.00 },
        { nome: 'CALABREZA-MUSSARELA', preco: 17.00 },
        { nome: 'CALABREZA-MUSSARELA-BACON', preco: 19.00 },
        { nome: 'CARNE-SECA-QUEIJO', preco: 20.00 },
        { nome: 'CARNE-SECA-BACON', preco: 20.00 },
        { nome: 'CARNE-SECA-CATUPIRY', preco: 18.00 },
        { nome: 'CARNE-SECA-CATUPIRY-BACON', preco: 23.00 },
        { nome: 'HOT DOG-BACON', preco: 19.00 },
        { nome: 'HOT DOG-CARNE', preco: 20.00 },
        { nome: 'HOT DOG-CATUPIRY-BACON', preco: 23.00 },
        { nome: 'TRÊS QUEIJO', preco: 19.00 },
        { nome: 'TRÊS QUEIJO-BACON', preco: 21.00 },
        { nome: 'TRÊS QUEIJO-CARNE', preco: 21.00 },
        { nome: 'TRÊS QUEIJO-PIZZA', preco: 22.00 },
        { nome: 'TRÊS QUEIJO-FRANGO', preco: 22.00 },
        { nome: 'BACON-CATUPIRY', preco: 15.00 },
        { nome: 'ESPECIAL BIG', preco: 30.00 }
    ],
    // Pastéis doces com sabores adoçados
    doces: [
        { nome: 'BANANA CANELA', preco: 12.00 },
        { nome: 'BANANA-MUSSARELA', preco: 15.00 },
        { nome: 'BANANA-CARNE', preco: 15.00 },
        { nome: 'CHOCOLATE', preco: 13.00 },
        { nome: 'CHOCOLATE-BANANA', preco: 15.00 }
    ],
    // Bebidas com opções de tamanho e sabor
    bebidas: [
        {
            nome: 'REFRIGERANTES LATAS',
            preco: 6.00,
            tipo: 'Lata',
            // Lista de sabores disponíveis para esse item
            sabores: ['Coca-Cola', 'Fanta', 'Sprite', 'Guarana', 'Schweppes Citrus', 'Coca-Cola Zero', 'Sprite Zero', 'Guarana Zero']
        },
        {
            nome: 'REFRIGERANTES 600ML',
            preco: 8.00,
            tipo: '600ML',
            sabores: ['Coca-Cola', 'Coca-Cola Zero', 'Poty']
        },
        {
            nome: 'REFRIGERANTES 1L',
            preco: 11.00,
            tipo: '1L',
            sabores: ['Coca-Cola', 'Coca-Cola Zero', 'Poty']
        },
        {
            nome: 'REFRIGERANTES 2L',
            preco: 13.00,
            tipo: '2L',
            sabores: ['Coca-Cola', 'Coca-Cola Zero', 'Poty']
        },
        {
            nome: 'CERVEJAS LATAS',
            preco: 6.00,
            tipo: 'Lata',
            sabores: ['Skol', 'Brahma', 'Crystal', 'Subzero', 'Antarctica-boa']
        },
        { nome: 'SUCOS', preco: 9.00 },
        { nome: 'ÁGUA COM GÁS', preco: 3.50 },
        { nome: 'ÁGUA SEM GÁS', preco: 4.00 }
    ],
    // Outros salgados complementares
    salgados: [
        { nome: 'SALGADOS FRITOS', preco: 4.00 },
        { nome: 'KIBES', preco: 4.00 },
        { nome: 'KIBES RECHEADOS', preco: 5.00 }
    ]
};

// ========== VARIÁVEIS GLOBAIS ==========
let carrinho = []; // Array que armazena os itens adicionados ao carrinho
let categoriaAtual = 'tradicionais'; // Rastreia qual categoria está sendo visualizada
let itemAtualParaSabor = null; // Armazena o item selecionado quando o usuário escolhe um sabor

// ========== FUNÇÃO: Renderizar Itens ==========
// Exibe os itens da categoria atual no menu, com opção de filtro por busca
function renderItens(filtro = '') {
    const container = document.getElementById('itens'); // Obtém container onde itens serão exibidos
    container.innerHTML = ''; // Limpa conteúdo anterior
    
    // Filtra itens da categoria atual que correspondem ao texto de busca
    const listaItens = itens[categoriaAtual].filter(item => item.nome.toLowerCase().includes(filtro.toLowerCase()));
    
    // Para cada item, cria um elemento HTML com nome, preço e botão
    listaItens.forEach(item => {
        const div = document.createElement('div'); // Cria div container do item
        const p = document.createElement('p'); // Cria parágrafo para exibir nome e preço
        p.textContent = `${item.nome} - R$ ${item.preco.toFixed(2)}`; // Define texto do item
        
        const button = document.createElement('button'); // Cria botão "Adicionar"
        button.textContent = 'Adicionar';

        // Se o item tem sabores (bebidas), mostra seletor; senão, adiciona direto ao carrinho
        if (item.sabores) {
            button.addEventListener('click', () => mostrarSeletorSabor(item)); // Abre seletor de sabor
        } else {
            button.addEventListener('click', () => adicionarAoCarrinho(item.nome, item.preco)); // Adiciona ao carrinho
        }

        div.appendChild(p); // Adiciona parágrafo ao div
        div.appendChild(button); // Adiciona botão ao div
        container.appendChild(div); // Adiciona div ao container
    });
}

// ========== FUNÇÃO: Adicionar ao Carrinho ==========
// Adiciona um item ao carrinho ou incrementa a quantidade se já existe
function adicionarAoCarrinho(nome, preco) {
    // Procura se o item já existe no carrinho
    const itemExistente = carrinho.find(item => item.nome === nome);
    
    if (itemExistente) {
        // Se existe, aumenta a quantidade em 1
        itemExistente.quantidade++;
    } else {
        // Se não existe, adiciona novo item ao carrinho com quantidade 1
        carrinho.push({ nome, preco, quantidade: 1 });
    }
    
    // Animação do carrinho (shake)
    const carrinhoDiv = document.getElementById('carrinho');
    carrinhoDiv.classList.remove('shake');
    void carrinhoDiv.offsetWidth; // Trigger reflow para reiniciar animação
    carrinhoDiv.classList.add('shake');
    
    // Remover classe de animação após completar
    setTimeout(() => {
        carrinhoDiv.classList.remove('shake');
    }, 400);
    
    // Mostrar notificação visual
    alert(`✓ ${nome} adicionado ao carrinho!`);
    renderCarrinho(); // Atualiza exibição do carrinho
}

// ========== FUNÇÃO: Remover do Carrinho ==========
// Remove um item completamente do carrinho
function removerDoCarrinho(nome) {
    // Encontra o elemento do item na DOM
    const listaCarrinho = document.getElementById('lista-carrinho');
    const itemElement = Array.from(listaCarrinho.querySelectorAll('li')).find(li => 
        li.textContent.includes(nome)
    );
    
    // Adiciona classe de animação se elemento existir
    if (itemElement) {
        itemElement.classList.add('removing');
        // Aguarda animação terminar antes de remover
        setTimeout(() => {
            carrinho = carrinho.filter(item => item.nome !== nome);
            renderCarrinho();
        }, 300);
    } else {
        // Se não encontrar, remove direto
        carrinho = carrinho.filter(item => item.nome !== nome);
        renderCarrinho();
    }
}

// ========== FUNÇÃO: Alterar Quantidade ==========
// Aumenta ou diminui a quantidade de um item no carrinho
function alterarQuantidade(nome, delta) {
    // Encontra o item no carrinho
    const item = carrinho.find(item => item.nome === nome);
    
    if (item) {
        item.quantidade += delta; // Altera quantidade (delta pode ser -1 ou +1)
        
        // Se quantidade chegar a 0 ou menos, remove o item
        if (item.quantidade <= 0) {
            removerDoCarrinho(nome);
        } else {
            // Pequena animação quando quantidade muda
            const carrinhoDiv = document.getElementById('carrinho');
            carrinhoDiv.style.transform = 'scale(0.98)';
            setTimeout(() => {
                carrinhoDiv.style.transform = 'scale(1)';
                renderCarrinho();
            }, 100);
        }
    }
}

// ========== FUNÇÃO: Mostrar Seletor de Sabor ==========
// Exibe modal com opções de sabor para bebidas
function mostrarSeletorSabor(item) {
    itemAtualParaSabor = item; // Armazena o item selecionado
    
    // Atualiza título do seletor com o nome do item
    document.getElementById('seletor-sabor-titulo').textContent = `Escolha o Sabor para ${item.nome}`;
    
    const listaSabores = document.getElementById('seletor-sabor-lista'); // Obtém container de sabores
    listaSabores.innerHTML = ''; // Limpa sabores anteriores
    
    // Cria um botão para cada sabor disponível
    item.sabores.forEach(sabor => {
        const btn = document.createElement('button');
        btn.className = 'sabor-btn'; // Aplica classe CSS
        btn.textContent = sabor; // Define texto do botão como o sabor
        btn.onclick = () => adicionarItemComSabor(sabor); // Ao clicar, adiciona item com aquele sabor
        listaSabores.appendChild(btn); // Adiciona botão ao container
    });
    
    // Exibe overlay e modal
    document.getElementById('modal-overlay').style.display = 'block'; // Exibe overlay bloqueante
    document.getElementById('seletor-sabor').style.display = 'block'; // Exibe o modal
}

// ========== FUNÇÃO: Fechar Seletor de Sabor ==========
// Oculta o modal de seleção de sabor e o overlay
function fecharSeletorSabor() {
    document.getElementById('modal-overlay').style.display = 'none'; // Oculta overlay
    document.getElementById('seletor-sabor').style.display = 'none'; // Oculta o modal
    itemAtualParaSabor = null; // Limpa item armazenado
}

// ========== FUNÇÃO: Adicionar Item com Sabor ==========
// Adiciona ao carrinho um item bebida com o sabor selecionado
function adicionarItemComSabor(sabor) {
    if (itemAtualParaSabor) {
        // Cria nome completo combinando sabor + tipo (ex: "Coca-Cola Lata")
        const nomeCompleto = `${sabor} ${itemAtualParaSabor.tipo}`;
        adicionarAoCarrinho(nomeCompleto, itemAtualParaSabor.preco); // Adiciona ao carrinho
        fecharSeletorSabor(); // Fecha o seletor
    }
}

// ========== FUNÇÃO: Renderizar Carrinho ==========
// Atualiza a exibição do carrinho e calcula o total
function renderCarrinho() {
    const lista = document.getElementById('lista-carrinho'); // Obtém container da lista de carrinho
    const carrinhoDiv = document.getElementById('carrinho'); // Obtém container do carrinho
    lista.innerHTML = ''; // Limpa lista anterior
    
    let total = 0; // Variável para acumular o total
    
    // Para cada item no carrinho, cria um elemento de linha
    carrinho.forEach((item, index) => {
        const li = document.createElement('li'); // Cria elemento de lista
        li.setAttribute('data-name', item.nome); // Atributo para identificar
        
        // Define HTML do item com controles de quantidade e botão de remover
        li.innerHTML = `
            <span><strong>${item.nome}</strong></span>
            <div class="quantidade-controls">
                <button onclick="alterarQuantidade('${item.nome.replace(/'/g, "\\'")}', -1)">−</button>
                <span>x${item.quantidade}</span>
                <button onclick="alterarQuantidade('${item.nome.replace(/'/g, "\\'")}', 1)">+</button>
            </div>
            <span><strong>R$ ${(item.preco * item.quantidade).toFixed(2)}</strong></span>
            <button onclick="removerDoCarrinho('${item.nome.replace(/'/g, "\\'")}')" style="background: linear-gradient(135deg, #FF4444, #CC0000); padding: 8px 12px; font-size: 0.9em;">🗑️</button>
        `;
        lista.appendChild(li); // Adiciona item à lista do carrinho
        
        // Acumula o preço total
        total += item.preco * item.quantidade;
    });
    
    // Atualiza o elemento que exibe o total com animação
    const totalElement = document.getElementById('total');
    const totalAnterior = parseFloat(totalElement.textContent) || 0;
    
    if (total !== totalAnterior) {
        totalElement.style.transition = 'all 0.3s ease';
        totalElement.style.transform = 'scale(1.1)';
        setTimeout(() => {
            totalElement.style.transform = 'scale(1)';
        }, 100);
    }
    
    totalElement.textContent = total.toFixed(2);
    
    // Atualiza contador de itens
    const quantidadeTotalItens = carrinho.reduce((sum, item) => sum + item.quantidade, 0);
    
    // Se carrinho está vazio, mostra mensagem
    if (carrinho.length === 0) {
        lista.innerHTML = '<li style="text-align: center; color: #999; padding: 20px;">Carrinho vazio... 🛒</li>';
        carrinhoDiv.style.opacity = '0.7';
    } else {
        carrinhoDiv.style.opacity = '1';
    }
}

// ========== EVENT LISTENERS PARA CATEGORIAS ==========
// Quando o usuário clica em uma categoria, atualiza a categoria atual e recarrega os itens
document.querySelectorAll('.categoria-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove a classe 'active' de todos os botões
        document.querySelectorAll('.categoria-btn').forEach(b => b.classList.remove('active'));
        
        // Adiciona classe 'active' ao botão clicado
        this.classList.add('active');
        
        // Limpa o campo de busca
        document.getElementById('busca').value = '';
        
        // Atualiza categoria atual e renderiza itens
        categoriaAtual = this.dataset.categoria;
        renderItens('');
    });
});

// ========== EVENT LISTENER PARA BUSCA ==========
// Filtra itens conforme o usuário digita no campo de busca
document.getElementById('busca').addEventListener('input', function() {
    renderItens(this.value); // Renderiza itens filtrados pelo texto de busca
});

// ========== EVENT LISTENERS PARA FORMA DE PAGAMENTO ==========
// Mostra/oculta campo de "troco" dependendo da forma de pagamento selecionada
document.querySelectorAll('input[name="pagamento"]').forEach(radio => {
    radio.addEventListener('change', function() {
        const trocoInput = document.getElementById('troco'); // Obtém campo de troco
        
        if (this.value === 'dinheiro') {
            trocoInput.style.display = 'inline'; // Mostra campo se forma é "dinheiro"
        } else {
            trocoInput.style.display = 'none'; // Oculta para outras formas
        }
    });
});

// ========== EVENT LISTENER PARA CONFIRMAR PEDIDO ==========
// Prepara mensagem e abre WhatsApp para enviar o pedido
document.getElementById('confirmar').addEventListener('click', function() {
    // Verifica se há itens no carrinho
    if (carrinho.length === 0) {
        alert('Adicione itens ao carrinho!');
        return;
    }
    
    // Verifica se uma forma de pagamento foi selecionada
    const pagamento = document.querySelector('input[name="pagamento"]:checked');
    if (!pagamento) {
        alert('Selecione uma forma de pagamento!');
        return;
    }
    
    // Verifica se uma forma de entrega foi selecionada
    const entrega = document.querySelector('input[name="entrega"]:checked');
    if (!entrega) {
        alert('Selecione uma forma de entrega (Retirar no Local ou Entrega)!');
        return;
    }
    
    // Se escolher entrega, valida se todos os campos foram preenchidos
    if (entrega.value === 'entrega') {
        const endereco = document.getElementById('endereco').value.trim();
        const numero = document.getElementById('numero').value.trim();
        const bairro = document.getElementById('bairro').value.trim();
        const contato = document.getElementById('numero-contato').value.trim();
        
        if (!endereco) {
            alert('Por favor, preencha o endereço!');
            return;
        }
        if (!numero) {
            alert('Por favor, preencha o número!');
            return;
        }
        if (!bairro) {
            alert('Por favor, preencha o bairro!');
            return;
        }
        if (!contato) {
            alert('Por favor, preencha o número de contato!');
            return;
        }
    }
    
    // Começa a construir a mensagem para WhatsApp
    let mensagem = 'Olá, gostaria de fazer o seguinte pedido:\n';
    
    // Adiciona cada item do carrinho à mensagem
    carrinho.forEach(item => {
        mensagem += `${item.nome} x${item.quantidade} - R$ ${(item.preco * item.quantidade).toFixed(2)}\n`;
    });
    
    // Adiciona total à mensagem
    mensagem += `Total: R$ ${document.getElementById('total').textContent}\n`;
    
    // Adiciona forma de pagamento à mensagem
    mensagem += `Pagamento: ${pagamento.value}`;
    
    // Se a forma é dinheiro, adiciona informação de troco se preenchido
    if (pagamento.value === 'dinheiro') {
        const troco = document.getElementById('troco').value;
        if (troco) {
            mensagem += `, troco para R$ ${troco}`;
        }
    }
    
    // Adiciona informação de entrega
    if (entrega.value === 'entrega') {
        mensagem += `\n\n📍 ENTREGA:\n`;
        mensagem += `Endereço: ${document.getElementById('endereco').value.trim()}\n`;
        mensagem += `Número: ${document.getElementById('numero').value.trim()}\n`;
        
        const complemento = document.getElementById('complemento').value.trim();
        if (complemento) {
            mensagem += `Complemento: ${complemento}\n`;
        }
        
        mensagem += `Bairro: ${document.getElementById('bairro').value.trim()}\n`;
        
        mensagem += `Contato: ${document.getElementById('numero-contato').value.trim()}`;
    } else {
        mensagem += `\n\n📍 RETIRADA NO LOCAL`;
    }
    
    // Adiciona observações se houver
    const obs = document.getElementById('obs').value.trim();
    if (obs) {
        mensagem += `\n\nObservações: ${obs}`;
    }
    
    // Número do WhatsApp da pastelaria
    const numeroWhatsApp = '5517988247492';
    
    // Cria URL do WhatsApp com mensagem codificada
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
    
    // Abre o WhatsApp em uma nova aba
    window.open(url, '_blank');
});

// ========== EVENT LISTENER PARA FECHAR SELETOR DE SABOR ==========
// Fecha o modal de seleção de sabor quando botão é clicado
document.getElementById('fechar-seletor-sabor').addEventListener('click', fecharSeletorSabor);

// ========== EVENT LISTENER PARA FECHAR MODAL AO CLICAR NO OVERLAY ==========
// Fecha o modal quando o usuário clica fora dele (no overlay escuro)
document.getElementById('modal-overlay').addEventListener('click', fecharSeletorSabor);

// ========== EVENT LISTENER PARA MOSTRAR/ESCONDER CAMPO DE ENDEREÇO ==========
// Mostra os campos de endereço quando a opção "Entrega" é selecionada
const radiosEntrega = document.querySelectorAll('input[name="entrega"]');
radiosEntrega.forEach(radio => {
    radio.addEventListener('change', function() {
        const camposEndereco = document.getElementById('campos-endereco');
        // Se selecionou "entrega", mostra os campos de endereço; senão, esconde
        if (this.value === 'entrega') {
            camposEndereco.style.display = 'block';
        } else {
            camposEndereco.style.display = 'none';
            // Limpa os campos quando esconde
            document.getElementById('endereco').value = '';
            document.getElementById('numero').value = '';
            document.getElementById('complemento').value = '';
            document.getElementById('bairro').value = '';
            document.getElementById('numero-contato').value = '';
        }
    });
});

// ========== INICIALIZAÇÃO ==========
// Ao carregar a página, renderiza os itens da categoria padrão (tradicionais)
renderItens();

// Marca o botão da categoria padrão como ativo
document.querySelector('.categoria-btn[data-categoria="tradicionais"]').classList.add('active');