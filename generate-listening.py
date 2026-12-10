"""Regenerate the original Listening MP3s with Kokoro 82M."""

import argparse
import json
import os
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
import wave

import numpy as np
import onnxruntime as ort
from kokoro_onnx import Kokoro


ROOT = Path(__file__).resolve().parent
SAMPLE_RATE = 24_000
VOICES = ('af_heart', 'am_michael')


def listening_scripts():
    source = """
        import {tasks} from './practice-bank.js';
        console.log(JSON.stringify(tasks.filter(task => task.section === 'Listening' && task.script)
          .map(task => ({id: task.id, script: task.script}))));
    """
    result = subprocess.run(['node', '--input-type=module', '-e', source], cwd=ROOT, check=True,
                            capture_output=True, encoding='utf-8')
    return json.loads(result.stdout)


def synthesize(kokoro, script, speed):
    lines = script if isinstance(script, list) else [script]
    pause = np.zeros(SAMPLE_RATE // 4, dtype=np.float32)
    pieces = []
    for i, line in enumerate(lines):
        if i:
            pieces.append(pause)
        samples, rate = kokoro.create(line, voice=VOICES[i % len(VOICES)], speed=speed, lang='en-us')
        if rate != SAMPLE_RATE or not samples.size:
            raise RuntimeError(f'Unexpected sample rate or empty audio for turn {i + 1}.')
        pieces.append(samples)
    return np.concatenate(pieces)


def encode(samples, wav_path, mp3_path):
    if not samples.size or not np.isfinite(samples).all() or np.max(np.abs(samples)) < .005:
        raise RuntimeError('Kokoro returned silent or invalid audio.')
    pcm = (np.clip(samples, -1, 1) * 32767).astype('<i2')
    with wave.open(str(wav_path), 'wb') as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(SAMPLE_RATE)
        wav.writeframes(pcm.tobytes())
    subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-loglevel', 'error', '-y',
                    '-i', str(wav_path), '-codec:a', 'libmp3lame', '-b:a', '32k', str(mp3_path)], check=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--only', action='append', metavar='EXERCISE_ID', help='Generate only this ID. Repeat to select several.')
    parser.add_argument('--model', type=Path, required=True, help='Path to the Kokoro ONNX model.')
    parser.add_argument('--voices', type=Path, required=True, help='Path to the Kokoro voice pack.')
    args = parser.parse_args()
    scripts = listening_scripts()
    if args.only:
        unknown = set(args.only) - {task['id'] for task in scripts}
        if unknown:
            parser.error(f'Unknown Listening exercise: {", ".join(sorted(unknown))}')
        scripts = [task for task in scripts if task['id'] in args.only]

    output = ROOT / 'practice-audio'
    output.mkdir(exist_ok=True)
    ort.disable_telemetry_events()
    options = ort.SessionOptions()
    options.intra_op_num_threads = min(os.cpu_count() or 1, 4)
    session = ort.InferenceSession(str(args.model), sess_options=options, providers=['CPUExecutionProvider'])
    kokoro = Kokoro.from_session(session, str(args.voices))
    with TemporaryDirectory(prefix='kokoro-', dir=output) as folder:
        stage = Path(folder)
        for task in scripts:
            exercise = task['id']
            if not re.fullmatch(r'[a-z0-9-]+', exercise):
                raise ValueError(f'Invalid exercise ID: {exercise!r}')
            samples = synthesize(kokoro, task['script'], 1.05 if exercise.startswith('hard-') else 1.0)
            encode(samples, stage / 'track.wav', stage / f'{exercise}.mp3')
            print(f'{exercise}: {len(samples) / SAMPLE_RATE:.1f}s', flush=True)
        for track in stage.glob('*.mp3'):
            track.replace(output / track.name)


if __name__ == '__main__':
    main()
