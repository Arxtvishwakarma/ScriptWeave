document.addEventListener('DOMContentLoaded', () => {
    const htmlInput = document.getElementById('htmlInput');
    const cssInput = document.getElementById('cssInput');
    const jsInput = document.getElementById('jsInput');
    const output = document.getElementById('output');
    const resetBtn = document.getElementById('resetBtn');

    function updatePreview() {
        const html = htmlInput.value;
        const css = `<style>${cssInput.value}</style>`;
        const js = `<script>${jsInput.value}<\/script>`;
        const fullCode = html + css + js;

        const doc = output.contentDocument || output.contentWindow.document;
        doc.open();
        doc.write(fullCode);
        doc.close();
    }

    // Update preview on input change
    htmlInput.addEventListener('input', updatePreview);
    cssInput.addEventListener('input', updatePreview);
    jsInput.addEventListener('input', updatePreview);

    // Reset button
    resetBtn.addEventListener('click', () => {
        htmlInput.value = '';
        cssInput.value = '';
        jsInput.value = '';
        updatePreview();
    });

    // Initial load
    updatePreview();
});