"use client";

import { useState } from "react";

export default function Home() {
  const [numero1, setNumero1] = useState("");
  const [numero2, setNumero2] = useState("");
  const [resultado, setResultado] = useState(0);

  function somar() {
    const soma = Number(numero1) + Number(numero2);
    setResultado(soma);
  }

  return (
    <main>
      <h1>Calculadora de Somas</h1>

      <input
        type="number"
        placeholder="Primeiro número"
        value={numero1}
        onChange={(e) => setNumero1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Segundo número"
        value={numero2}
        onChange={(e) => setNumero2(e.target.value)}
      />

      <button onClick={somar}>
        Somar
      </button>

      <h2>Resultado: {resultado}</h2>
    </main>
  );
}