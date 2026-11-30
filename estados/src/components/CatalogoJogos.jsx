import {useEffect, useState} from "react";

const jogos = [
    { id: 1, nome: "Guerra Espacial", categoria: "Ação" },
    { id: 2, nome: "Reino Mágico", categoria: "Aventura" },
    { id: 3, nome: "Corrida Radical", categoria: "Corrida" },
    { id: 4, nome: "Fazenda Feliz", categoria: "Simulação" },
    { id: 5, nome: "Desafio Mental", categoria: "Puzzle" }
]

export default function CatalogoJogos(){
    const [carregando, setCarregando] = useState(true);
    const [pesquisa, setPesquisa] = useState("");

    useEffect(() => {
        const temporizador = setTimeout(() => {
            setCarregando(false);
        }, 3000);

        return () => clearTimeout(temporizador);
        }, []);

        const jogosFiltrados = jogos.filter((jogo) =>
            jogo.nome.toLowerCase().includes(pesquisa.toLowerCase())
        );
    
        if (carregando) {
            return <h2>Carregando jogos...</h2>;
        }

        return (
            <div>
              <h2>Catálogo de Jogos</h2>
        
              <input
                type="text"
                placeholder="Pesquisar jogo..."
                value={pesquisa}
                onChange={(e) => setPesquisa(e.target.value)}
              />
        
              {jogosFiltrados.length > 0 ? (
                <ul>
                  {jogosFiltrados.map((jogo) => (
                    <li key={jogo.id}>{jogo.nome} - {jogo.categoria}</li>
                  ))}
                </ul>
              ) : (
                <p>Nenhum jogo encontrado!</p>
              )}
            </div>
          );
        }