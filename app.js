const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

const COUNTER_FILE = path.join(__dirname, 'counter.json');

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static('public'));

function readCounter() {
    return JSON.parse(fs.readFileSync(COUNTER_FILE, 'utf8'));
}

function writeCounter(data) {
    fs.writeFileSync(COUNTER_FILE, JSON.stringify(data, null, 4));
}

function addVote(side) {
    const data = readCounter();
    data[side][0].amount = String(Number(data[side][0].amount) + 1);
    writeCounter(data);
    return data;
}

app.get('/counter.json', (req, res) => {
    res.set('Cache-Control', 'no-store');
    res.json(readCounter());
});
app.post('/right', (req, res) => {
    res.json(addVote('right'));
});
app.post('/left', (req, res) => {
    res.json(addVote('left'));
});

app.listen(8080, () => {
    console.log("Serveris darbojas uz http://localhost:8080");
});
//test thing