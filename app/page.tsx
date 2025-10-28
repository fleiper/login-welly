export default function Home() {
 
  return (
    <section>
      <div className="image">
        <img src="erp.png" alt="img-erp" />
      </div>
      <div className="formulario">
        <form action="">
          <div className="logoTexto"> 
          <img className="logo" src="logo.png" alt="logo" />
          <h2>Sistema de Gerenciamento</h2>
          </div>
          <label htmlFor="usuario">Usuario</label>
          <input type="text" placeholder="Digite seu Usuario" />
 
          <label htmlFor="senha">Senha</label>
          <input type="password" placeholder="Digite sua Senha" />
         
          <button>Entrar</button>
 
          <a href="/">Não tem uma conta? Cadastre-se aqui!</a>
 
        </form>
      </div>
    </section>
  );
}