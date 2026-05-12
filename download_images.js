const fs = require('fs');
const https = require('https');
const path = require('path');

const files = fs.readdirSync(__dirname);
const urlFiles = files.filter(f => f.startsWith('recuerdo') && f.endsWith('.url'));

urlFiles.forEach(file => {
    const content = fs.readFileSync(path.join(__dirname, file), 'utf8');
    const match = content.match(/URL=(.+)/);
    if (match && match[1]) {
        const url = match[1].trim();
        const baseName = path.basename(file, '.url');
        const dest = path.join(__dirname, baseName + '.jpg');
        
        console.log(`Downloading ${url} to ${dest}`);
        
        const fileStream = fs.createWriteStream(dest);
        https.get(url, (res) => {
            res.pipe(fileStream);
            fileStream.on('finish', () => {
                fileStream.close();
                console.log(`Finished downloading ${baseName}.jpg`);
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => {});
            console.error(`Error downloading ${file}: ${err.message}`);
        });
    }
});
