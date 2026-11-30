import './App.css';
import RelogioDigital from "./components/RelogioDigital";
import CatalogoJogos from "./components/CatalogoJogos";
import ListaTarefas from "./components/ListaTarefas";

function App() {
  return (
    <div>
      <h1>Atividades Práticas - React Hooks</h1>
      <br/><hr/><br/>
      <RelogioDigital />
      <br/><hr/><br/>
      <CatalogoJogos />
      <br/><hr/><br/>
      <ListaTarefas />
    </div>
  );
}

export default App
