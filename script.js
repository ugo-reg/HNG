function updateTime() {
  const timeEl = document.getElementById('current-time');
  timeEl.textContent = Date.now().toString();
  
}
updateTime();


setInterval(updateTime, 3000);


const avatarInput = document.getElementById('avatar-upload');
const avatarImg = document.getElementById('avatar-image');

avatarInput.addEventListener('change', function () {
  const file = avatarInput.files[0];
  if (file) {
    const url = URL.createObjectURL(file);
    avatarImg.src = url;
    avatarImg.alt = "Uploaded user avatar";
  }
  else{`please select a file`}
});

