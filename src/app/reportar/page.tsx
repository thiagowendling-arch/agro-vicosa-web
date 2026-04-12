"use client";

import React, { useState } from 'react';

export default function ReportPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');

    const formData = new FormData(e.currentTarget);
    const data = {
      nome: formData.get('nome'),
      local: formData.get('localizacao'),
      tipo: formData.get('tipo'),
      descricao: formData.get('descricao'),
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
          <h1 className="text-3xl md:text-4xl font-bold text-agro-green-dark mb-4">Reportar Problemas</h1>
          <p className="text-agro-green-mid">Ajude-nos a manter nossas estradas seguras e trafegáveis.</p>
        </div>

        {status === 'success' ? (
          <div className="bg-green-100 border-2 border-green-500 text-green-700 p-8 rounded-2xl text-center shadow-lg animate-bounce">
            <h2 className="text-2xl font-bold mb-2">✅ Enviados com Sucesso!</h2>
            <p>Seu reporte foi registrado na Secretaria de Agropecuária. A equipe técnica será notificada.</p>
            <button onClick={() => setStatus('idle')} className="mt-6 text-sm underline font-medium">Enviar outro reporte</button>
          </div>
        ) : (
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-agro-yellow/30">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-black mb-2">Nome Completo</label>
                <input name="nome" required type="text" className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black" placeholder="Ex: João da Silva" />
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-2">Localização do Problema</label>
                <input name="localizacao" required type="text" className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black" placeholder="Ex: Estrada da Vargem, Km 4" />
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-2">Tipo de Problema</label>
                <select name="tipo" className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black">
                  <option className="text-black">Buraco na pista</option>
                  <option className="text-black">Ponte danificada</option>
                  <option className="text-black">Árvore caída</option>
                  <option className="text-black">Outros</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-2">Descrição Detalhada</label>
                <textarea name="descricao" required className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black h-32" placeholder="Conte-nos mais sobre o ocorrido..."></textarea>
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className={`w-full ${status === 'sending' ? 'bg-gray-400' : 'bg-agro-green-dark hover:bg-agro-green-mid'} text-white font-bold py-3 rounded-lg transition-all shadow-md`}
              >
                {status === 'sending' ? 'Enviando...' : 'Enviar Reporte'}
              </button>
              {status === 'error' && <p className="text-red-500 text-center text-sm">Ocorreu um erro ao enviar. Tente novamente.</p>}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}