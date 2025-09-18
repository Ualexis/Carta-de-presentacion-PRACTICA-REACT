import './App.css'
import foto from './assets/persona.jpg';
function App() {
  return (
  <div className='Card'>
  <img src={foto} alt="persona" />
  <h1 className='titulo'>Alexis Uriel Castillo Hernandez</h1>
  <p className='descripcion'>Soy un desarrollador web junior</p>
  <button className='boton'>Ver mas</button>
  </div>
  
  );
}

export default App;
