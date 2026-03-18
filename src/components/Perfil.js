function Perfil() {
  return (
    <div className="card">
      <h2>Eduardo Augusto Griebeler</h2>

      <p className="info">Curso: Análise e Desenvolvimento de Sistemas</p>
      <p className="info">Semestre: 5º semestre</p>

      <h3 className="subtitulo">Sobre mim</h3>
      <p className="descricao">
       Sou estudante de Análise e Desenvolvimento de Sistemas, com foco em desenvolvimento web, 
       buscando evoluir na criação de aplicações modernas, responsivas e funcionais. 
       Tenho interesse em desenvolver interfaces intuitivas e aprimorar constantemente 
       minhas habilidades em tecnologias front-end.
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