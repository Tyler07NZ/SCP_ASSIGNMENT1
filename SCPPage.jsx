import { useParams } from "react-router-dom";
import SCPData from "./SCPData.json";

function SCPPage() {
  const { id } = useParams();
  const scp = SCPData.find(item => item.id === id);

  if (!scp) return <p>File not found</p>;

  return (
    <div className="details">
      <h1>{scp.id}: {scp.name}</h1>
      <p><strong>Object Class:</strong> {scp.objectClass}</p>
      <img src={scp.image} alt={scp.name} />
      <h2>Special Containment Procedures</h2>
      <p>{scp.containment}</p>
      <h2>Description</h2>
      <p>{scp.description}</p>
    </div>
  );
}

export default SCPPage;