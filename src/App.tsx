import "./index.css";

function App() {
  return (
    <div className="resume-container">
      <header>
        <h1>VINÍCIUS ADATI</h1>

        <div className="contact-info">
          <div className="contact-item">
            <i className="fas fa-map-marker-alt"></i>
            <span>Nova Odessa - São Paulo</span>
          </div>
          <div className="contact-item">
            <i className="fas fa-phone-alt"></i>
            <span>(19) 98185-2598</span>
          </div>
          <div className="contact-item">
            <i className="fas fa-envelope"></i>
            <a href="mailto:viniciusadati2002@gmail.com">
              viniciusadati2002@gmail.com
            </a>
          </div>
          <div className="contact-item">
            <i className="fab fa-github"></i>
            <a
              href="https://github.com/ViniciusAdati"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/ViniciusAdati
            </a>
          </div>
        </div>
      </header>

      <hr className="divider" />

      <section>
        <h2>RESUMO PROFISSIONAL</h2>
        <p className="justified-text">
          Desenvolvedor Full-Stack e Analista de TI focado na construção de
          arquiteturas escaláveis e soluções orientadas a dados. Experiência na
          criação da ponte entre integrações de baixo nível (C++/IoT) e
          aplicações web de alta performance para o usuário final, com forte
          atuação no setor de agrotecnologia.
        </p>
        <p className="justified-text spacing-top">
          Especialista no ecossistema TypeScript (React, NestJS, Node.js) e na
          otimização de consultas (PostgreSQL), busco sempre entregar código
          limpo e sistemas que impulsionam análises precisas, integrando
          conceitos de Inteligência Artificial para inovação contínua.
        </p>
      </section>

      <section>
        <h2>EXPERIÊNCIA PROFISSIONAL</h2>

        <div className="experience-item">
          <h3>Analista Junior - T.I.</h3>
          <p className="institution">@TECH | Piracicaba - São Paulo</p>
          <p className="date">Outubro/2023 - Atual</p>
          <ul className="experience-desc">
            <li>
              Desenvolvimento full-stack focando no setor de agrotecnologia,
              atuando de ponta a ponta na criação, manutenção e escalabilidade
              de sistemas web complexos.
            </li>
            <li>
              Estruturação e implementação de dashboards interativos e migração
              de bibliotecas gráficas visando alta performance visual para
              análise de dados.
            </li>
            <li>
              Participação ativa na concepção de sistemas integrados a IA,
              colaborando no desenvolvimento de plataformas de risk-scoring para
              maquinário agrícola.
            </li>
            <li>
              Análise e resolução de gargalos de performance estruturais,
              substituindo excessos de requisições por agregações eficientes
              diretamente em bancos relacionais.
            </li>
          </ul>
        </div>
      </section>

      <section>
        <section>
          <h2>FORMAÇÃO ACADÊMICA</h2>

          <div className="education-item">
            <h3>Graduação Tecnológica em Inteligência Artificial</h3>
            <p className="institution">
              Faculdade de Informática e Administração Paulista (FIAP)
            </p>
            <p className="date">Previsão de conclusão: 12/2027</p>
            <p className="availability-note">
              * Modalidade EAD (Disponibilidade de horário integral)
            </p>
          </div>

          <div className="education-item">
            <h3>Bacharelado em Engenharia da Computação</h3>
            <p className="institution">
              Instituto Federal de São Paulo (IFSP) - Piracicaba
            </p>
            <p className="date">Previsão de conclusão: 12/2027</p>
            <p className="availability-note">
              * Todas as disciplinas curriculares concluídas (Disponibilidade de
              horário integral)
            </p>
          </div>
        </section>

        <div className="education-item">
          <h3>Bacharelado em Engenharia da Computação (9º semestre)</h3>
          <p className="institution">
            Instituto Federal de São Paulo (IFSP) - Piracicaba
          </p>
        </div>
      </section>

      <section>
        <h2>COMPETÊNCIAS TÉCNICAS</h2>
        <ul className="skills-list">
          <li>
            <strong>Frontend:</strong> React, TypeScript, JavaScript
          </li>
          <li>
            <strong>Backend, Dados & IA:</strong> Node.js, NestJS, Python, R
          </li>
          <li>
            <strong>Banco de Dados:</strong> PostgreSQL, MySQL, TypeORM
          </li>
          <li>
            <strong>DevOps & Cloud:</strong> Docker, AWS, CI/CD, Git, Linux
          </li>
          <li>
            <strong>Sistemas Embarcados & IoT:</strong> C++, Microcontroladores
            (ESP32)
          </li>
        </ul>
      </section>

      <section>
        <h2>CURSOS E CERTIFICAÇÕES</h2>
        <ul className="courses-list">
          <li>
            <strong>
              Curso de Python 3 do Básico ao Avançado (com projetos reais)
            </strong>{" "}
            – Udemy (141,5h)
          </li>
          <li>
            <strong>
              Web Frontend Fundamentos: HTML, CSS, JS + de 10 Projetos
            </strong>{" "}
            – Udemy (131,5h)
          </li>
          <li>
            <strong>Microsoft Office Completo (Excel, Access e Word)</strong> –
            Udemy (11h)
          </li>
        </ul>
      </section>
    </div>
  );
}

export default App;
