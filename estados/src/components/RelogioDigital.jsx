import { useState, useEffect } from "react";

export default function RelogioDigital() {
  const [horario, setHorario] = useState(new Date());

  useEffect(() => {
    const intervalo = setInterval(() => {
      setHorario(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalo);
    };
  }, []);

  return (
    <div>
      <h2>Relógio Digital</h2>
      <h1>{horario.toLocaleTimeString()}</h1>
    </div>
  );
}