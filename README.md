# claude-motion-reels

پروژه برای دانلود و تحلیل ویدیوهای اینستاگرام (Reels / Posts).

## موتور دانلود

از `yt-dlp` استفاده می‌کنه.

### نصب

```bash
pip install -r requirements.txt
```

### استفاده

```bash
# دانلود ساده
python download_instagram.py "https://www.instagram.com/reel/XXXXX/"

# با کوکی (پیشنهادی برای پایداری بیشتر)
python download_instagram.py "https://www.instagram.com/reel/XXXXX/" --cookies cookies.txt
```

ویدیوها داخل پوشه `downloads/` ذخیره می‌شن.

### نکات

- لینک‌های عمومی گاهی بدون کوکی کار می‌کنن.
- برای نتیجه بهتر، از مرورگر لاگین‌شده کوکی بگیر و فایل `cookies.txt` بساز.
- بعد از دانلود می‌تونیم ویدیو رو تحلیل کنیم (محتوا، متن روی تصویر، حس و حال، ایده ساخت ریل مشابه و ...).
