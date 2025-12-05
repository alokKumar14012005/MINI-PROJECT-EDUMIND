from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests
import re

# ------------ OLLAMA CONFIG ------------
# Change model name to EXACT one from `ollama list`
OLLAMA_MODEL = "qwen2.5:7b"   # <-- put your model name here
OLLAMA_URL = "http://localhost:11434/api/generate"


# ------------ FASTAPI APP ------------

app = FastAPI(title="EduMind – Local Qwen via Ollama")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # you can restrict to http://localhost:5173 later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def root():
    return {
        "message": "EduMind backend running with local Qwen (Ollama) ✅",
        "model": OLLAMA_MODEL,
    }


def call_ollama(prompt: str) -> dict:
    """Helper to call Ollama /api/generate once."""
    payload = {
        "model": OLLAMA_MODEL,
        "prompt": prompt,
        "stream": False,  # get a single JSON response
    }
    resp = requests.post(OLLAMA_URL, json=payload, timeout=120)
    resp.raise_for_status()
    return resp.json()


def remove_thinking(text: str) -> str:
    """Strip <think>...</think> blocks or any leading 'think' blob."""
    if not text:
        return text

    # Remove <think>...</think> sections if present
    while "<think>" in text and "</think>" in text:
        start = text.find("<think>")
        end = text.find("</think>", start)
        if end == -1:
            break
        text = text[:start] + text[end + len("</think>"):]

    # Sometimes it starts with 'think ' without tags – cut the first paragraph
    if text.lstrip().lower().startswith("think"):
        parts = text.split("\n\n", 1)
        if len(parts) == 2:
            text = parts[1]

    return text.strip()


def clean_response(text: str) -> str:
    """Clean up model output for frontend:
    - Unescape literal backslash-newlines and tabs so formatting is restored.
    - Convert literal LaTeX inline delimiters `\(` and `\)` to `$` so Markdown math renders.
    - Convert inline code spans that look like multi-line/code snippets into fenced code blocks.
    - Add simple paragraph breaks after sentence boundaries when responses are a single line.
    """
    if not text:
        return text

    # Unescape common escaped sequences (literal backslash-n -> real newline)
    # Do this first so code-detection can see real newlines.
    text = text.replace('\\n', '\n').replace('\\r', '\r').replace('\\t', '\t')

    # Convert LaTeX inline delimiters (\( ... \)) to Markdown inline math ($...$)
    text = text.replace('\\(', '$').replace('\\)', '$')

    # Fix inline code that actually contains code-like content -> convert to fenced blocks.
    # This looks for single-backtick spans and promotes them if they contain newlines
    # or code-like tokens.
    def replace_inline_code(m):
        content = m.group(1)
        # If content already contains a newline or typical code tokens, make a fenced block.
        if '\n' in content or any(tok in content for tok in ('def ', 'class ', 'import ', 'console.log', 'function ', '=>', '{', '}', ';', 'return ', 'print(')):
            # try to guess language
            lang = ''
            low = content.lower()
            if 'def ' in low or 'import ' in low or 'print(' in low:
                lang = 'python'
            elif 'console.log' in low or 'function ' in low or '=>' in low or '{' in content:
                lang = 'javascript'
            return f"```{lang}\n{content}\n```"
        # keep inline otherwise
        return f'`{content}`'

    text = re.sub(r'`([^`]+)`', replace_inline_code, text)

    # If the model returned a single long line without paragraph breaks, try to
    # insert paragraph breaks after sentence boundaries to improve readability.
    # Only do this when there are no existing newlines.
    if '\n' not in text:
        # Insert double-newline after punctuation followed by a space and uppercase letter.
        text = re.sub(r'(?<=[\.\!\?])\s+(?=[A-Z0-9\"\'])', '\n\n', text)

    # Trim extra spaces on each line and collapse trailing whitespace
    lines = [ln.rstrip() for ln in text.splitlines()]
    return '\n'.join(lines).strip()


@app.post("/chat")
async def chat(req: ChatRequest):
    """
    Chat endpoint that forwards the message to local Ollama
    and returns the assistant's reply.
    """
    system_prompt = (
        "You are EduMind, a helpful AI tutor for a B.Tech CSE student. "
        "Explain concepts clearly with short step-by-step answers. "
        "Do NOT show your internal reasoning or chain-of-thought. "
        "Only output the final explanation and code."
    )

    prompt = f"{system_prompt}\n\nUser: {req.message}\nAssistant:"

    try:
        data = call_ollama(prompt)

        # Sometimes the first response is just 'load' with empty text.
        if not data.get("response") and data.get("done_reason") == "load":
            data = call_ollama(prompt)

    except requests.RequestException as e:
        raise HTTPException(status_code=500, detail=f"Ollama HTTP error: {e}")
    except ValueError:
        raise HTTPException(status_code=500, detail="Invalid JSON from Ollama")

    answer = remove_thinking(data.get("response", "").strip())

    # Final cleaning pass to fix Markdown LaTeX markers, formatting, and paragraphs
    answer = clean_response(answer)

    if not answer:
        raise HTTPException(
            status_code=500,
            detail=f"Ollama returned empty response: {data}",
        )

    return {"answer": answer}
