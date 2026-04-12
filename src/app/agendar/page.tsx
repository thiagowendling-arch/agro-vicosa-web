"use client";

import React, { useState } from 'react';

export default function SchedulePage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');

    const formData = new FormData(e.currentTarget);
    const data = {
      nome: formData.get('nome'),
      dataVisita: formData.get('data'),
      horaVisita: formData.get('hora'),
      especialidade: formData.get('especialidade'),
      endereco: formData.get('endereco'),
    };

    try {
      const response = await fetch('https://script.google.com/macros/s/AKfycbxUY59U8H5mDsENEZ1znYZKbzbGR1dVABHtYYqcJcI5Bn09PtII5fYJ5NlEfOqv9H_rNQ/exec', {
        method: 'POST',
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('success');
      } else {
        throw new Error();
      }
    } catch (err) {
      setStatus('error');
    }
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-agro-green-dark mb-4">Agendar Visita Técnica</h1>
          <p className="text-agro-green-mid">Solicite a visita de um técnico especializado em sua propriedade.</p>
        </div>

        {status === 'success' ? (
          <div className="bg-green-100 border-2 border-green-500 text-green-700 p-8 rounded-2xl text-center shadow-lg animate-bounce">
            <h2 className="text-2xl font-bold mb-2">✅ Solicitação Enviada!</h2>
            <p>Seu agendamento foi registrado. A Secretaria entrará em contato para confirmar a data.</p>
            <button onClick={() => setStatus('idle')} className="mt-6 text-sm underline font-medium">Fazer novo agendamento</button>
          </div>
        ) : (
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-agro-earth/30">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-black mb-2">Nome do Produtor</label>
                <input name="nome" required type="text" className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black" placeholder="Seu nome completo" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Data Preferida</label>
                  <input name="data" required type="date" className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Horário Preferido</label>
                  <input name="hora" required type="time" min="08:00" max="17:00" className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black" />
                  <p className="text-[10px] text-gray-500 mt-1">Atendimento disponível das 08h às 17h</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-2">Especialidade Necessária</label>
                <select name="especialidade" className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black">
                  <option className="text-black">Agronomia (Solo e Culturas)</option>
                  <option className="text-black">Veterinária (Gado/Suínos)</option>
                  <option className="text-black">Irrigação e Manejo de Água</option>
                  <option className="text-black">Pragas e Controle Fitossanitário</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-2">Endereço/Localização da Propriedade</label>
                <textarea name="endereco" required className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black h-24" placeholder="Descreva como chegar ou envie a localização"></textarea>
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className={`w-full ${status === 'sending' ? 'bg-gray-400' : 'bg-agro-earth hover:bg-agro-green-mid'} text-white font-bold py-3 rounded-lg transition-all shadow-md`}
              >
                {status === 'sending' ? 'Enviando...' : 'Solicitar Agendamento'}
              </button>
              {status === 'error' && <p className="text-red-500 text-center text-sm">Ocorreu um erro ao enviar. Tente novamente.</p>}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}