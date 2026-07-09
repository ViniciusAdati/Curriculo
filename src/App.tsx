import "./index.css";

function App() {
  return (
    <div className="resume-container">
      <header>
        <h1>VINICIUS ADATI</h1>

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
        <h2>SOBRE MIM</h2>
        <p className="justified-text">
          Sou Analista de TI Fullstack e Desenvolvedor apaixonado por entender a
          tecnologia por baixo dos panos. Como um autêntico "sansei"
          (descendente de japoneses da terceira geração), trago da minha herança
          cultural o profundo respeito pela educação e a busca pela excelência
          contínua. Minha jornada acadêmica iniciou na Engenharia da Computação
          e, atualmente, me aprofundo em Inteligência Artificial.
        </p>
        <p className="justified-text spacing-top">
          Minha especialidade é construir a ponte entre o hardware e o usuário
          final. Atuo desde integrações de baixo nível com C++ e
          microcontroladores (ESP32) até o desenvolvimento de aplicações
          completas utilizando Node.js, Python, React e TypeScript, focando
          sempre em arquiteturas escaláveis, código limpo e soluções orientadas
          a dados e automação para o setor de agrotecnologia.
        </p>
      </section>

      <section>
        <h2>FORMAÇÃO ACADÊMICA</h2>

        <div className="education-item">
          <h3>Tecnólogo em IA (Início em 02/2026)</h3>
          <p className="institution">FIAP</p>
        </div>

        <div className="education-item">
          <h3>Bacharelado em Engenharia da Computação (9º semestre)</h3>
          <p className="institution">
            Instituto Federal de São Paulo - Piracicaba
          </p>
        </div>
      </section>

      <section>
        <h2>EXPERIÊNCIA PROFISSIONAL</h2>

        <div className="experience-item">
          <h3>Analista Junior - T.I.</h3>
          <p className="institution">@TECH | Piracicaba - São Paulo</p>
          <p className="date">Outubro/2023 - Atual</p>
          <ul className="experience-desc">
            <li>
              Desenvolvimento fullstack focando no setor de agrotecnologia,
              atuando de ponta a ponta na criação e manutenção de sistemas web
              complexos.
            </li>
            <li>
              Estruturação e implementação de dashboards interativos para
              sistemas de risk-scoring de maquinário agrícola utilizando
              inteligência artificial.
            </li>
          </ul>
        </div>
      </section>

      <section>
        <h2>COMPETÊNCIAS TÉCNICAS</h2>
        <ul className="skills-list">
          <li>
            <strong>Frontend:</strong> React, TypeScript, JavaScript
          </li>
          <li>
            <strong>Backend, Dados & IA:</strong> Python, R, Node.js, NestJS
          </li>
          <li>
            <strong>Banco de Dados:</strong> PostgreSQL, MySQL
          </li>
          <li>
            <strong>DevOps & Cloud:</strong> CI/CD, Criação de Pipelines,
            Docker, AWS
          </li>
          <li>
            <strong>Sistemas Embarcados & IoT:</strong> C++, Microcontroladores
            (ESP32)
          </li>
        </ul>
      </section>
    </div>
  );
}

export default App;
