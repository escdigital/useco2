const estilos = {
  confirmado: "bg-green-100 text-green-800 border-green-300",
  estimado: "bg-yellow-100 text-yellow-800 border-yellow-300",
  "pendente de fonte oficial": "bg-gray-100 text-gray-600 border-gray-300",
};

export default function StatusDado({ status }) {
  const classe = estilos[status] || estilos["pendente de fonte oficial"];
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border ${classe}`}>
      {status}
    </span>
  );
}
