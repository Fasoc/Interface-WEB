function formatarDataBrasileira(dataISO) {
  const data = new Date(dataISO);
  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const ano = data.getFullYear();
  return `${dia}/${mes}/${ano}`;
}

const tabelaCorpo = document.getElementById("corpo-tabela");
const botao = document.getElementById("carregar");

botao.addEventListener("click", async () => {
  try {
    const response = await fetch("https://randomuser.me/api/?results=5");
    const data = await response.json();

    const usuarios = data.results.map(user => ({
      nome: `${user.name.first} ${user.name.last}`,
      email: user.email,
      dataNascimento: formatarDataBrasileira(user.dob.date),
      idade: user.dob.age
    }));

    tabelaCorpo.innerHTML = "";

    usuarios.forEach(u => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${u.nome}</td>
        <td>${u.email}</td>
        <td>${u.dataNascimento}</td>
        <td>${u.idade} anos</td>
      `;

      tabelaCorpo.appendChild(tr);
    });

    await fetch("http://localhost:3000/usuarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(usuarios)
    });

  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
  }
});
