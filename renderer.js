const editor = document.getElementById('editor');
const statuss = document.getElementById('statuss');


document.getElementById('open').addEventListener('click', async () => {
    const file = await window.api.openFile();
    if (!file) return;

    editor.value = file.text;
    statuss.textContent = 'Open: ' + file.path;
});


document.getElementById('save').addEventListener('click', async () => {
    const path = await window.api.saveFile(editor.value);
    if (!path) return;
    statuss.textContent = 'Save: ' + path;
});