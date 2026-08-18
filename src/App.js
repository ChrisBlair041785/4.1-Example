function Profile1() { 
  return(
    <>
      <img src="https://i.imgur.com/QIrZWGIs.jpg"
      alt="Alan L. Hart" /><br/>
      <text>Alan L. Hart</text>
    </>
  );
}
function Profile2() { 
  return(
    <>
      <img src="https://i.imgur.com/jA8hHMpm.jpg"
      alt="Katsuko Saruhashi" /><br/>
      <text>Katsuko Saruhashi</text>
    </>
  );
}
function Profile3() { 
  return(
    <>
      <img src="https://i.imgur.com/lICfvbD.jpg"
      alt="Aklilu Lemma" /><br/>
      <text>Aklilu Lemma</text>
    </>
  );
}
export default function Gallery() { 
  return( 
    <section> 
      <h1>Amazing Scientists</h1>
      <Profile1 /><br/>
      <Profile2 /><br/>
      <Profile3 /><br/>
    </section>
  );
}
function App() {
  return (
    <div className="App">
      <header className="App-header">
       <h1>       
        <Gallery />
       </h1>
      </header>
    </div>
  );
}
