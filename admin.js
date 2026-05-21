fetch("http://localhost:5000/api/logs")
  .then(res => res.json())
  .then(logs => {
    const tbody = document.querySelector("#logTable tbody");
    logs.forEach(log => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${log.cert_id}</td>
        <td>${log.verified ? "✅" : "❌"}</td>
        <td>${log.blockchain_verified ? "🔗" : "—"}</td>
        <td>${log.timestamp}</td>
      `;
      tbody.appendChild(row);
    });
  })
  .catch(err => console.error("Failed to load logs:", err));