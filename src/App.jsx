
import Header from './components/Header'
import Rose from './Rose'
import Car from './Car.jsx'
import FillForm from './FillForm'
import './App.css'
function App() {
  
  return (
    <>
      <Header />
      <Rose />
      <Car brand="Ford" title="Red" />
      <h1>Welcome to My React App!</h1>
      <FillForm />
    </>
  )
}
export default App
