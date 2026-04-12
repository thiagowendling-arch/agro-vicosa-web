import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-sans">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center bg-agro-green-mid text-white overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1500382017468-9049670e')] bg-cover bg-center"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
            Bem-vindo ao Portal do <span className="text-agro-yellow">Produtor Rural</span>
          </h2>
          <p className="text-lg md:text-2xl mb-10 font-medium opacity-90">
            Tudo o que você precisa para cultivar o futuro de Viçosa em um só lugar.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/commodities"
              className="bg-agro-yellow text-agro-green-dark px-8 py-3 rounded-full font-bold text-lg hover:bg-white transition-all shadow-lg hover:scale-105"
            >
              Ver Cotações Diárias
            </Link>
            <Link
              href="/agendar"
              className="bg-white text-agro-green-dark px-8 py-3 rounded-full font-bold text-lg hover:bg-agro-green-light transition-all shadow-lg hover:scale-105"
            >
              Agendar Técnico
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Services Grid */}
      <section className="py-20 px-4 max-w-7xl mx-auto w-full">
        <h3 className="text-3xl font-bold text-center text-agro-green-dark mb-12">Serviços Rápidos</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-2xl shadow-sm border-b-4 border-agro-green-mid hover:shadow-md transition-shadow text-center group">
            <div className="w-16 h-16 bg-agro-green-light text-agro-green-dark rounded-full flex items-center justify-center mx-auto mb-6 text-3xl group-hover:scale-110 transition-transform">
              📉
            </div>
            <h4 className="text-xl font-bold mb-3 text-agro-green-dark">Preços de Commodities</h4>
            <p className="text-gray-600 mb-6">Acompanhe os valores atualizados do café, milho e outras culturas da região.</p>
            <Link href="/commodities" className="text-agro-green-mid font-bold hover:underline">Acessar Agora →</Link>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border-b-4 border-agro-yellow hover:shadow-md transition-shadow text-center group">
            <div className="w-16 h-16 bg-agro-yellow/30 text-agro-earth rounded-full flex items-center justify-center mx-auto mb-6 text-3xl group-hover:scale-110 transition-transform">
              🛣️
            </div>
            <h4 className="text-xl font-bold mb-3 text-agro-green-dark">Reportar Problemas</h4>
            <p className="text-gray-600 mb-6">Estrada com buracos ou pontes danificadas? Avise a prefeitura rapidamente.</p>
            <Link href="/reportar" className="text-agro-green-mid font-bold hover:underline">Reportar Problema →</Link>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border-b-4 border-agro-earth hover:shadow-md transition-shadow text-center group">
            <div className="w-16 h-16 bg-agro-green-light text-agro-green-dark rounded-full flex items-center justify-center mx-auto mb-6 text-3xl group-hover:scale-110 transition-transform">
              👨‍🌾
            </div>
            <h4 className="text-xl font-bold mb-3 text-agro-green-dark">Visita Técnica</h4>
            <p className="text-gray-600 mb-6">Solicite a visita de um agrônomo ou técnico especializado para sua propriedade.</p>
            <Link href="/agendar" className="text-agro-green-mid font-bold hover:underline">Agendar Visita →</Link>
          </div>

        </div>
      </section>

      {/* Informational Section */}
      <section className="bg-agro-green-light/30 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-agro-green-dark mb-4">Compromisso com o Campo</h3>
          <p className="text-lg text-agro-green-mid leading-relaxed">
            A Secretaria de Agropecuária de Viçosa trabalha incansavelmente para levar tecnologia,
            suporte técnico e infraestrutura para todos os produtores rurais, garantindo a
            sustentabilidade e a prosperidade da nossa agricultura.
          </p>
        </div>
      </section>
    </div>
  );
}