import { useState } from "react";
function AddForm(props) {
  const [nomP, setnomP] = useState("");
  const [prenomP, setprenomP] = useState("");
  function Ajouter(e) {
    e.preventDefault();
    props.transfer(nomP, prenomP);
    setnomP("");
    setprenomP("");
  }
  return (
    <div>
      <form onSubmit={Ajouter}>
        {" "}
        Nom :{" "}
        <input
          type="text"
          value={nomP}
          onChange={(e) => setnomP(e.target.value)}
        /><br/> 
        Prenom:{" "}
        <input
          type="text"
          value={prenomP}
          onChange={(e) => setprenomP(e.target.value)}
        /><br/>
        <input type="submit" value="ajouter" />
      </form>
    </div>
  );
}
export default AddForm;
