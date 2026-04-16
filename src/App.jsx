import React, { useState } from 'react';
import ProjectCard from './components/ProjectCard';
import './index.css'; 
import foto from './assets/foto.jpg';

const meusProjetos = [
  { id: 1, titulo: "Projeto 01 - Página", descricao: "Uma página feita com HTML, CSS e JavaScript.", link: "#" },
  { id: 2, titulo: "Projeto 02 - Portfólio", descricao: "Meu portfólio de apresentação feito com HTML, CSS e JavaScript.", link: "#" },
  { id: 3, titulo: "Projeto 03 - Página 2", descricao: "Uma página feita com HTML, CSS e JavaScript..", link: "#" }
];

function App() {
  const [temaEscuro, setTemaEscuro] = useState(false);
  const alternarTema = () => setTemaEscuro(!temaEscuro);

  const [formData, setFormData] = useState({ nome: '', email: '', msg: '' });
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nome || !formData.email) {
      alert("Preencha os campos obrigatórios!");
    } else {
      alert(`Obrigado, ${formData.nome}! Mensagem enviada.`);
      setFormData({ nome: '', email: '', msg: '' }); 
    }
  };

  return (
    <div className={`${temaEscuro ? 'dark-theme' : ''}`} style={{ minHeight: '100vh' }}>
      <header>
        <h1>Meu Portifólio</h1>
          <nav>
            <ul>
                <li><a href="#sobre">Sobre</a></li>
                <li><a href="#projetos">Projetos</a></li>
                <li><a href="#contato">Contato</a></li>
                <li>
                  <button id="btn-tema" onClick={alternarTema}>
                    {temaEscuro ? 'Claro' : 'Escuro'}
                  </button>
                </li>
            </ul>
        </nav>
      </header>

      <main>
        
        <section id="sobre">
            <h2>Sobre mim </h2>
            <img src={foto} alt="foto Ariel Carvalho"/>
            <p>Olá! Meu nome é Ariel Carvalho, sou estudante do curso de Tecnologia em Sistemas para Internet e formado na área de Administração, com vínculos em instituições públicas, atuando principalmente nas áreas: Administrativas e Financeiras.</p>

            <h2>Formações acadêmicas:</h2> 
            <h3>2024 - Em andamento:</h3><p>Cursando o curso curso de Tecnologia em Sistemas para Internet - (EAD-UAPI). Pela  Universidade Estadual do Piauí - UESPI, Brasil.</p>

            <h3>2023 - 2024:</h3><p>Especialização em Empreendedorismo e inovação. Pelo
Instituto Federal de Educação, Ciências e Tecnologia do Piauí - IFPI, Brasil.</p>

            <h3>2017 - 2021:</h3><p>Graduação em Bacharel em Administração.
Instituto Federal de Educação, Ciências e Tecnologia do Piauí - IFPI, Brasil.</p>

            <h2>Curriculo Lattes:</h2> 
                <p>
        <strong>Currículo Lattes:</strong> 
        <a href="https://buscatextual.cnpq.br/buscatextual/busca.do?metodo=apresentar" target="_blank">
            Acessar meu currículo
        </a>
    </p>
        </section>

        <section id="projetos">
          <h2>Meus Projetos</h2>
          <div className="projetos-container">            
            {meusProjetos.map((projeto) => (
              <ProjectCard 
                key={projeto.id}
                titulo={projeto.titulo}
                descricao={projeto.descricao}
                link={projeto.link}
              />
            ))}
          </div>
        </section>
        
        <section id="contato">
          <h2>Contato</h2>
          <form onSubmit={handleSubmit}>
            <div class="campo">
              <label for="nome">Nome:</label>
              <input 
                id="nome" 
                type="text" 
                value={formData.nome}
                onChange={(e) => setFormData({...formData, nome: e.target.value})}
              />
            </div>
            <div class="campo">
              <label for="email">E-mail:</label>
              <input 
                id="email" 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div class="campo">
              <label for="msg">Mensagem:</label>
              <textarea 
                id="msg" 
                value={formData.msg}
                onChange={(e) => setFormData({...formData, msg: e.target.value})}
              />
            </div>
            <button type="submit">Enviar Mensagem</button>
          </form>
        </section>

      </main>

      <footer>
        <p>&copy; 2026 - Desenvolvido por Ariel Carvalho</p>
      </footer>
    </div>
  );
}

export default App;
