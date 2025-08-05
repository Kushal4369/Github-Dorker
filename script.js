let generatedURLs = [];

function runAllDorks() {
    const keywords = document.getElementById('keyword').value.split(',').map(k => k.trim()).filter(Boolean);
    const selectedDorks = Array.from(document.getElementById('dorkSelect').selectedOptions).map(opt => opt.value);
    const customDorks = document.getElementById('customDorks').value
        .split('\n')
        .map(k => k.trim())
        .filter(Boolean);
    const allDorks = [...selectedDorks, ...customDorks];

    const logArea = document.getElementById('logArea');
    logArea.innerHTML = '';
    generatedURLs = [];

    if (keywords.length === 0 || allDorks.length === 0) {
        alert('Please enter at least one keyword and one dork.');
        return;
    }

    for (let keyword of keywords) {
        for (let dork of allDorks) {
            const fullQuery = `${keyword} ${dork}`;
            const searchURL = `https://github.com/search?q=${encodeURIComponent(fullQuery)}&type=code`;
            generatedURLs.push(searchURL);

            const linkEl = document.createElement('a');
            linkEl.href = searchURL;
            linkEl.target = '_blank';
            linkEl.rel = 'noopener noreferrer';
            linkEl.textContent = searchURL;
            logArea.appendChild(linkEl);
        }
    }

}

function OpenURLs() {
        // Open all links in new tabs with delay to avoid popup blocking
        let i = 0;
        const openInterval = setInterval(() => {
            if (i >= generatedURLs.length) {
                clearInterval(openInterval);
            } else {
                window.open(generatedURLs[i], '_blank');
                i++;
            }
        }, 500); // delay per tab

    }

function exportPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(12);
    doc.text('GitHub Dork URLs:', 10, 10);

    let y = 20;
    for (let i = 0; i < generatedURLs.length; i++) {
        const link = generatedURLs[i];
        if (y > 280) {
            doc.addPage();
            y = 20;
        }
        doc.textWithLink(`${i + 1}. ${link}`, 10, y, { url: link });
        y += 10;
    }

    doc.save('github_dork_urls.pdf');
}

function downloadCSV() {
    if (generatedURLs.length === 0) {
        alert('No URLs to export.');
        return;
    }

    const csvContent = generatedURLs.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', 'github_dork_urls.csv');
    a.click();
}

function copyToClipboard() {
    if (generatedURLs.length === 0) {
        alert('No URLs to copy.');
        return;
    }

    const text = generatedURLs.join('\n');
    navigator.clipboard.writeText(text).then(() => {
        alert('Copied all URLs to clipboard!');
    }).catch(err => {
        alert('Failed to copy: ' + err);
    });


}
