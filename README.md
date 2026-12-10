# TOEFL Practice Lab

A browser-based practice app for the four TOEFL iBT sections. This demo includes 30 original exercises across two difficulty sets, with eight passages for **Complete the Words**.

![Practice Lab dashboard with the Reading modules expanded](docs/dashboard.png)

## Run locally

Clone the repository and start a local server with Python 3.

```sh
git clone https://github.com/A-Salih16/toefl-practice-lab.git
cd toefl-practice-lab
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). The demo uses the browser's English text-to-speech voices. If playback is unavailable, use **Read prompt**. Speaking practice requires microphone permission. Recordings can be played back and downloaded during the session.

On Windows, run `start-practice-lab.bat` in the project folder to start the same server.

## Practice

| Section | Exercises |
| --- | --- |
| Reading | Complete the Words, Read in Daily Life, Read an Academic Passage |
| Listening | Choose a Response, Conversation, Announcement, Academic Talk |
| Writing | Build a Sentence, Write an Email, Academic Discussion |
| Speaking | Listen and Repeat, Take an Interview |

Choose **Standard** or **Hard** from the set menu, open a section, and expand a task to pick an exercise. Each exercise has a timer. **History** shows the correct answer count and accuracy for exercises scored with an answer key. Longer Writing responses and Speaking recordings are available for self-review. Results stay in the browser that recorded them.

<details>
<summary>Exercise, results history, and mobile screenshots</summary>

![Complete the Words exercise with the timer visible](docs/reading.png)

![History showing 7 out of 10 correct and 70 percent accuracy](docs/history.png)

![Practice Lab on a mobile screen](docs/mobile.png)

</details>

## Regenerate Listening audio

To generate standalone MP3s for the Listening scripts, install `kokoro-onnx` and make Node.js 22 or later and FFmpeg available on your PATH.

```sh
python -m pip install kokoro-onnx==0.6.1
python generate-listening.py --model kokoro-v1.0.int8.onnx --voices voices-v1.0.bin
```

The generator uses two English voices for conversation turns. Download the model and voice pack from the [Kokoro ONNX release](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1).

TOEFL is a trademark of ETS. This is an independent practice project.
