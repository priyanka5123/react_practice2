import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Vehicle from './Vehicle.jsx'

const myelement = (
  <table>
    <thead>
      <tr>
        <th>Name</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>John</td>
      </tr>
      <tr>
        <td>Elsa</td>
      </tr>
    </tbody>
  </table>
);

// function Car({ brand, model, color, year }) {
//   return (
//     <h2>
//       I love my {year} {color} {brand} {model}!
//     </h2>
//   );
// }

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <h1>Hello React!</h1>
    <p>Welcome!</p>
    {myelement}
    <Vehicle />
    {/* <Car brand="Ford" model="Mustang" color="red" year={1969} /> */}
  </StrictMode>
);
