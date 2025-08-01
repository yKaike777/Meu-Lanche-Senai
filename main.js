const selectLanche = document.getElementById('select-lanche')
const selectBebida = document.getElementById('select-bebida')
const CEP = document.getElementById('cep-input')
const total = document.getElementById('total')

class lanche {
  constructor(nome, preco, index) {
    this.nome = nome;
    this.preco = preco;
    this.index = index;
  }
}

const lanches = [
    new lanche('Combo Pastel', 16, 1),
    new lanche('Pastel', 7, 2),
    new lanche('Pizza P', 29.99, 3),
    new lanche('Pizza M', 49.99, 4),
    new lanche('Pizza G', 59.99, 5),
    new lanche('Pizza XG', 69.99, 6),
    new lanche('Porção Batata', 22.5, 7),
    new lanche('Xis', 18, 8),
    new lanche('Hamburguer', 39.99, 9),
    new lanche('Coca-Cola Lata 350ml', 6, 10),
    new lanche('Coca-Cola 600ml', 7, 11),
    new lanche('Coca-Cola 2L', 10, 12),
    new lanche('Pepsi 600ml', 6.5, 13),
    new lanche('Água 500ml', 3, 14)
]

function gerarQRCode() {
  const numPedido = Math.ceil(Math.random() * 1000);
  const lancheIndex = Number(selectLanche.value);
  const bebidaIndex = Number(selectBebida.value);

  const lancheSelecionado = lanches.find(l => l.index === lancheIndex);
  const bebidaSelecionada = lanches.find(l => l.index === bebidaIndex);

  const precoLanche = lancheSelecionado ? lancheSelecionado.preco : 0;
  const precoBebida = bebidaSelecionada ? bebidaSelecionada.preco : 0;

  const totalFinal = precoLanche + precoBebida;

  const qrcode = document.getElementById('qrcode');
  const data = encodeURIComponent(`Pedido n° ${numPedido} \n Valor Total: ${totalFinal.toFixed(2).replace('.', ',')} \n Pix: 03999052007`);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${data}`;

  qrcode.setAttribute('src', qrUrl);
}


function pedir(){
    const msgPedido = document.getElementById('msg-pedido')
    const cepInput = document.getElementById('cep-input')


    cepInput.value = ''

    const lancheIndex = Number(selectLanche.value);
    const bebidaIndex = Number(selectBebida.value);
    
    const lancheSelecionado = lanches.find(l => l.index === lancheIndex);
    const bebidaSelecionada = lanches.find(l => l.index === bebidaIndex);

    if (lancheSelecionado && bebidaSelecionada != 0){
      setInterval(() => {
        msgPedido.classList.remove('d-none')
      }, 1000)

      gerarQRCode()

      selectLanche.selectedIndex = 0
      selectBebida.selectedIndex = 0

      setInterval(atualizarTotal, 3000)
    }
    
    


    
}

CEP.addEventListener('focusout', () => {
    const cep = CEP.value
    const localidade = document.getElementById('localidade')
    const bairro = document.getElementById('bairro')
    const logradouro = document.getElementById('logradouro')
    const local = document.getElementById('local')

    fetch(`https://viacep.com.br/ws/${cep}/json/`).then((response) => response.json()).then((data) => {

      localidade.textContent = data.localidade
      bairro.textContent = data.bairro
      logradouro.textContent = data.logradouro

      local.classList.remove('d-none')
    })
})

function atualizarTotal() {
  const lancheIndex = Number(selectLanche.value);
  const bebidaIndex = Number(selectBebida.value);

  const lancheSelecionado = lanches.find(l => l.index === lancheIndex);
  const bebidaSelecionada = lanches.find(l => l.index === bebidaIndex);

  const precoLanche = lancheSelecionado ? lancheSelecionado.preco : 0;
  const precoBebida = bebidaSelecionada ? bebidaSelecionada.preco : 0;

  const totalFinal = precoLanche + precoBebida;

  total.textContent = `R$${totalFinal.toFixed(2).replace('.', ',')}`;
}

selectLanche.addEventListener('change', atualizarTotal)
selectBebida.addEventListener('change', atualizarTotal)
