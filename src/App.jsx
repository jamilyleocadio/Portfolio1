const LINKEDIN = "https://www.linkedin.com/in/jamily-leocadio-322635427";
const GITHUB = "https://github.com/jamilyleocadio";
const EMAIL = "evelenjamilly38@gmail.com";

const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

const skills = [
  { name: "HTML5 & CSS3 (Layouts Responsivos)", level: "PRÁTICA" },
  { name: "JavaScript (ES6+ & Consumo de APIs)", level: "PRÁTICA" },
  { name: "React & React Router", level: "EM ESTUDO" },
  { name: "Git & GitHub (Versionamento)", level: "PRÁTICA" },
  { name: "Lógica de Programação & Algoritmos", level: "PRÁTICA" },
];

const projects = [
  {
    tag: "REACT • VITE • TAILWIND",
    title: "Diretório de Usuários (SPA React)",
    description:
      "Aplicação Single Page Application desenvolvida em React com React Router e consumo de API REST pública, contando com busca dinâmica, validação de formulário, rotas de detalhes e interface responsiva para desktop e mobile.",
    link: { href: "https://github.com/jamilyleocadio/entregavel8DIDR", label: "GitHub ↗" },
    footer: { href: "https://github.com/jamilyleocadio/entregavel8DIDR", label: "github.com/jamilyleocadio/entregavel8DIDR —" },
  },
  {
    tag: "HTML • CSS • JAVASCRIPT",
    title: "Verificação de Veracidade",
    description:
      "Projeto front-end desenvolvido para auxiliar usuários a identificar informações falsas, notícias e sites fraudulentos na internet, apoiando a checagem de fontes confiáveis e prevenindo golpes digitais.",
    link: { href: "https://github.com/Wolim-a/Trilha-Front-end", label: "GitHub ↗" },
    footer: { href: "https://github.com/Wolim-a/Trilha-Front-end", label: "github.com/Wolim-a/Trilha-Front-end —" },
  },
  {
    tag: "GITHUB • LINKEDIN • CERTIFICADOS",
    title: "Desafios de Código, Trabalhos & Certificações",
    description:
      "Coleção contínua de exercícios de lógica de programação, desafios de maratona tecnológica, atividades acadêmicas e certificados de participação publicados no meu GitHub e LinkedIn.",
    link: { href: GITHUB, label: "Ver Perfil ↗" },
    footer: { href: LINKEDIN, label: "Conferir certificados no LinkedIn —" },
  },
  {
    tag: "HTML • CSS • JAVASCRIPT",
    status: "EM ANDAMENTO",
    title: "Manual de sobrevivência do aluno",
    description:
      "O projeto ajuda estudantes a se orientarem dentro do campus por meio de uma experiência mobile focada em localizar setores e facilitar a rotina acadêmica.",
    link: { href: "https://manualdoestudante.vercel.app", label: "Preview ↗" },
    footer: {
      href: "https://manualdoestudante.vercel.app",
      label:
        "Projeto institucional vencedor de concurso de inovação do CEUMA assumido como desafio real na turma TechX para resolver a localização indoor e orientação de alunos no campus.",
    },
  },
];

const timeline = [
  {
    tag: "GRADUAÇÃO",
    title: "Bacharelado em Engenharia da Computação",
    text: "1º Período — Foco em algoritmos, fundamentos da computação e desenvolvimento de software.",
  },
  {
    tag: "COMPETIÇÃO • CERTIFICADO",
    title: "Maratona de Programação / Tecnologia",
    text: "Participação prática em resolução de problemas lógicos sob tempo limitado.",
  },
  {
    tag: "EVENTO",
    title: "Feira do Empreendedor — Sebrae",
    text: "Imersão em inovação, tecnologia aplicada a negócios e networking.",
  },
];

const contacts = [
  { icon: "GH", label: "github.com/jamilyleocadio", href: GITHUB, external: true },
  { icon: "IN", label: "linkedin.com/in/jamily-leocadio-322635427", href: LINKEDIN, external: true },
  { icon: "@", label: EMAIL, href: `mailto:${EMAIL}` },
];

/* ---------- Componentes pequenos ---------- */

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto max-w-[1120px] px-6 ${className}`}>{children}</div>
);

const SectionTag = ({ children }) => (
  <span className="mb-4 block text-xs font-semibold tracking-[0.2em] text-accent">{children}</span>
);

const SectionTitle = ({ children }) => (
  <h2 className="mb-5 font-serif text-[clamp(2rem,4vw,2.8rem)] leading-[1.15]">{children}</h2>
);

const extProps = { target: "_blank", rel: "noopener noreferrer" };

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-sm">
      <Container className="flex h-[72px] items-center justify-between">
        <a href="#inicio" className="text-[0.85rem] font-semibold tracking-[0.18em]">
          JAMILY LEOCADIO
        </a>
        <nav className="flex gap-7">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-[0.85rem] text-muted transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="py-16 md:py-24">
      <Container className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="mb-6 inline-block border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-[0.72rem] tracking-[0.16em] text-accent">
            ● DISPONÍVEL PARA OPORTUNIDADES
          </span>
          <h1 className="mb-6 font-serif text-[clamp(3rem,6vw,4.8rem)] font-bold leading-[1.05]">
            Olá, eu sou
            <br />
            Jamily
            <br />
            Leocadio.
          </h1>
          <p className="mb-4 text-[0.85rem] font-semibold tracking-[0.18em] text-accent">
            ESTUDANTE DE ENGENHARIA DA COMPUTAÇÃO
          </p>
          <p className="mb-9 max-w-[480px] text-muted">
            Estudante do 1º período apaixonada por desenvolvimento web e resolução de problemas.
            Construindo aplicações práticas com HTML, CSS, JavaScript e React.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#projetos"
              className="bg-accent px-6 py-3.5 text-[0.8rem] font-semibold tracking-[0.16em] text-white transition-opacity hover:opacity-90"
            >
              CONHEÇA MEU TRABALHO <span>→</span>
            </a>
            <a
              href={LINKEDIN}
              {...extProps}
              className="border border-line px-6 py-3.5 text-[0.8rem] font-semibold tracking-[0.16em] transition-colors hover:border-accent"
            >
              LINKEDIN
            </a>
          </div>
        </div>

        {/* Para usar sua foto: salve como public/perfil.jpg e troque o bloco abaixo por
            <img src="/perfil.jpg" alt="Jamily Leocadio" className="max-h-[420px] w-full border border-line object-cover" /> */}
        <div className="border border-line bg-surface p-6">
          <div className="mb-4 flex items-center gap-2 border-b border-line pb-4">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2f2b27]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2f2b27]" />
            <span className="ml-auto text-xs text-muted">perfil.js</span>
          </div>
          <pre className="overflow-x-auto font-mono text-[0.88rem] leading-[1.7] text-[#e4ded5]">
            <code>{`const desenvolvedora = {
  nome: "Jamily Leocadio",
  curso: "Engenharia da Computação",
  periodo: "1º Período",
  stack: ["HTML", "CSS", "JavaScript", "React", "Git"],
  foco: "Desenvolvimento Web & Lógica",
  status: "Aberta a oportunidades"
};`}</code>
          </pre>
        </div>
      </Container>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="border-t border-line py-22">
      <Container className="grid gap-14 md:grid-cols-2">
        <div>
          <SectionTag>SOBRE MIM</SectionTag>
          <SectionTitle>Construindo base sólida com prática constante.</SectionTitle>
          <p className="mb-4 text-muted">
            Sou estudante do 1º período de Engenharia da Computação e venho transformando o que
            aprendo em sala de aula e nos estudos em aplicações reais.
          </p>
          <p className="mb-4 text-muted">
            Já desenvolvi projetos utilizando{" "}
            <strong className="font-medium text-ink">HTML, CSS, JavaScript e React</strong>, além de
            praticar lógica de programação, versionamento com Git/GitHub e participar de maratonas de
            tecnologia e eventos de inovação como a Feira do Empreendedor (Sebrae).
          </p>
        </div>

        <div>
          <SectionTag>TECNOLOGIAS & CONHECIMENTOS</SectionTag>
          <ul className="mt-2">
            {skills.map((s) => (
              <li
                key={s.name}
                className="flex items-center justify-between gap-4 border-b border-line py-[18px] text-[0.95rem]"
              >
                <span>{s.name}</span>
                <span className="shrink-0 text-[0.72rem] font-semibold tracking-[0.16em] text-accent">
                  {s.level}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="flex flex-col justify-between border border-line bg-surface p-7 transition duration-200 hover:-translate-y-[3px] hover:border-accent">
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[0.7rem] tracking-[0.14em] text-muted">{project.tag}</span>
          {project.status && (
            <span className="whitespace-nowrap border border-accent/40 bg-accent/10 px-2 py-[3px] text-[0.64rem] font-semibold tracking-[0.1em] text-accent">
              {project.status}
            </span>
          )}
          <a href={project.link.href} {...extProps} className="text-[0.8rem] font-medium text-accent">
            {project.link.label}
          </a>
        </div>
        <h3 className="mb-3 font-serif text-[1.4rem]">{project.title}</h3>
        <p className="mb-6 text-[0.92rem] text-muted">{project.description}</p>
      </div>
      <div>
        <a href={project.footer.href} {...extProps} className="break-all text-[0.82rem] text-accent">
          {project.footer.label}
        </a>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projetos" className="border-t border-line py-22">
      <Container>
        <SectionTag>PORTFÓLIO</SectionTag>
        <SectionTitle>Projetos em Destaque</SectionTitle>
        <p className="mb-11 text-muted">
          Aplicações acadêmicas e práticas desenvolvidas ao longo da minha jornada.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function Experience() {
  return (
    <section className="border-t border-line py-22">
      <Container className="grid gap-14 md:grid-cols-2">
        <div>
          <SectionTag>VIVÊNCIAS & FORMAÇÃO</SectionTag>
          <SectionTitle>Além da sala de aula</SectionTitle>
        </div>
        <div className="flex flex-col gap-7">
          {timeline.map((t) => (
            <div key={t.title} className="border-b border-line pb-6">
              <span className="text-[0.72rem] tracking-[0.16em] text-accent">{t.tag}</span>
              <h3 className="my-1.5 text-[1.15rem]">{t.title}</h3>
              <p className="text-[0.92rem] text-muted">{t.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contato" className="border-t border-line py-20">
      <Container className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <SectionTag>CONTATO</SectionTag>
          <SectionTitle>Vamos conversar?</SectionTitle>
          <p className="text-muted">
            Estou disponível para oportunidades de estágio, jovem aprendiz ou projetos iniciais na
            área de tecnologia.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          {contacts.map((c) => (
            <a
              key={c.label}
              href={c.href}
              {...(c.external ? extProps : {})}
              className="flex items-center gap-4 border border-line bg-surface px-[18px] py-3.5 transition-colors hover:border-accent"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center border border-accent text-xs font-semibold text-accent">
                {c.icon}
              </span>
              <span className="break-all">{c.label}</span>
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
