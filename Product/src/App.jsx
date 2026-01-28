
import './App.css'
import ProductCard from './assets/components/ProductCard.jsx';

function App() {


  return (
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', gap: '2rem'}}>
      <ProductCard />
      <ProductCard />
      <ProductCard />
      <ProductCard />
    </div>
  );
}

export default App