"use client";

import React, { useState, useEffect } from 'react';

export default function SchedulePage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [timeFeedback, setTimeFeedback] = useState<{ message: string; type: 'vago' | 'ocupado' | null } | null>(null);
  const [occupiedSlots, setOccupiedSlots] = useState<string[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);

  const API_URL = 'https://script.google.com/macros/s/AKfycbx1okV_mdhv6D_TUrgL_Xq5x0HhBplCpE4tedT-m-KobYGvJBT_krCAVsR3qqw0Bp1sJQ/exec';

  // Configuração de slots de horários conforme solicitado
  const timeSlots = ["08:00", "10:00", "13:00", "15:00"];

  useEffect(() => {
    setTimeFeedback(null);
    setSelectedTime('');

    if (selectedDate) {
      fetchOccupiedSlots();
    }
  }, [selectedDate]);

  async function fetchOccupiedSlots() {
    setIsLoadingSlots(true);
    try {
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        setOccupiedSlots(data);
      }
    } catch (err) {
      console.error("Erro ao buscar horários:", err);
    } finally {
      setIsLoadingSlots(false);
    }
  }

  function handleTimeSlotClick(time: string) {
    if (!selectedDate) {
      alert("Por favor, selecione a data primeiro.");
      return;
    }

    const slotKey = `${selectedDate}|${time}`;
    const isOccupied = occupiedSlots.includes(slotKey);

    if (isOccupied) {
      setTimeFeedback({ message: "Horário Indisponível", type: 'ocupado' });
      setSelectedTime('');
    } else {
      setTimeFeedback({ message: "Horário Vago", type: 'vago' });
      setSelectedTime(time);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selectedTime) {
      alert("Por favor, selecione um horário vago.");
      return;
    }

    setStatus('sending');

    const formData = new FormData(e.currentTarget);
    const data = {
      nome: formData.get('nome'),
      telefone: formData.get('telefone'),
      dataVisita: selectedDate,
      horaVisita: selectedTime,
      especialidade: formData.get('especialidade'),
      endereco: formData.get('endereco'),
    };

    try {
      const response = await fetch(API_URL, {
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Nome do Produtor</label>
                  <input name="nome" required type="text" className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black" placeholder="Seu nome completo" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Telefone de Contato</label>
                  <input name="telefone" required type="tel" className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black" placeholder="(00) 00000-0000" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Data Preferida</label>
                  <input
                    type="date"
                    required
                    className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agro-green-mid outline-none text-black"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">Horário Disponível</label>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        disabled={isLoadingSlots}
                        onClick={() => handleTimeSlotClick(time)}
                        className={`p-2 text-xs font-medium rounded-md border transition-all ${
                          isLoadingSlots
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : selectedTime === time
                              ? 'bg-agro-green-mid text-white border-agro-green-mid'
                              : 'bg-gray-50 text-black border-gray-300 hover:border-agro-green-mid'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                  {timeFeedback && (
                    <p className={`text-xs mt-2 font-bold text-center ${timeFeedback.type === 'vago' ? 'text-green-600' : 'text-red-500'}`}>
                      {timeFeedback.message}
                    </p>
                  )}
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
                disabled={status === 'sending' || !selectedTime}
                className={`w-full ${status === 'sending' || !selectedTime ? 'bg-gray-400' : 'bg-agro-earth hover:bg-agro-green-mid'} text-white font-bold py-3 rounded-lg transition-all shadow-md`}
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
