// EESC-USP Tupã - Single-file React + Tailwind component
// Versão com fotos e logos já substituídos

import React from 'react';
import './index.css'; 

// ---------- CONFIG (edite aqui) ----------
const siteData = {
  colors: {
    primary: '#000000', // black
    background: '#ffffff', // white
    accent: '#f0ae2a' // amarelo queimado
  },
  logo: '/assets/logo-full.png', // Cópia de Logo-removebg-preview (2).png
  icon: '/assets/logo-icon.png', // Ícone-removebg-preview.png
  heroImage: '/assets/hero-1.jpeg', // WhatsApp Image 2025-09-22 at 18.47.44.jpeg
  heroAlt: 'Equipe Tupã com carro elétrico',
  title: 'EESC-USP Tupã',
  subtitle: 'Formando engenheiros inovadores através da Fórmula SAE Elétrica',
  instagram: 'https://www.instagram.com/usptupa/',
  linkedin: 'https://www.linkedin.com/company/usptupa/?viewAsMember=true',
  email: 'tupa@sc.usp.br',
  shortAbout: `O EESC‑USP Tupã é uma equipe extracurricular da Universidade de São Paulo (São Carlos) que desenvolve carros elétricos de corrida desde 2012. Reunimos ~80 membros multidisciplinares para projetar, fabricar e testar veículos na Fórmula SAE Brasil — formando profissionais prontos para a indústria.`,
  achievements: [
    {title: '1º lugar — Eficiência', subtitle: '21ª Fórmula SAE Brasil'},
    {title: '2º lugar — Endurance', subtitle: '21ª Fórmula SAE Brasil'},
    {title: '1º carro com 2 motores elétricos', subtitle: 'Inovação nacional'},
    {title: '+20 Iniciações Científicas', subtitle: 'Desde 2021'}
  ],
  roadmap: [
    {date: 'Set 2025', event: 'Lançamento do TX'},
    {date: 'Jan 2026', event: 'Início do Pré-projeto'},
    {date: 'Fev 2026', event: 'Início do Projeto'},
    {date: 'Mai 2026', event: 'Fim da Manufatura / Testes'},
    {date: 'Jun 2026', event: '22ª Fórmula SAE Brasil'}
  ],
  sponsorship: {
    intro: 'Nosso trabalho combina pesquisa, manufatura e visibilidade. A parceria com a sua empresa potencializa inovação e forma mão de obra qualificada.',
    tiers: [
      {name: 'Master', range: '> R$20.000', benefits: ['Logo no carro (GG costas)', 'Post exclusivo', 'Acesso a pesquisas']},
      {name: 'Diamante', range: 'R$10.000 - R$19.999', benefits: ['Logo na carenagem', 'Reels e menção em redes']},
      {name: 'Ouro', range: 'R$5.000 - R$9.999', benefits: ['Logo em camiseta', 'Reels']},
      {name: 'Prata', range: 'R$2.000 - R$4.999', benefits: ['Logo em materiais', 'Agradecimento nas redes']},
      {name: 'Bronze', range: 'Até R$1.999', benefits: ['Logo no site', 'Post de agradecimento']}
    ]
  },
  sponsors: []
};

// ---------- COMPONENTS ----------
export default function TupãSite(){
  const c = siteData.colors;
  return (
    <div className="min-h-screen font-sans" style={{background: c.background, color: c.primary}}>
      {/* NAV */}
      <header className="w-full bg-black text-white shadow">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <img src={siteData.icon} alt="logo" className="w-12 h-12 object-contain"/>
            <div>
              <div className="font-bold text-lg">{siteData.title}</div>
              <div className="text-xs opacity-80">EESC-USP • Fórmula SAE Elétrica</div>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 items-center">
            <a href="#about" className="hover:underline">Quem somos</a>
            <a href="#achievements" className="hover:underline">Conquistas</a>
            <a href="#roadmap" className="hover:underline">Roadmap</a>
            <a href="#apoio" className="hover:underline">Patrocínio</a>
            <a href="#contato" className="px-4 py-2 rounded border" style={{borderColor: siteData.colors.accent}}>Contato</a>
          </nav>
          <div className="md:hidden">☰</div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative w-full">
        <div className="h-96 md:h-[520px] w-full bg-black flex items-center">
          <img src={siteData.heroImage} alt={siteData.heroAlt} className="absolute inset-0 w-full h-full object-cover opacity-60"/>
          <div className="max-w-6xl mx-auto p-6 relative z-10 flex flex-col md:flex-row items-start gap-6">
            <div className="flex-1 text-white">
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">{siteData.subtitle}</h1>
              <p className="mt-4 max-w-xl text-sm opacity-90">{siteData.shortAbout}</p>
              <div className="mt-6 flex gap-4">
                <a href="#apoio" className="px-5 py-3 rounded-md font-semibold" style={{background: siteData.colors.accent, color: '#000'}}>Seja nosso patrocinador</a>
                <a href="#contato" className="px-5 py-3 rounded-md border" style={{borderColor: '#fff', color: '#fff'}}>Fale conosco</a>
              </div>
            </div>
            <div className="w-64 hidden md:block">
              <div className="bg-white/8 p-4 rounded shadow-lg">
                <img src={siteData.logo} alt="logo" className="w-full object-contain"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <main className="max-w-6xl mx-auto p-6 grid gap-10">
        <section id="about" className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-2xl font-bold">Quem somos</h2>
            <p className="mt-3 text-gray-800">{siteData.shortAbout}</p>
            <ul className="mt-4 space-y-2">
              <li>• Cerca de 80 membros multidisciplinares</li>
              <li>• Projeto completo: do pré-projeto à manufatura</li>
              <li>• Forte ligação com laboratórios e professores da USP</li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img src="/assets/team-1.jpeg" alt="Equipe reunida" className="w-full h-44 object-cover rounded"/>
            <img src="/assets/team-2.jpeg" alt="Carro em testes" className="w-full h-44 object-cover rounded"/>
            <img src="/assets/hero-1.jpeg" alt="Carro ao entardecer" className="w-full h-44 object-cover rounded col-span-2"/>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section id="achievements">
          <h3 className="text-xl font-bold">Conquistas</h3>
          <div className="mt-4 grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {siteData.achievements.map((a, i) => (
              <div key={i} className="p-4 rounded shadow-sm" style={{borderLeft: `4px solid ${siteData.colors.accent}`}}>
                <div className="font-semibold">{a.title}</div>
                <div className="text-sm text-gray-600">{a.subtitle}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ENGINEERING PRACTICE */}
        <section id="practice" className="bg-white p-6 rounded shadow">
          <h3 className="text-xl font-bold">Engenharia na Prática</h3>
          <p className="mt-3">Eletrônica, manufatura, simulações e testes — aqui transformamos conhecimento em produto.</p>
          <div className="mt-4 grid md:grid-cols-3 gap-4">
            <div className="p-4 border rounded">
              <div className="font-semibold">Eletrônica</div>
              <div className="text-sm text-gray-600 mt-2">Projeto de PCBs, pack de baterias, chicotes e validações.</div>
            </div>
            <div className="p-4 border rounded">
              <div className="font-semibold">Manufatura</div>
              <div className="text-sm text-gray-600 mt-2">Usinagem, impressão 3D, resinagem e montagem de componentes.</div>
            </div>
            <div className="p-4 border rounded">
              <div className="font-semibold">Simulação</div>
              <div className="text-sm text-gray-600 mt-2">Dinâmica, aerodinâmica e análises estruturais que guiam o projeto.</div>
            </div>
          </div>
        </section>

        {/* ROADMAP */}
        <section id="roadmap">
          <h3 className="text-xl font-bold">Roadmap 2025/26</h3>
          <ol className="mt-4 space-y-3">
            {siteData.roadmap.map((r, idx) => (
              <li key={idx} className="p-3 rounded flex justify-between items-center border-l-4" style={{borderColor: siteData.colors.accent}}>
                <div>
                  <div className="font-semibold">{r.event}</div>
                  <div className="text-sm text-gray-600">{r.date}</div>
                </div>
                <div className="text-sm text-gray-500">&gt;</div>
              </li>
            ))}
          </ol>
        </section>

        {/* SPONSORSHIP */}
        <section id="apoio" className="p-6 rounded shadow bg-black text-white">
          <h3 className="text-xl font-bold">Onde seu apoio faz diferença</h3>
          <p className="mt-3 opacity-90">{siteData.sponsorship.intro}</p>
          <div className="mt-4 grid md:grid-cols-3 gap-4">
            <div>
              <h4 className="font-semibold">Serviços e Insumos</h4>
              <ul className="text-sm mt-2">
                <li>• Usinagem, corte a laser, resinagem</li>
                <li>• Banners, identidade visual e logística</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Produtos Eletrônicos</h4>
              <ul className="text-sm mt-2">
                <li>• Motores, inversores, PCBs e sensores</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Produtos Mecânicos</h4>
              <ul className="text-sm mt-2">
                <li>• Pneus, amortecedores, materiais compósitos</li>
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-bold">Cotas de Patrocínio</h4>
            <div className="mt-3 grid md:grid-cols-3 gap-3">
              {siteData.sponsorship.tiers.map((t, i) => (
                <div key={i} className="p-4 rounded" style={{background: '#111'}}>
                  <div className="font-semibold" style={{color: siteData.colors.accent}}>{t.name}</div>
                  <div className="text-sm mt-1">{t.range}</div>
                  <ul className="text-xs mt-2 list-disc list-inside text-gray-300">
                    {t.benefits.map((b,bi)=>(<li key={bi}>{b}</li>))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SPONSORS */}
        <section id="sponsors" className="p-6">
          <h4 className="text-lg font-bold">Nossos patrocinadores</h4>
          <div className="mt-4 flex flex-wrap gap-4 items-center">
            {siteData.sponsors.length === 0 ? (
              <div className="text-sm text-gray-600">Nenhum patrocinador adicionado — edite siteData.sponsors para inserir logos e links.</div>
            ) : (
              siteData.sponsors.map((s, i) => (
                <a key={i} href={s.url} className="block p-3 bg-white rounded shadow" target="_blank" rel="noreferrer">
                  <img src={s.logo} alt={s.name} className="h-12 object-contain"/>
                </a>
              ))
            )}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contato" className="p-6 rounded shadow">
          <h3 className="text-xl font-bold">Contato</h3>
          <div className="mt-3 md:flex md:items-center md:justify-between">
            <div>
              <p className="font-semibold">Email</p>
              <a href={`mailto:${siteData.email}`} className="text-sm text-gray-700">{siteData.email}</a>
              <div className="mt-3">
                <a href={siteData.instagram} className="mr-4">Instagram</a>
                <a href={siteData.linkedin}>LinkedIn</a>
              </div>
            </div>
            <form className="mt-4 md:mt-0 w-full md:w-1/2 bg-gray-50 p-3 rounded">
              <label className="text-sm">Nome</label>
              <input className="w-full p-2 mt-1 rounded border" placeholder="Seu nome" />
              <label className="text-sm mt-2">Empresa / Mensagem</label>
              <textarea className="w-full p-2 mt-1 rounded border" placeholder="Como quer apoiar a equipe?" />
              <div className="mt-3 text-right">
                <button type="button" className="px-4 py-2 rounded" style={{background: siteData.colors.accent}}>Enviar</button>
              </div>
            </form>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-black text-white mt-12">
        <div className="max-w-6xl mx-auto p-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <img src={siteData.icon} alt="icon" className="w-10 h-10 object-contain"/>
            <div>
              <div className="font-semibold">EESC-USP Tupã</div>
              <div className="text-xs">© {new Date().getFullYear()}</div>
            </div>
          </div>
          <div className="text-sm">Siga-nos: <a href={siteData.instagram} className="underline">Instagram</a> • <a href={siteData.linkedin} className="underline">LinkedIn</a></div>
        </div>
      </footer>
    </div>
  );
}

/*
Substituições feitas:
- heroImage → WhatsApp Image 2025-09-22 at 18.47.44.jpeg (carro no entardecer)
- about images → team-1.jpeg (foto em grupo), team-2.jpeg (carro + equipe), hero-1.jpeg (reaproveitado)
- logo → versão horizontal (Cópia de Logo)
- icon → ícone (Ícone-removebg-preview)

Agora é só salvar as fotos enviadas em public/assets/ com os nomes:
- hero-1.jpeg
- team-1.jpeg
- team-2.jpeg
- logo-full.png
- logo-icon.png
*/
