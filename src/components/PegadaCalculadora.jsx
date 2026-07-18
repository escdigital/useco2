import { useState } from "react";
import fatores from "../../data/fatores_emissao.json";

export default function PegadaCalculadora() {
  const [energy, setEnergy] = useState("");
  const [transport, setTransport] = useState({ car: "", bus: "", plane: "" });
  const [results, setResults] = useState(null);

  const handleCalculate = () => {
    const energyEmissions = (Number(energy) || 0) * fatores.energy.kWh;
    const carEmissions = (Number(transport.car) || 0) * fatores.transport.car;
    const busEmissions = (Number(transport.bus) || 0) * fatores.transport.bus;
    const planeEmissions = (Number(transport.plane) || 0) * fatores.transport.plane;

    const total = energyEmissions + carEmissions + busEmissions + planeEmissions;
    const totalTons = total / 1000;

    setResults({
      energyEmissions,
      carEmissions,
      busEmissions,
      planeEmissions,
      total,
      totalTons,
    });
  };

  return (
    <div className="bg-white shadow-lg p-6 rounded-xl w-full max-w-md">
      <h2 className="text-lg font-bold mb-4">Pegada de carbono individual (mensal)</h2>

      <label className="block font-semibold mb-2">Consumo de energia (kWh/mês)</label>
      <input
        type="number"
        value={energy}
        onChange={(e) => setEnergy(e.target.value)}
        className="p-2 border rounded w-full mb-4"
      />

      <label className="block font-semibold mb-2">Km percorridos de carro (mês)</label>
      <input
        type="number"
        value={transport.car}
        onChange={(e) => setTransport({ ...transport, car: e.target.value })}
        className="p-2 border rounded w-full mb-4"
      />

      <label className="block font-semibold mb-2">Km percorridos de ônibus (mês)</label>
      <input
        type="number"
        value={transport.bus}
        onChange={(e) => setTransport({ ...transport, bus: e.target.value })}
        className="p-2 border rounded w-full mb-4"
      />

      <label className="block font-semibold mb-2">Km percorridos de avião (mês)</label>
      <input
        type="number"
        value={transport.plane}
        onChange={(e) => setTransport({ ...transport, plane: e.target.value })}
        className="p-2 border rounded w-full mb-4"
      />

      <button
        onClick={handleCalculate}
        className="bg-green-600 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 w-full"
      >
        Calcular pegada
      </button>

      {results && (
        <div className="mt-6 bg-gray-50 border p-4 rounded-lg">
          <h3 className="text-lg font-bold mb-2">Resultado</h3>
          <p>Energia: {results.energyEmissions.toFixed(2)} kgCO₂e</p>
          <p>Carro: {results.carEmissions.toFixed(2)} kgCO₂e</p>
          <p>Ônibus: {results.busEmissions.toFixed(2)} kgCO₂e</p>
          <p>Avião: {results.planeEmissions.toFixed(2)} kgCO₂e</p>
          <hr className="my-2" />
          <p className="font-semibold">Total: {results.total.toFixed(2)} kgCO₂e/mês</p>
          <p className="font-semibold">Equivalente a {results.totalTons.toFixed(3)} tCO₂e/mês</p>
          <p className="text-xs text-gray-500 mt-2">
            Estimativa baseada em fatores de emissão médios (EPA, GHG Protocol Brasil). Não substitui
            inventário formal de GEE nos Escopos 1-3 do GHG Protocol.
          </p>
        </div>
      )}
    </div>
  );
}
