import React from 'react';

export default function SchedulePage() {
  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-agro-green-dark mb-4">Agendar Visita Técnica</h1>
          <p className="text-agro-green-mid">Solicite a visita de um técnico especializado em sua propriedade.</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-agro-earth/30">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-black mb-2">Nome do Produtor</label>
              <input type="text" className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black" placeholder="Seu nome completo" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-black mb-2">Data Preferida</label>
                <input type="date" className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black" />
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-2">Horário Preferido</label>
                <input
                  type="time"
                  min="08:00"
                  max="17:00"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black"
                />
                <p className="text-[10px] text-gray-500 mt-1">Atendimento disponível das 08h às 17h</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-black mb-2">Especialidade Necessária</label>
              <select className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black">
                <option className="text-black">Agronomia (Solo e Culturas)</option>
                <option className="text-black">Veterinária (Gado/Suínos)</option>
                <option className="text-black">Irrigação e Manejo de Água</option>
                <option className="text-black">Pragas e Controle Fitossanitário</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-agro-green-dark mb-2">Endereço/Localização da Propriedade</label>
              <textarea className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none h-24" placeholder="Descreva como chegar ou envie a localização"></textarea>
            </div>
            <button type="submit" className="w-full bg-agro-earth text-white font-bold py-3 rounded-lg hover:bg-agro-green-mid transition-all shadow-md">
              Solicitar Agendamento
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}