#!/usr/bin/env python3
"""
Simple Instagram video/reel downloader using yt-dlp.
Usage:
    python download_instagram.py <instagram_url>
    python download_instagram.py <instagram_url> --cookies cookies.txt
"""

import sys
import os
import argparse
from pathlib import Path

try:
    import yt_dlp
except ImportError:
    print("Error: yt-dlp is not installed. Run: pip install -r requirements.txt")
    sys.exit(1)


def download_instagram(url: str, output_dir: str = "downloads", cookies_file: str | None = None):
    """Download Instagram video/reel."""
    Path(output_dir).mkdir(parents=True, exist_ok=True)

    ydl_opts = {
        "outtmpl": os.path.join(output_dir, "%(title).80s [%(id)s].%(ext)s"),
        "format": "bestvideo+bestaudio/best",
        "merge_output_format": "mp4",
        "quiet": False,
        "no_warnings": False,
        "retries": 3,
        "fragment_retries": 3,
        "writethumbnail": True,
        "writeinfojson": True,
    }

    if cookies_file and os.path.exists(cookies_file):
        ydl_opts["cookiefile"] = cookies_file
        print(f"Using cookies from: {cookies_file}")

    print(f"Downloading: {url}")
    print("-" * 50)

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(url, download=True)
            filename = ydl.prepare_filename(info)
            # Ensure .mp4 extension after merge
            if not filename.endswith(".mp4"):
                base = os.path.splitext(filename)[0]
                filename = base + ".mp4"

            print("-" * 50)
            print("Download completed!")
            print(f"Title      : {info.get('title', 'N/A')}")
            print(f"Uploader   : {info.get('uploader', 'N/A')}")
            print(f"Duration   : {info.get('duration', 'N/A')} seconds")
            print(f"Resolution : {info.get('resolution') or info.get('height', 'N/A')}")
            print(f"Saved to   : {filename}")
            return filename, info

    except Exception as e:
        print(f"\nError while downloading:\n{e}")
        print("\nTips:")
        print("- Make sure the link is a public Instagram Reel or Video post")
        print("- Instagram often requires login cookies for reliable downloads")
        print("- You can export cookies from your browser and pass --cookies cookies.txt")
        return None, None


def main():
    parser = argparse.ArgumentParser(description="Download Instagram Reels / Videos")
    parser.add_argument("url", help="Instagram Reel or Post URL")
    parser.add_argument("--cookies", help="Path to cookies.txt file (Netscape format)", default=None)
    parser.add_argument("-o", "--output", help="Output directory", default="downloads")
    args = parser.parse_args()

    download_instagram(args.url, output_dir=args.output, cookies_file=args.cookies)


if __name__ == "__main__":
    main()
