let pyodideReady = false;
let pyodide = null;

async function initPyodide() {
    if (!pyodide) {
        pyodide = await loadPyodide();
        pyodideReady = true;
        console.log('Pyodide готов');
    }
    return pyodide;
}

// Выполнить Python-код и вернуть stdout
async function runPython(code) {
    if (!pyodideReady) {
        await initPyodide();
    }
    try {
        // Перенаправляем stdout
        pyodide.runPython(`
import sys
from io import StringIO
sys.stdout = StringIO()
        `);
        pyodide.runPython(code);
        const output = pyodide.runPython('sys.stdout.getvalue()');
        return output;
    } catch (error) {
        return `Ошибка: ${error.message}`;
    }
}