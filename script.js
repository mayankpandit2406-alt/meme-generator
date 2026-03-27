let button = document.getElementById("button");
let memetitle = document.querySelector(".meme-title");
let memeimage = document.querySelector(".meme-image");
let authoroutput = document.querySelector(".author span");

button.addEventListener("click", () => {
  fetch("https://meme-api.com/gimme")
    .then((res) => res.json())
    .then((data) => {
      const { author, title, url } = data;

      authoroutput.textContent = author;
      memetitle.textContent = title;
      memeimage.src = url;

      console.log(author, title, url);
    })
    .catch((err) => console.log("something went wrong", err));
});
