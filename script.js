fetch("events.json")
  .then((response) => response.json())
  .then((events) => {
    const list = document.querySelector("#starred");
    events.forEach((event) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      const [owner, repository] = event.name.split("/");
      link.href = `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}`;
      link.textContent = event.name;
      item.append(link, ` — starred ${event.starred}`);
      list.appendChild(item);
    });
  });
