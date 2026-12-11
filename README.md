# TOEFL Practice Lab

30 timed TOEFL iBT practice exercises across Reading, Listening, Speaking, and Writing. Pick **Standard** or **Hard**, choose a section, and open an exercise. **History** shows accuracy, and **Vocabulary** saves words and meanings in your browser.

![Practice Lab showing the section selector and Reading exercises](docs/dashboard.png)

## Run locally

Clone the repository and start a local server with Python 3.

```sh
git clone https://github.com/A-Salih16/toefl-practice-lab.git
cd toefl-practice-lab
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). On Windows, `start-practice-lab.bat` starts the same server. Speaking requires microphone permission. Practice results stay in your browser.

## Kokoro audio

The app plays generated Kokoro audio when available and falls back to browser speech. Use **Read prompt** if playback is unavailable. To generate Listening and Speaking prompts, install Node.js 22 or newer and FFmpeg, then download the English model and voice pack. [Kokoro ONNX release](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1)

```sh
python -m pip install kokoro-onnx==0.6.1
python generate-listening.py --model kokoro-v1.0.int8.onnx --voices voices-v1.0.bin
```

TOEFL is a trademark of ETS. This is an independent practice project.
