import Card from "./components/Card"
import Counter from"./components/Counter"
import "./App.css"



function App() {

  const posts = [
    { 
      id: 1, 
      title: 'Starlink', 
      subtitle: 'Este servicio comineza a ofrecer conexion satelitalal celular en Latinoamerica reduciendo a 0 el costo de servicio', 
      color: 'blue' 
    },

    { 
      id: 2, 
      title: 'ConstruEcuador', 
      subtitle: 'Credito VIP en Conocoto Casas con credito VIP 3 habitaciones con piscina, Gym y pista de Joggins lo fregado el trafico', 
      color: 'red' 
    },
    { 
      id: 3,
      title: 'Inteligencia Artificial', 
      subtitle: 'Esto continua desarrollandose a pasos a gigantados donde la mayoria se ve beneficiado mientras nosotros los vemos como una ayuda', 
      color: 'orange' 
    },
    { 
      id: 4,
      title: 'Evolución y Adopción de Next.js y el Desarrollo Full-Stack con React 4', 
      subtitle: 'La librería React sigue dominando el desarrollo de interfaces de usuario, pero la tendencia se inclina hacia frameworks de meta-desarrollo que ofrecen soluciones full-stack completas', 
      color: 'green' 
    },
  
  ];

  return (
    <>
      <div>
        <Counter />
      </div>
      <div>
        {posts.map((post) => (
          <Card
            key={post.id}
            title={post.title}
            subTitle={post.subtitle}
            color={post.color}
          />
        ))
        }
      </div>
      </>
    )
}

export default App