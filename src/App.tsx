import { useEffect, useRef, useState } from 'react'

const LINKS = {
  github: 'https://github.com/WessYu',
  linkedin: 'https://www.linkedin.com/in/wesley-santos-cruz-b57589213',
  email: 'mailto:wess.c@proton.me',
  resume: '/Wesley_Cruz_CV_PT.pdf',
  reaperRepo: 'https://github.com/WessYu/REAPER-Cardputer',
  reaperSite: 'https://wessyu.github.io/REAPER-Cardputer/',
  catalogo: 'https://wessyu.github.io/reaper-catalogo/',
}

type Module = { name: string; detail: string }

const MODULES: Module[] = [
  { name: 'Hardware', detail: 'Informações do aparelho, bateria, SD e periféricos.' },
  { name: 'USB Recon', detail: 'Enumeração e leitura do que o host expõe pela USB.' },
  { name: 'BadUSB', detail: 'Scripts DuckyScript do cartão SD, com confirmação antes de executar.' },
  { name: 'IR Area', detail: 'Controles infravermelhos para TV e ar-condicionado.' },
  { name: 'Net Tools', detail: 'Diagnóstico de rede local: hosts, portas e serviços.' },
  { name: 'mDNS', detail: 'Descoberta de serviços anunciados na rede local.' },
  { name: 'Wake-on-LAN', detail: 'Acorda máquinas da rede pelo endereço MAC.' },
  { name: 'Portal', detail: 'Detecção de captive portal em redes Wi-Fi.' },
  { name: 'BLE Recon', detail: 'Varredura e leitura de dispositivos Bluetooth Low Energy.' },
  { name: 'CSI Radar', detail: 'Leitura de variação de sinal Wi-Fi no ambiente.' },
  { name: 'ISS Tracker', detail: 'Passagens da estação espacial sobre Caxias do Sul.' },
  { name: 'Bit Pirate Lite', detail: 'Ferramentas de barramento para bancada e estudo.' },
  { name: 'OUI-SPY', detail: 'Identificação de fabricantes pelo prefixo do MAC.' },
  { name: 'Paxcounter', detail: 'Contagem de dispositivos ao redor por sinais sem fio.' },
  { name: 'BLE Collector', detail: 'Coleta e registro de anúncios BLE para análise.' },
  { name: 'GhostBLE Lite', detail: 'Beacon BLE próprio para testes controlados.' },
  { name: 'RF Spectrum', detail: 'Varredura do espectro sub-GHz com o Cap CC1101.' },
  { name: 'RTL433 Lite', detail: 'Monitor de pulsos de sensores de 433 MHz.' },
  { name: 'Logic Analyzer Lite', detail: 'Leitura de sinais digitais para depuração em bancada.' },
  { name: 'ChimeraBLE Lite', detail: 'Anúncio BLE configurável para laboratório.' },
  { name: 'NFC Info', detail: 'Detecção e leitura de informações de tags NFC.' },
  { name: 'Gallery', detail: 'Fotos e GIFs animados direto do cartão SD.' },
  { name: 'Games GB/GBC', detail: 'Emulador Game Boy e Game Boy Color com save no SD.' },
]

const SECURITY = [
  {
    kicker: '01 / PENTESTING',
    title: 'Web, infraestrutura e mobile',
    text: 'Testes ofensivos generalistas com escopo definido e autorização. O objetivo é demonstrar impacto real, não colecionar alerta de scanner: caminho de exploração, evidência reproduzível e correção sugerida.',
    items: ['Aplicações web e APIs', 'Rede interna e serviços', 'Aplicativos mobile'],
  },
  {
    kicker: '02 / BUG BOUNTY',
    title: 'Crow, nos programas brasileiros',
    text: 'Ativo como Crow no BUGPAY e no BugHunt, trabalhando apenas dentro do escopo escrito de cada programa e com contas próprias. Regra simples: sem escopo claro, sem teste.',
    items: ['BUGPAY · BugHunt', 'Escopo escrito, sempre', 'Contas próprias de teste'],
  },
  {
    kicker: '03 / HARDWARE',
    title: 'RF, NFC e firmware embarcado',
    text: 'Cardputer ADV com Cap CC1101 e NFC no bolso, Raspberry Pi 4 com Kali na bancada. Firmware próprio, leitura de sinais e automação para estudo e laboratório.',
    items: ['ESP32-S3 · CC1101 · NFC', 'Raspberry Pi 4 · Kali', 'Firmware e WebUI próprios'],
  },
]

const PROJECTS = [
  {
    kicker: 'FIRMWARE / ESP32-S3',
    title: 'REAPER',
    text: 'Firmware para o M5Stack Cardputer ADV com Cap CC1101 e NFC: 23 módulos de RF, rede, BLE e NFC, WebUI completa, instalador pelo navegador e pipeline de build que publica cada versão automaticamente.',
    meta: 'v9.0 · M5Burner em revisão',
    href: LINKS.reaperSite,
    linkLabel: 'Site e instalador',
    repo: LINKS.reaperRepo,
  },
  {
    kicker: 'OPEN SOURCE / BRUCE',
    title: 'Contribuições ao Bruce',
    text: 'Ferramentas de rede escritas e testadas no hardware para o firmware Bruce: banner grabbing, descoberta mDNS, Wake-on-LAN e Net Tools, submetidas como pull requests ao projeto.',
    meta: 'PRs #3255–#3258 em revisão',
    href: 'https://github.com/BruceDevices/firmware/pulls?q=is%3Apr+author%3AWessYu',
    linkLabel: 'Ver pull requests',
    repo: 'https://github.com/WessYu/firmware',
  },
  {
    kicker: 'REFERÊNCIA / SEGURANÇA',
    title: 'Catálogo de ferramentas',
    text: 'Catálogo público e pesquisável com 210 ferramentas de segurança organizadas por área, cada uma com finalidade, uso e exemplos. Feito para consulta rápida durante estudo e trabalho de campo.',
    meta: '210 ferramentas · 10 áreas',
    href: LINKS.catalogo,
    linkLabel: 'Abrir catálogo',
    repo: 'https://github.com/WessYu/reaper-catalogo',
  },
  {
    kicker: 'DEV TOOLING / QUALIDADE',
    title: 'Component Vault',
    text: 'Governança de componentes baseada em análise AST de TypeScript: políticas do repositório, baseline para código legado, correções automáticas guardadas e enforcement em pull request.',
    meta: 'TypeScript · AST · CI',
    href: 'https://component-vault-dun.vercel.app',
    linkLabel: 'Ver produto',
    repo: 'https://github.com/WessYu/component-vault',
  },
  {
    kicker: 'DEV TOOLING / PERFORMANCE',
    title: 'Velocity',
    text: 'Diagnóstico de performance com evidência: análise estática, medição de build, métricas reais em Chromium, benchmarks de Node e gates de regressão em CI com relatórios JSON e SARIF.',
    meta: 'Chromium · Benchmark · CI',
    href: 'https://github.com/WessYu/velocity',
    linkLabel: 'Ver código',
    repo: 'https://github.com/WessYu/velocity',
  },
  {
    kicker: 'APPSEC / DEFENSIVO',
    title: 'SPECTER e NEXUS',
    text: 'SPECTER procura regressões de segurança em código, dependências e aplicação publicada. NEXUS orquestra qualidade, performance e segurança em um único gate antes do merge.',
    meta: 'AppSec · SARIF · Engineering gate',
    href: 'https://github.com/WessYu/SPECTER',
    linkLabel: 'Ver código',
    repo: 'https://github.com/WessYu/NEXUS',
  },
]

const STACK: Array<[string, string[]]> = [
  ['Segurança', ['Pentesting web', 'Infraestrutura', 'Mobile', 'Bug bounty', 'RF / NFC / BLE', 'Kali Linux']],
  ['Desenvolvimento', ['TypeScript', 'React', 'Next.js', 'Node.js', 'Fastify', 'PostgreSQL', 'Prisma']],
  ['Qualidade', ['Vitest', 'Playwright', 'GitHub Actions', 'AST tooling', 'SARIF']],
  ['Hardware', ['ESP32-S3', 'Cardputer ADV', 'CC1101', 'Raspberry Pi', 'PlatformIO']],
]

export default function App() {
  return (
    <main className="shell" id="top">
      <header className="nav">
        <a className="brand" href="#top" aria-label="Wess, início">
          <span className="brandMark" aria-hidden="true">//</span> WESS
          <span className="brandAlias">CROW</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#seguranca">Segurança</a>
          <a href="#reaper">REAPER</a>
          <a href="#projetos">Projetos</a>
          <a href="#stack">Stack</a>
          <a className="navCta" href="#contato">Contato</a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="heroCopy">
          <p className="eyebrow">Pentester · Developer · Hardware hacker</p>
          <h1 id="hero-title">Wesley Cruz</h1>
          <p className="tagline">
            Segurança ofensiva em web, infraestrutura e mobile — e as ferramentas para provar cada achado.
          </p>
          <p className="lede">
            Trabalho dos dois lados do sistema: testo aplicações e redes com autorização e escopo claro, e construo
            o software ao redor disso, de firmware embarcado a ferramentas de engenharia publicadas em npm.
          </p>
          <div className="heroActions">
            <a className="button buttonPrimary" href="#reaper">Conhecer o REAPER</a>
            <a className="button" href={LINKS.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
          <dl className="stats">
            <div><dt>23</dt><dd>módulos no REAPER</dd></div>
            <div><dt>210</dt><dd>ferramentas catalogadas</dd></div>
            <div><dt>4</dt><dd>PRs ao firmware Bruce</dd></div>
            <div><dt>3</dt><dd>frentes: web, infra, mobile</dd></div>
          </dl>
        </div>
        <div className="heroVisual">
          <img
            className="floppy"
            src="/reaper-floppy.svg"
            alt="Disquete preto com caveira encapuzada em matriz de pontos e o nome REAPER"
            width="1904"
            height="1312"
          />
          <div className="terminal" aria-hidden="true">
            <p><span>crow@reaper:~$</span> scope --check</p>
            <p className="terminalOk">autorização confirmada · escopo fechado</p>
            <p><span>crow@reaper:~$</span> ./testar --evidencia</p>
          </div>
        </div>
      </section>

      <div className="strip" aria-hidden="true">
        <span>WEB</span><i>·</i><span>INFRA</span><i>·</i><span>MOBILE</span><i>·</i><span>RF</span><i>·</i>
        <span>NFC</span><i>·</i><span>BLE</span><i>·</i><span>FIRMWARE</span><i>·</i><span>BUG BOUNTY</span>
      </div>

      <section className="section" id="seguranca" aria-labelledby="seguranca-title">
        <div className="sectionHead">
          <p className="eyebrow">Segurança</p>
          <h2 id="seguranca-title">Ofensivo com método, dentro do escopo.</h2>
          <p>
            Nada de teste no escuro. Cada trabalho começa com autorização e limites escritos, e termina com
            evidência que outra pessoa consegue reproduzir.
          </p>
        </div>
        <div className="cardGrid">
          {SECURITY.map((card) => (
            <article className="card" key={card.title}>
              <p className="cardKicker">{card.kicker}</p>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <ul>
                {card.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section reaper" id="reaper" aria-labelledby="reaper-title">
        <div className="sectionHead">
          <p className="eyebrow">Projeto em destaque</p>
          <h2 id="reaper-title">REAPER para Cardputer ADV</h2>
          <p>
            Firmware próprio para o M5Stack Cardputer ADV com Cap CC1101 e NFC. Menu único com todas as
            ferramentas soltas, WebUI completa pela rede do próprio aparelho, galeria, emulador Game Boy e
            instalador direto pelo navegador. Cada versão nova compila e publica sozinha pelo pipeline do repositório.
          </p>
          <div className="heroActions">
            <a className="button buttonPrimary" href={LINKS.reaperSite} target="_blank" rel="noreferrer">
              Instalar pelo cabo ↗
            </a>
            <a className="button" href={LINKS.reaperRepo} target="_blank" rel="noreferrer">Código no GitHub ↗</a>
          </div>
          <p className="finePrint">Versão 9.0 · também submetido ao M5Burner, aguardando revisão.</p>
        </div>
        <ModuleDemo />
      </section>

      <section className="section" id="projetos" aria-labelledby="projetos-title">
        <div className="sectionHead">
          <p className="eyebrow">Projetos</p>
          <h2 id="projetos-title">Trabalho publicado, não promessa.</h2>
          <p>Firmware, contribuições open source e ferramentas de engenharia com código aberto e prova reproduzível.</p>
        </div>
        <div className="cardGrid">
          {PROJECTS.map((project) => (
            <article className="card projectCard" key={project.title}>
              <p className="cardKicker">{project.kicker}</p>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
              <p className="projectMeta">{project.meta}</p>
              <div className="cardLinks">
                <a href={project.href} target="_blank" rel="noreferrer">{project.linkLabel} ↗</a>
                {project.repo !== project.href && (
                  <a href={project.repo} target="_blank" rel="noreferrer">GitHub ↗</a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="stack" aria-labelledby="stack-title">
        <div className="sectionHead">
          <p className="eyebrow">Stack</p>
          <h2 id="stack-title">Ferramentas de trabalho, sem enfeite.</h2>
        </div>
        <div className="stackGrid">
          {STACK.map(([group, items]) => (
            <div className="stackGroup" key={group}>
              <h3>{group}</h3>
              <div className="chips">
                {items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
          ))}
        </div>
        <ol className="method">
          <li><span>01</span><div><strong>Escopo e autorização</strong><p>Limites escritos antes de qualquer teste.</p></div></li>
          <li><span>02</span><div><strong>Exploração com evidência</strong><p>Caminho reproduzível, não só o alerta da ferramenta.</p></div></li>
          <li><span>03</span><div><strong>Relatório e correção</strong><p>Impacto, prova e o que mudar para fechar a falha.</p></div></li>
          <li><span>04</span><div><strong>Código que sustenta</strong><p>Automação e gates para a regressão não voltar.</p></div></li>
        </ol>
      </section>

      <footer className="footer" id="contato">
        <div>
          <p className="eyebrow">Contato</p>
          <h2>Vamos testar o que importa.</h2>
          <p>
            Caxias do Sul, RS · trabalho remoto. Aberto a oportunidades em segurança ofensiva e desenvolvimento,
            e a projetos com escopo sério.
          </p>
        </div>
        <div className="footerLinks">
          <a href={LINKS.email}>wess.c@proton.me</a>
          <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub · WessYu ↗</a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={LINKS.resume} download>Currículo em PDF</a>
        </div>
        <p className="footerNote">// WESS · CROW · REAPER — Caxias do Sul, Brasil</p>
      </footer>
    </main>
  )
}

function ModuleDemo() {
  const [selected, setSelected] = useState(2)
  const listRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const row = listRef.current?.querySelector<HTMLElement>(`[data-index="${selected}"]`)
    row?.scrollIntoView({ block: 'nearest' })
  }, [selected])

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key.toLowerCase() === 's') {
      event.preventDefault()
      setSelected((value) => Math.min(value + 1, MODULES.length - 1))
    }
    if (event.key === 'ArrowUp' || event.key.toLowerCase() === 'w') {
      event.preventDefault()
      setSelected((value) => Math.max(value - 1, 0))
    }
  }

  const current = MODULES[selected]

  return (
    <div className="demo">
      <div className="demoScreen">
        <div className="demoBar">
          <span>// REAPER</span>
          <span>{selected + 1}/{MODULES.length}</span>
        </div>
        <div
          className="demoList"
          ref={listRef}
          tabIndex={0}
          role="listbox"
          aria-label="Módulos do REAPER. Use as setas ou W e S para navegar."
          aria-activedescendant={`module-${selected}`}
          onKeyDown={onKeyDown}
        >
          {MODULES.map((module, index) => (
            <button
              key={module.name}
              id={`module-${index}`}
              data-index={index}
              type="button"
              role="option"
              aria-selected={index === selected}
              className={index === selected ? 'demoRow isSelected' : 'demoRow'}
              onClick={() => setSelected(index)}
              onMouseEnter={() => setSelected(index)}
            >
              <span>{module.name}</span>
              <span aria-hidden="true">{index === selected ? '▶' : ''}</span>
            </button>
          ))}
        </div>
        <p className="demoHint">Clique ou use ↑ ↓ / W S, igual no aparelho.</p>
      </div>
      <div className="demoDetail" aria-live="polite">
        <p className="cardKicker">MÓDULO {String(selected + 1).padStart(2, '0')} / {MODULES.length}</p>
        <h3>{current.name}</h3>
        <p>{current.detail}</p>
      </div>
    </div>
  )
}
