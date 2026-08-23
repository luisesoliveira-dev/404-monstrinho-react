function Erro404() {
  return (
    <>
      <div className="codigo-erro-404">
        <h1 className="num">4</h1>
        <div className="videocrop">
          <video autoPlay loop muted src="/videos/video 3.mp4"></video>
        </div>
        <h1 className="num">4</h1>
      </div>

      <div className="textos-informativos">
        <h2 className="titulo-erro">Página não encontrada</h2>
        <p className="subtitulo-erro">
          Parece que algo está errado, estamos trabalhando nisso!
        </p>
      </div>
    </>
  );
}

export default Erro404;
