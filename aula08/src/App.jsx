import Card from './components/Card'

function App () {
  const pokemons =  [
  {
    id: 1,
    nome: "Pikachu",
    tipo: "Elétrico",
    imagem: "/pikachu.png"
  },
  {
    id: 2,
    nome: "Mimikyu",
    tipo: "Psíquico",
    imagem: "/mimikyu.png"
  },
  {
    id: 3,
    nome: "Glaceon",
    tipo: "Gelo",
    imagem: "/glaceon.png"
  }
  ]

  return (
    <>
      {pokemons.map((pokemon) =>
        <Card 
          key={pokemon.id} 
          nome={pokemon.nome} 
          tipo={pokemon.tipo} 
          imagem={pokemon.imagem} 
        />
      )}
    </>
  )
}

export default App

