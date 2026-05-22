

const titleInput = document.getElementById("title");
const urlInput = document.getElementById("url");
const addBtn = document.getElementById("addBtn");
const linkContainer = document.getElementById("linkContainer");
const error = document.getElementById("error");
const themeBtn = document.getElementById("themeBtn");

let links = JSON.parse(localStorage.getItem("links")) || [];


let darkMode = JSON.parse(localStorage.getItem("darkMode")) || false;

if (darkMode) {
  document.body.classList.add("dark");
  themeBtn.innerText = "☀ Light Mode";
}


function renderLinks() {
  linkContainer.innerHTML = "";

  links.forEach((link, index) => {

    const div = document.createElement("div");
    div.classList.add("link-card");

    div.innerHTML = `
      <a href="${link.url}" target="_blank">
        ${link.title}
      </a>

      <button class="remove-btn" onclick="removeLink(${index})">
        Remove
      </button>
    `;

    linkContainer.appendChild(div);
  });
}


function isValidURL(url) {
  return url.startsWith("https://");
}


addBtn.addEventListener("click", () => {

  const title = titleInput.value.trim();
  const url = urlInput.value.trim();

  if (title === "" || url === "") {
    error.innerText = "All fields are required!";
    return;
  }

  if (!isValidURL(url)) {
    error.innerText = "URL must include https://";
    return;
  }

  error.innerText = "";

  const newLink = {
    title,
    url
  };

  links.push(newLink);

  
  localStorage.setItem("links", JSON.stringify(links));

  renderLinks();

  titleInput.value = "";
  urlInput.value = "";
});


function removeLink(index) {

  links.splice(index, 1);

  localStorage.setItem("links", JSON.stringify(links));

  renderLinks();
}


themeBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  localStorage.setItem("darkMode", JSON.stringify(isDark));

  themeBtn.innerText = isDark
    ? "☀ Light Mode"
    : "🌙 Dark Mode";
});


renderLinks();