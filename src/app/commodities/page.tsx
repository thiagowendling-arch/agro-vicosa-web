import React from 'react';

export default function CommoditiesPage() {
  const commodities = [
    { nome: 'Café Arábica', valor: 'R$ 1.200,00', tendencia: 'up', unidade: 'Saca 60kg' },
    { nome: 'Milho', valor: 'R$ 65,00', tendencia: 'down', unidade: 'Saca 60kg' },
    { nome: 'Soja', valor: 'R$ 135,00', tendencia: 'stable', unidade: 'Saca 60kg' },
    { nome: 'Leite', valor: 'R$ 2,40', tendencia: 'up', unidade: 'Litro' },
  ];

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-agro-green-dark mb-4">Cotações Diárias</h1>
          <p className="text-agro-green-mid">Valores atualizados para os produtores de Viçosa e região.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-agro-green-light">
          <table className="w-full text-left border-collapse">
            <thead className="bg-agro-green-dark text-white">
              <tr>
                <th className="p-4 font-semibold">Commodity</th>
                <th className="p-4 font-semibold">Valor</th>
                <th className="p-4 font-semibold">Unidade</th>
                <th className="p-4 font-semibold text-center">Tendência</th>
              </tr>
            </thead>
            <tbody>
              {commodities.map((item, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-agro-green-light/10 transition-colors">
                  <td className="p-4 font-medium text-black">{item.nome}</td>
                  <td className="p-4 font-bold text-black">{item.valor}</td>
                  <td className="p-4 text-black">{item.unidade}</td>
                  <td className="p-4 text-center">
                    {item.tendencia === 'up' && <span className="text-green-600 font-bold">▲</span>}
                    {item.tendencia === 'down' && <span className="text-red-600 font-bold">▼</span>}
                    {item.tendencia === 'stable' && <span className="text-gray-400 font-bold">▬</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>* Valores baseados nas médias de mercado local e bolsas. Atualizado diariamente.</p>
        </div>
      </div>
    </div>
  );
}