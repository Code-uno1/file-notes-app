const fs = require('fs').promises;
const path = require('path');

const NOTES_FILE = path.join(__dirname, 'notes.json');

// Read notes safely
async function readNotes() {
    try {
        const data = await fs.readFile(NOTES_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        if (err.code === 'ENOENT') {
            return []; // file doesn't exist
        } else {
            throw err; // propagate unexpected errors
        }
    }
}

// Save notes to file
async function saveNotes(notes) {
    try {
        await fs.writeFile(NOTES_FILE, JSON.stringify(notes, null, 2), 'utf-8');
    } catch (err) {
        console.error("Error saving notes:", err);
    }
}

// Add a note
async function addNote(noteText) {
    const notes = await readNotes();
    notes.push({ text: noteText, date: new Date().toISOString() });
    await saveNotes(notes);
}

// Example usage
async function main() {
    await addNote("Learn async/await!");
    const notes = await readNotes();
    console.log("Current notes:", notes);
}

main();

