import { useState } from "react";

function Listform(props) {
  const [IdM, setIdM] = useState("");
  const [nomM, setnomM] = useState("");
  const [preM, setpreM] = useState("");
  function mod(){
    props.Donnes(IdM,nomM,preM)
    setnomM("")
    setpreM("")
    setIdM("")

  }
  return (
    <div>
      <table border="1">
        <tr>
          <th>Id</th>
          <th>Nom</th>
          <th>Prenom</th>
          <th>Action</th>
        </tr>
        <tbody>
        {props.listetudiant.map(e => (
          <tr>
            <td>{e.id}</td>
            <td>{e.Nom}</td>
            <td>{e.Prenom}</td>
            <td>
              <button onClick={()=> props.sup(e.id)}>Supprimer</button>
              <button onClick={()=> {setIdM(e.id); setnomM(e.Nom);setpreM(e.Prenom)}}>modifier</button>
            </td>
          </tr>
        ))}</tbody>
      </table>
      <p>ID : {IdM}</p>
         <input type="text" value={nomM} onChange={(e)=> setnomM(e.target.value)}/><br/>   
       <input type="text" value={preM} onChange={(e)=> setpreM(e.target.value)}/><br/> 
        <input type="button" value="Modifier" onClick={mod}/>
    </div>
  );
}
export default Listform;
