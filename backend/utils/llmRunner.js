const { spawn } = require('child_process');

// Run a local LLM command by spawning a process and piping the prompt to stdin.
// cmd: string (command to execute, may be a script path)
// args: array of args
// prompt: string to write to stdin
// timeoutMs: optional timeout in ms
function runLLMCommand(cmd, args = [], prompt = '', timeoutMs = 60 * 1000) {
  return new Promise((resolve, reject) => {
    try {
      // spawn the command using shell to allow scripts
      const child = spawn(cmd, args, { shell: true });
      let stdout = '';
      let stderr = '';
      let timedOut = false;

      const timer = setTimeout(() => {
        timedOut = true;
        child.kill('SIGTERM');
      }, timeoutMs);

      child.stdout.on('data', (chunk) => {
        stdout += chunk.toString();
      });
      child.stderr.on('data', (chunk) => {
        stderr += chunk.toString();
      });
      child.on('error', (err) => {
        clearTimeout(timer);
        reject(new Error(`Failed to spawn LLM command: ${err.message}`));
      });
      child.on('close', (code, signal) => {
        clearTimeout(timer);
        if (timedOut) return reject(new Error('LLM command timed out'));
        if (code !== 0) {
          return reject(new Error(`LLM command exited with code ${code}. stderr: ${stderr}`));
        }
        return resolve({ stdout, stderr });
      });

      // write prompt to stdin
      if (prompt) {
        child.stdin.write(prompt);
      }
      child.stdin.end();
    } catch (err) {
      reject(err);
    }
  });
}

module.exports = { runLLMCommand };
