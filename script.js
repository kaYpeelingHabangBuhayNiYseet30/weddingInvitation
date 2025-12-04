//---------------------------------------
// FLIPBOOK CODE
//---------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  const pages = document.querySelectorAll('.page');
  const nextBtn = document.getElementById('next');
  const prevBtn = document.getElementById('prev');

  pages.forEach((page, i) => {
    page.style.zIndex = pages.length - i;
    page.style.transform = 'rotateY(0deg)';
  });

  let currentPage = 0;

  function updateButtons() {
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage >= pages.length;
  }
  updateButtons();

  nextBtn.onclick = () => {
    if (currentPage < pages.length) {
      pages[currentPage].style.transform = 'rotateY(-180deg)';
      currentPage++;
      updateButtons();
    }
  };

  prevBtn.onclick = () => {
    if (currentPage > 0) {
      currentPage--;
      pages[currentPage].style.transform = 'rotateY(0deg)';
      updateButtons();
    }
  };
});

//---------------------------------------
// RSVP FORM + EMAILJS + IMGBB
//---------------------------------------
emailjs.init("aTuy8JFKL5EzibJlu");
const imgbbAPIKey = "c9e3e3a259a5c53a4ce660db2e334fad";

async function uploadToImgBB(file) {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbAPIKey}`, {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  return data.data.url;
}

async function sendRSVP() {
  const name = document.getElementById("rsvp_name").value.trim();
  const note = document.getElementById("rsvp_note").value.trim();
  const images = document.getElementById("rsvp_images").files;
  const statusEl = document.getElementById("rsvp_status");

  if (!name) return statusEl.innerText = "Please enter your name.";
  
  statusEl.innerText = "Uploading images...";

  let imageURLs = [];
  for (let img of images) {
    try {
      imageURLs.push(await uploadToImgBB(img));
    } catch {
      return statusEl.innerText = "Error uploading images.";
    }
  }

  statusEl.innerText = "Sending RSVP...";

  const emailParams = {
    to_email: "bendolarianne@gmail.com",
    name,
    message: note || "No message",
    photos: imageURLs.join("\n")
  };

  emailjs.send("service_k3qrn5w", "template_0csgfos", emailParams)
    .then(() => statusEl.innerText = "Sent successfully!")
    .catch(() => statusEl.innerText = "Error sending RSVP.");
}
