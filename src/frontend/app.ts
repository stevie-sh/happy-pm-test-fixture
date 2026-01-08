// Frontend application

export function renderUserList(container: HTMLElement, users: { name: string }[]): void {
  const ul = document.createElement("ul");
  for (const user of users) {
    const li = document.createElement("li");
    li.textContent = user.name;
    ul.appendChild(li);
  }
  container.appendChild(ul);
}

export function showError(message: string): void {
  const div = document.createElement("div");
  div.className = "error";
  div.textContent = message;
  document.body.appendChild(div);
}
