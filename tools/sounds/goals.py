"""Makes the siren of a goal, which also ends a period, and the hit of the last five seconds (Marco, 2026-12-25). Both are cut from
Meltdown Protocol, which he made with Suno; the song and the pieces stay out of the repository.

    python tools/sounds/goals.py <folder of the pieces cut from the song>

Needs numpy, scipy, soundfile and ffmpeg.
"""
import os, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000
for name,piece,low in (('siren','buzzer-2-meltdown',45),('second','frappe-2-meltdown',40)):
    y=sosfilt(butter(2,low,'high',fs=SR,output='sos'),sf.read(f'{sys.argv[1]}/{piece}.wav')[0].mean(1)); y*=.5/np.sqrt(np.convolve(y*y,np.ones(2400)/2400,'same').max()); y=np.tanh(y/.93)*.93
    sf.write('_.wav',y.astype('float32'),SR); subprocess.run(['ffmpeg','-v','error','-y','-i','_.wav','-ac','1','-b:a','64k','-metadata','comment=Made from the songs of Marco, with Suno',f'public/sounds/{name}.mp3'],check=True); os.remove('_.wav'); print(name)
