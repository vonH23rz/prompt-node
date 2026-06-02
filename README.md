# Prompt Node

**Read. Record. Pretend it was all natural.**

Prompt Node is a lightweight browser-based teleprompter for creators, makers, homelabbers, and people who are definitely not reading from a script.

It was created because recording scripted video chapters should not require expensive software, a monthly subscription, or a platform-specific app just to scroll text across a screen.

Prompt Node runs entirely in the browser. No account. No cloud upload. No subscription. No unnecessary drama.

## Why this exists

Prompt Node started as a small creator tool for recording YouTube chapters. The goal was simple: stay close to a prepared script while still sounding natural.

That becomes surprisingly difficult when you are trying to remember text, speak in a non-native language, and talk to a camera instead of a living person. A teleprompter helps, but many available tools are paid, mobile-only, subscription-based, or more complicated than the actual problem.

So Prompt Node was built as a tiny local-first browser app.

## Features

- Paste script into the editor
- Load script into the prompter
- Bottom-to-top text scrolling
- Start / pause
- Reset
- Adjustable scroll speed
- Adjustable font size
- Adjustable line spacing
- Adjustable text width
- Fullscreen mode
- Mirror mode
- Draggable prompter window
- Resizable prompter window
- Import `.txt` or `.md` files
- Optional countdown before scrolling starts
- Local browser saving
- Keyboard shortcuts
- vonH23rz branded header

## Quick start

Clone or download the repository, then open `index.html` in a browser.

```bash
git clone https://github.com/vonH23rz/prompt-node.git
cd prompt-node
```

Then either open `index.html` directly, or serve it locally:

```bash
python3 -m http.server 7580
```

Open:

```text
http://localhost:7580
```

From another device on the same network, use the IP address of the machine serving the page, for example:

```text
http://192.168.30.11:7580
```

## Keyboard shortcuts

```text
Space       Start / pause
Arrow Up    Faster
Arrow Down  Slower
R           Reset
F           Fullscreen
M           Mirror mode
E           Show / hide editor
Esc         Pause
```

## Suggested workflow

1. Write your full script.
2. Split it into smaller recording chapters.
3. Paste one chapter into Prompt Node.
4. Adjust speed, font size, line spacing, and text width.
5. Read once without recording.
6. Record the chapter.
7. Pause, correct, repeat if needed.
8. Move to the next chapter.

The goal is not to sound like a robot reading a legal document. The goal is to stay close to your script while keeping the recording human.

## Self-hosting

Prompt Node is a static web app. It does not need a database, backend, login system, or build process.

You can host it with any static web server, for example:

- Python `http.server`
- nginx
- Apache
- Caddy
- Docker
- GitHub Pages

### Docker example

Build and run locally:

```bash
docker build -f docker/Dockerfile -t prompt-node .
docker run --rm -p 7580:80 prompt-node
```

Open:

```text
http://localhost:7580
```

## Project documentation

The project page is documented on the vonH23rz wiki:

```text
https://wiki.homelabvonh23rz.me/en/Project_Prompt_Node
```

## Roadmap ideas

- Chapter markers
- Jump to next section
- Save multiple scripts
- Export and import settings
- Better mobile layout
- Theme options
- GitHub Pages demo
- Progressive Web App support
- More self-hosting examples

## License

MIT License.

Prompt Node is free to use, modify, and share.
