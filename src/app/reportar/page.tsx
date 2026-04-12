import React from 'react';

export default function ReportPage() {
  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-agro-green-dark mb-4">Reportar Problemas</h1>
          <p className="text-agro-green-mid">Ajude-nos a manter nossas estradas seguras e trafegáveis.</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-agro-yellow/30">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-black mb-2">Nome Completo</label>
              <input type="text" className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black" placeholder="Ex: João da Silva" />
            </div>
            <div>
              <label className="block text-sm font-medium text-black mb-2">Localização do Problema</label>
              <input type="text" className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black" placeholder="Ex: Estrada da Vargem, Km 4" />
            </div>
            <div>
              <label className="block text-sm font-medium text-black mb-2">Tipo de Problema</label>
              <select className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black">
                <option className="text-black">Buraco na pista</option>
                <option className="text-black">Ponte danificada</option>
                <option className="text-black">Árvore caída</option>
                <option className="text-black">Outros</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-agro-green-dark mb-2">Descrição Detalhada</label>
              <textarea className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none h-32" placeholder="Conte-nos mais sobre o ocorrido..."></textarea>
            </div>
            <button type="submit" className="w-full bg-agro-green-dark text-white font-bold py-3 rounded-lg hover:bg-agro-green-mid transition-all shadow-md">
              Enviar Reporte
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}