import SCPData from "./SCPData.json";
import SCPCard from "./SCPCard";

function Home() {
  return (
    <div className="grid">
      {SCPData.map((scp) => (
        <SCPCard key={scp.id} scp={scp} />
      ))}
    </div>
  );
}

export default Home;