const express = require('express');
const ngrok = require('@ngrok/ngrok');
const http = require('http');
const path = require('path');

const app = express();
const port = 3000;



app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'home', 'index.html'));
});

app.get('/LiveChat', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'dummy', 'Miaw.html'));
});

app.get('/CR', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'cr', 'MiawCR.html'));
});

app.get('/api/datetime', (req, res) => {
    const now = new Date();

    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZoneName: 'short',
        timeZone: 'Asia/Bangkok'
    };

    const formatter = new Intl.DateTimeFormat('en-US', options);
    const formattedDateTime = formatter.format(now);

    res.json({ datetime: formattedDateTime });
});

const server = http.createServer(app);

server.listen(port, () => {
    console.log(`Express server running at http://localhost:${port}/`);
    ngrok.connect({ addr: 8080, authtoken_from_env: true })
	.then(listener => console.log(`Ingress established at: ${listener.url()}`));
    
});