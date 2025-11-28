const input = document.getElementById("imageInput")
const preview = document.getElementById("preview")

const savedImage = localStorage.getItem("profileImage")
if (savedImage) preview.src = savedImage

input.addEventListener("change", () => {
    const file = input.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
        preview.src = reader.result
        localStorage.setItem("profileImage", reader.result)
    }
    reader.readAsDataURL(file)
})

