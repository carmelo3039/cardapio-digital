import { useState } from 'react'
import './App.css'
import logoHash from './assets/logo-hash.webp'
import hashtaurante from './assets/hashtaurante.webp'

// Importar imagens dos pratos
import burguerPicanha from './assets/pratos/burguer-picanha.jpeg'
import casal20 from './assets/pratos/casal-20.jpeg'
import enroladinhoMignon from './assets/pratos/enroladinho-mignon.jpeg'
import fishChips from './assets/pratos/fish-chips.jpeg'
import risotoCamarao from './assets/pratos/risoto-camarao-trufado.jpeg'

// Importar imagens das bebidas
import aguaComGas from './assets/bebidas/agua-com-gas.jpeg'
import aguaSemGas from './assets/bebidas/agua-sem-gas.jpeg'
import cocaCola from './assets/bebidas/coca-cola.jpeg'
import guarana from './assets/bebidas/guarana.jpeg'
import heineken from './assets/bebidas/heineken.jpeg'

// Importar imagens das sobremesas
import brownie from './assets/sobremesas/brownie.jpeg'
import cocadaForno from './assets/sobremesas/cocada-forno.jpeg'
import petitGateau from './assets/sobremesas/petit-gateau.jpeg'

const menuData = {
  pratos: [
    {
      id: 1,
      nome: 'Burguer de Picanha',
      descricao: 'Hambúrguer artesanal de picanha com queijo, alface, tomate e molho especial',
      preco: 45.90,
      imagem: burguerPicanha
    },
    {
      id: 2,
      nome: 'Casal 20',
      descricao: 'Prato especial para dois com carnes nobres e acompanhamentos',
      preco: 120.00,
      imagem: casal20
    },
    {
      id: 3,
      nome: 'Enroladinho de Mignon',
      descricao: 'Filé mignon enrolado em bacon com molho madeira',
      preco: 68.90,
      imagem: enroladinhoMignon
    },
    {
      id: 4,
      nome: 'Fish & Chips',
      descricao: 'Peixe empanado crocante com batatas fritas e molho tártaro',
      preco: 52.90,
      imagem: fishChips
    },
    {
      id: 5,
      nome: 'Risoto de Camarão Trufado',
      descricao: 'Risoto cremoso com camarões frescos e azeite de trufa',
      preco: 78.90,
      imagem: risotoCamarao
    }
  ],
  bebidas: [
    {
      id: 6,
      nome: 'Água com Gás',
      descricao: 'Água mineral com gás 500ml',
      preco: 5.00,
      imagem: aguaComGas
    },
    {
      id: 7,
      nome: 'Água sem Gás',
      descricao: 'Água mineral natural 500ml',
      preco: 4.00,
      imagem: aguaSemGas
    },
    {
      id: 8,
      nome: 'Coca-Cola',
      descricao: 'Refrigerante Coca-Cola 350ml',
      preco: 7.00,
      imagem: cocaCola
    },
    {
      id: 9,
      nome: 'Guaraná',
      descricao: 'Refrigerante Guaraná Antarctica 350ml',
      preco: 6.50,
      imagem: guarana
    },
    {
      id: 10,
      nome: 'Heineken',
      descricao: 'Cerveja Heineken long neck 330ml',
      preco: 12.00,
      imagem: heineken
    }
  ],
  sobremesas: [
    {
      id: 11,
      nome: 'Brownie',
      descricao: 'Brownie de chocolate com sorvete de creme',
      preco: 18.90,
      imagem: brownie
    },
    {
      id: 12,
      nome: 'Cocada de Forno',
      descricao: 'Cocada tradicional assada com calda de caramelo',
      preco: 15.90,
      imagem: cocadaForno
    },
    {
      id: 13,
      nome: 'Petit Gateau',
      descricao: 'Bolinho de chocolate com recheio cremoso e sorvete',
      preco: 22.90,
      imagem: petitGateau
    }
  ]
}

function App() {
  const [categoriaAtiva, setCategoriaAtiva] = useState('pratos')
  const [carrinho, setCarrinho] = useState([])
  const [mostrarCarrinho, setMostrarCarrinho] = useState(false)

  const adicionarAoCarrinho = (item) => {
    const itemExistente = carrinho.find(i => i.id === item.id)
    if (itemExistente) {
      setCarrinho(carrinho.map(i => 
        i.id === item.id ? { ...i, quantidade: i.quantidade + 1 } : i
      ))
    } else {
      setCarrinho([...carrinho, { ...item, quantidade: 1 }])
    }
  }

  const removerDoCarrinho = (id) => {
    const item = carrinho.find(i => i.id === id)
    if (item.quantidade > 1) {
      setCarrinho(carrinho.map(i => 
        i.id === id ? { ...i, quantidade: i.quantidade - 1 } : i
      ))
    } else {
      setCarrinho(carrinho.filter(i => i.id !== id))
    }
  }

  const calcularTotal = () => {
    return carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0)
  }

  const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0)

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <img src={logoHash} alt="Logo" className="logo" />
          <h1 className="titulo">Cardápio Digital</h1>
          <button 
            className="carrinho-btn"
            onClick={() => setMostrarCarrinho(!mostrarCarrinho)}
          >
            🛒 Carrinho {totalItens > 0 && <span className="badge">{totalItens}</span>}
          </button>
        </div>
      </header>

      {/* Banner */}
      <div className="banner">
        <img src={hashtaurante} alt="Restaurante" className="banner-img" />
        <div className="banner-overlay">
          <h2>Bem-vindo ao #Taurante</h2>
          <p>Sabores que conquistam</p>
        </div>
      </div>

      {/* Categorias */}
      <nav className="categorias">
        <button 
          className={categoriaAtiva === 'pratos' ? 'categoria-btn ativa' : 'categoria-btn'}
          onClick={() => setCategoriaAtiva('pratos')}
        >
          🍽️ Pratos
        </button>
        <button 
          className={categoriaAtiva === 'bebidas' ? 'categoria-btn ativa' : 'categoria-btn'}
          onClick={() => setCategoriaAtiva('bebidas')}
        >
          🥤 Bebidas
        </button>
        <button 
          className={categoriaAtiva === 'sobremesas' ? 'categoria-btn ativa' : 'categoria-btn'}
          onClick={() => setCategoriaAtiva('sobremesas')}
        >
          🍰 Sobremesas
        </button>
      </nav>

      {/* Menu Items */}
      <main className="container">
        <div className="menu-grid">
          {menuData[categoriaAtiva].map(item => (
            <div key={item.id} className="menu-card">
              <img src={item.imagem} alt={item.nome} className="menu-img" />
              <div className="menu-info">
                <h3 className="menu-nome">{item.nome}</h3>
                <p className="menu-descricao">{item.descricao}</p>
                <div className="menu-footer">
                  <span className="menu-preco">
                    R$ {item.preco.toFixed(2).replace('.', ',')}
                  </span>
                  <button 
                    className="btn-adicionar"
                    onClick={() => adicionarAoCarrinho(item)}
                  >
                    Adicionar +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Carrinho Modal */}
      {mostrarCarrinho && (
        <div className="modal-overlay" onClick={() => setMostrarCarrinho(false)}>
          <div className="modal-carrinho" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Seu Pedido</h2>
              <button 
                className="btn-fechar"
                onClick={() => setMostrarCarrinho(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              {carrinho.length === 0 ? (
                <p className="carrinho-vazio">Seu carrinho está vazio</p>
              ) : (
                <>
                  {carrinho.map(item => (
                    <div key={item.id} className="carrinho-item">
                      <img src={item.imagem} alt={item.nome} className="carrinho-img" />
                      <div className="carrinho-info">
                        <h4>{item.nome}</h4>
                        <p>R$ {item.preco.toFixed(2).replace('.', ',')}</p>
                      </div>
                      <div className="carrinho-quantidade">
                        <button onClick={() => removerDoCarrinho(item.id)}>-</button>
                        <span>{item.quantidade}</span>
                        <button onClick={() => adicionarAoCarrinho(item)}>+</button>
                      </div>
                      <span className="carrinho-subtotal">
                        R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  ))}
                  <div className="carrinho-total">
                    <strong>Total:</strong>
                    <strong>R$ {calcularTotal().toFixed(2).replace('.', ',')}</strong>
                  </div>
                  <button className="btn-finalizar">
                    Finalizar Pedido
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App