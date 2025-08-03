import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

function App(){
  const title='IT'
return(
  <div>
<Navbar />

    <p>hello {title} </p>
    <Footer/>
  </div>
)
}
export default App;