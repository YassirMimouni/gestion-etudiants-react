import AddForm from "./Ajouter";
import { useState } from "react";
import Listform from "./ListForm";
import ListeEtudiant from "./Data";
function App() {
  const [List, setlist] = useState(ListeEtudiant)
  function Add(N,p){
    let et = {id: Math.max(...List.map(e=> e.id))+ 1, Nom: N,Prenom:p}
    setlist([...List,et])
  }
  function Sup(i){
    setlist(List.filter(e=> e.id != i))
  }
  function modf(idN ,nomN,preN){
    
    setlist(List.map(e => e.id == idN?{...e, id:idN, Nom: nomN ,Prenom : preN}: e))
  }

  return (
    <div>
      <AddForm transfer={Add}/>
      <Listform listetudiant={List} sup={Sup} Donnes={modf}/>
      
    </div>
  );
}
export default App;
