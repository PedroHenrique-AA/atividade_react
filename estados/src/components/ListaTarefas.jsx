import { useState, useEffect } from "react";

export default function ListaTarefas() {
  const [tarefa, setTarefa] = useState("");
  const [tarefas, setTarefas] = useState([]);

  useEffect(() => {
    console.log("A lista de tarefas foi alterada:", tarefas);
  }, [tarefas]);

  function adicionarTarefa() {
    if (tarefa.trim() === "") {
      return;
    }

    const novaTarefa = {
      id: Date.now(),
      nome: tarefa
    };

    setTarefas([...tarefas, novaTarefa]);
    setTarefa("");
  }

  function excluirTarefa(id) {
    const novasTarefas = tarefas.filter(
      (item) => item.id !== id
    );

    setTarefas(novasTarefas);
  }

  return (
    <div>
      <h2>Lista de Tarefas</h2>

      <input
        type="text"
        placeholder="Digite uma tarefa..."
        value={tarefa}
        onChange={(e) => setTarefa(e.target.value)}
      />

      <button onClick={adicionarTarefa}>
        Adicionar
      </button>

      <h3>Quantidade de tarefas: {tarefas.length}</h3>

      <ul>
        {tarefas.map((item) => (
          <li key={item.id}>
            {item.nome}
            <button onClick={() => excluirTarefa(item.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}