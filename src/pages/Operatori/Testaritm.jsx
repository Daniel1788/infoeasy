import { useState } from "react";
import Intrebare from "../../components/Intrebare";

const PaginaTestare = () => {
    const [puncte, setPuncte] = useState(0);
    const [intrebari, setIntrebari] = useState([
      {
        intrebare: "Care este simbolul pentru operația de adunare?",
        raspunsCorect: "+",
        explicatie: "Adunarea se face cu simbolul +.",
      },
      {
        intrebare: "Care este simbolul pentru operația de scădere?",
        raspunsCorect: "-",
        explicatie: "Scăderea se face cu simbolul -.",
      },
      {
        intrebare: "Care este raspunsul pentru: 3*5?",
        raspunsCorect: "15",
        explicatie: "Înmulțind 3 cu 5 obtinem 15.",
      },
      {
        intrebare: "Cum se numește operatorul /?",
        raspunsCorect: "div",
        explicatie: "Operatorul / se numește div.",
      },
      {
        intrebare: "Care este rezultatul pentru 6/3?",
        raspunsCorect: "2",
        explicatie: "Împărțind 6 la 3 obținem 2.",
      },
      {
        intrebare: "Cum se numește operatorul %?",
        raspunsCorect: "mod",
        explicatie: "Operatorul % se numește mod.",
      },
      {
        intrebare: "Care este rezultatul pentru 10%4?",
        raspunsCorect: "2",
        explicatie: "10 împărțit la 4 obtinem restul 2.",
      },
    ]);
    const [testCompletat, setTestCompletat] = useState(false);
  
    const handleRaspunsCorect = () => {
      setPuncte(puncte + 10);
      const newIntrebari = [...intrebari];
      newIntrebari.shift();
      setIntrebari(newIntrebari);
      if (newIntrebari.length === 0) {
        setTestCompletat(true);
      }
    };
  
    return (
      <div className="container mx-auto py-8">
        <h1 className="text-2xl font-semibold mb-4">Testare Operatori Aritmetici</h1>
        {intrebari.map((intrebare, index) => (
          <Intrebare
            key={index}
            intrebare={intrebare.intrebare}
            raspunsCorect={intrebare.raspunsCorect}
            explicatie={intrebare.explicatie}
            onRaspunsCorect={handleRaspunsCorect}
          />
        ))}
        {testCompletat && (
          <div className="text-green-500 font-semibold mt-4 justify-center">Felicitări! Ai răspuns corect la toate întrebările!</div>
        )}
        <div className="absolute top-0 right-0 m-4 bg-green-500 text-white px-2 py-1 rounded">
          Puncte: {puncte}
        </div>
      </div>
    );
  };
  
  export default PaginaTestare;