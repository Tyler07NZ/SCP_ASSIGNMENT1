function SCPCard({ scp }) {
  return (
    <div className="card">
      <img src={scp.image} alt={scp.name} />
      <h2>{scp.id}</h2>
      <p>{scp.name}</p>
      <div className="link-box">
        <a href="https://scp-wiki.wikidot.com/scp-002" target="_blank" rel="noopener noreferrer">SCP-002</a>
      </div>
      <div className="link-box">
        <a href="https://scp-wiki.wikidot.com/scp-003" target="_blank" rel="noopener noreferrer">SCP-003</a>
      </div>
      <div className="link-box">
        <a href="https://scp-wiki.wikidot.com/scp-004" target="_blank" rel="noopener noreferrer">SCP-004</a>
      </div>
      <div className="link-box">
        <a href="https://scp-wiki.wikidot.com/scp-005" target="_blank" rel="noopener noreferrer">SCP-005</a>
      </div>
      <div className="link-box">
        <a href="https://scp-wiki.wikidot.com/scp-006" target="_blank" rel="noopener noreferrer">SCP-006</a>
      </div>
    </div>
  );
}

export default SCPCard;