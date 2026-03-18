function Perfil() {
  return (
    <div className="card">
      <h2>Eduardo Augusto Griebeler</h2>

      <p className="info">Curso: Análise e Desenvolvimento de Sistemas</p>
      <p className="info">Semestre: 5º semestre</p>

      <h3 className="subtitulo">Sobre mim</h3>
      <p className="descricao">
        Sou estudante de Análise e Desenvolvimento de Sistemas, com foco em desenvolvimento web. Busco desenvolver aplicações modernas, responsivas e bem estruturadas, com atenção à usabilidade e experiência do usuário. Estou em constante aprendizado de tecnologias como HTML, CSS, JavaScript e React, com o objetivo de iniciar minha carreira como desenvolvedor front-end.
      </p>

      <h3 className="subtitulo">Habilidades</h3>
      <ul className="lista-habilidades">
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>React</li>
      </ul>
    </div>
  );
}

export default Perfil;