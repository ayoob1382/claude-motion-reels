# Gemini TTS + Mix (from farachi-tts)

موتور ساخت صدای فارسی با Gemini و ترکیب با موزیک/ویدیو.

## فایل‌ها

| فایل | کار |
|------|-----|
| `build_audio.py` | ساخت `voice.wav` + `timings.json` از اسکریپت JSON |
| `mix.py` | ترکیب voice + music + video با ducking |
| `gemini_tts_test.py` | تست سریع چند segment |
| `tts_prepare.py` | آماده‌سازی متن (اعداد، تلفظ) |
| `normalize.py` | نرمال‌سازی loudness |
| `tones.json` | لحن‌ها |
| `pronunciations.json` | دیکشنری تلفظ |

## استفاده

```bash
# ساخت صدا (نیاز به GEMINI_API_KEY)
python tts/build_audio.py path/to/script.json --out build

# تست ساختگی بدون API
python tts/build_audio.py path/to/script.json --out build --fake

# میکس
python tts/mix.py build/timings.json build/voice.wav music.mp3 silent.mp4 final.mp4
```

فرمت اسکریپت برای `build_audio.py`:
```json
{
  "title": "...",
  "voice": "Kore",
  "tone": "calm",
  "segments": [
    {"text": "جمله اول", "tone": "curious"},
    {"text": "جمله دوم"}
  ]
}
```
