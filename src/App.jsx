import './App.css'
import ArrayMethods from './components/ArrayMethods'
import Card from './components/Card'

function App() {

  return (
    <>
      {/* <ArrayMethods /> */}
      <div className='parent'>
        <Card userName='Poshan Soneshwary' userProfile='ReactJS Develoepr' img='https://aldf.org/wp-content/uploads/2018/05/lamb-iStock-665494268-16x9-e1559777676675.jpg' />
        <Card userName='Bhuneshwar Nirmalkar' userProfile='Angular Develoepr' img='https://hips.hearstapps.com/hmg-prod/images/baby-animals-goat-65f8b2c23aa1f.jpg?crop=0.668xw:1.00xh;0.0629xw,0' />
        <Card userName='M Namasivayam' userProfile='SAP/ABAP Develoepr' img='https://cdn.sanity.io/images/c4jrmm6w/production/2e6b05a9570d91dc9487af56166d7e4b7ae6b40e-1420x1090.png?q=80&h=700&auto=format' />
        <Card userName='Apoorv Ambast' userProfile='Film Director/Producer' img='https://media.wired.com/photos/593261cab8eb31692072f129/3:2/w_2560%2Cc_limit/85120553.jpg' />
      </div>
    </>
  )
}

export default App
