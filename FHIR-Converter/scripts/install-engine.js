/**
 * Cross-platform engine installer.
 * Runs client/install-engine.sh on Linux/Mac.
 * On Windows, tries bash (Git Bash / WSL), otherwise prints clear instructions.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const clientDir = path.resolve(__dirname, '../client');

function runBash(bashCmd) {
	execSync(`${bashCmd} ./install-engine.sh`, { cwd: clientDir, stdio: 'inherit' });
}

if (os.platform() === 'win32') {
	const gitBash = 'C:\\Program Files\\Git\\bin\\bash.exe';
	if (fs.existsSync(gitBash)) {
		runBash(`"${gitBash}"`);
	} else {
		try {
			// Also works with WSL or any bash on PATH
			runBash('bash');
		} catch {
			console.warn('');
			console.warn('⚠  Could not run install-engine.sh automatically on Windows.');
			console.warn('   Install Git for Windows (https://git-scm.com) or WSL, then run:');
			console.warn('     npm run postinstall:engine');
			console.warn('');
		}
	}
} else {
	// Linux / macOS — bash is always available
	runBash('bash');
}
