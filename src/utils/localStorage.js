export function saveUser(user) {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
}

export function loginUser(username, password) {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  return users.find(u => u.username === username && u.password === password);
}

export function saveReport(report) {
  const list = JSON.parse(localStorage.getItem("reports") || "[]");
  list.unshift(report);
  localStorage.setItem("reports", JSON.stringify(list));
}

export function loadReports() {
  return JSON.parse(localStorage.getItem("reports") || "[]");
}
export function logout() {
  localStorage.removeItem("loggedInUser");
}
