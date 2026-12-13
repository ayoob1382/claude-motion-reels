#!/usr/bin/env python3
"""voice file -> beat durations, cut in the middle of pauses. Usage: timing.py voice.mp3"""
import re, subprocess, sys
f = sys.argv[1]
log = subprocess.run(["ffmpeg","-i",f,"-af","silencedetect=noise=-35dB:d=0.35","-f","null","-"],capture_output=True,text=True).stderr
total = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
s = [float(x) for x in re.findall(r"silence_start: ([\d.]+)",log)]
e = [float(x) for x in re.findall(r"silence_end: ([\d.]+)",log)]
cuts = [0]
for a,b in zip(s,e):
    m = (a+b)/2
    if m-cuts[-1] >= 2 and total-m >= 2: cuts.append(m)
cuts.append(total)
print([round(y-x,3) for x,y in zip(cuts,cuts[1:])])
