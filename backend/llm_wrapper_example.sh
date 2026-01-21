#!/usr/bin/env bash
set -euo pipefail

# Example wrapper to run a local LLaMA-compatible binary (e.g. llama.cpp main) with a prompt read from stdin.
# Edit LLAMA_BIN and MODEL variables below to point to your local build and model file.
# This script is intentionally small: it reads stdin into a temp file, then calls the model binary.

LLAMA_BIN="./llama/main"   # path to the llama.cpp binary (update as needed)
MODEL="./models/ggml-model.bin" # path to the converted ggml model file (update as needed)

if [ ! -x "$LLAMA_BIN" ]; then
  echo "ERROR: LLaMA binary not found or not executable: $LLAMA_BIN" >&2
  echo "Build llama.cpp (see README) and set LLAMA_BIN to the built binary." >&2
  exit 2
fi

if [ ! -f "$MODEL" ]; then
  echo "ERROR: Model file not found: $MODEL" >&2
  echo "Download and convert your LLaMA weights to ggml format and place them at $MODEL" >&2
  exit 3
fi

# Read stdin into a temporary file
TMPFILE=$(mktemp)
cat - > "$TMPFILE"
PROMPT=$(cat "$TMPFILE")
rm -f "$TMPFILE"

echo "Running local LLaMA binary..." >&2

# Try modern flag --prompt first, fallback to -p if it fails
set +e
"$LLAMA_BIN" -m "$MODEL" --prompt "$PROMPT" --n_predict 512 --temp 0.2 --top_k 40 --top_p 0.95
RC=$?
if [ $RC -ne 0 ]; then
  echo "--prompt invocation failed with code $RC, trying -p flag..." >&2
  "$LLAMA_BIN" -m "$MODEL" -p "$PROMPT" --n_predict 512 --temp 0.2 --top_k 40 --top_p 0.95
  RC2=$?
  if [ $RC2 -ne 0 ]; then
    echo "Both invocation attempts failed (codes $RC and $RC2). Check your binary and flags." >&2
    exit $RC2
  fi
fi

exit 0
