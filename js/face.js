let playerImage = null;

const uploadInput = document.getElementById("imageUpload");
const previewImage = document.getElementById("facePreview");

uploadInput.addEventListener("change", (event) => {

    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function(e) {

        playerImage = new Image();

        playerImage.onload = () => {

            if (previewImage) {
                previewImage.src = playerImage.src;
            }

            console.log("Character image loaded");
        };

        playerImage.src = e.target.result;
    };

    reader.readAsDataURL(file);
});