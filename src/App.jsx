import './App.css'
import { Contador } from './componentes/contador'
import { Ambiente } from './componentes/Ambiente'

export function App() {
  //estructuracion
  const animales = ["perro", "gato", "pez"]
  //destructuracion
  const [animal1, animal2, animal3] = animales

  console.log(animal1)
  console.log(animal2)
  console.log(animal3)

  return (
    <>
    <h1>Contador</h1>
    <Contador/>
     
    <Ambiente/> 
    </> 
  )
}

