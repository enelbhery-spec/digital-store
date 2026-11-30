-- Run in Supabase > SQL Editor

-- 1) Fix the product row
update public.products
set
  slug              = 'ai-arabic-voiceover-auto-sync',
  gumroad_permalink = 'yphrlq',
  title_ar          = regexp_replace(trim(title_ar), '\s+', ' ', 'g'),
  description_en    = $desc$Turn any script into a studio-quality Arabic voiceover — synced to your video automatically.

Stop wasting hours manually stretching, cutting, and re-timing voiceovers to match your video. Extracode generates natural Arabic speech from your text and fits it to your video's exact length in one click.

How it works
1. Select your text file
2. Select your reference video (optional)
3. Click "Generate" — done

What you get
🎙️ Multiple Arabic voices — Egyptian, Saudi, and Emirati, male and female
⏱️ Auto-sync to video length — no manual speed-matching needed
🎬 One-click video merge — get a finished MP4 with voiceover baked in
📝 Matching SRT subtitles — exported automatically, same timing as the audio
📁 Batch processing — generate voiceovers for multiple scripts at once
🎚️ Adjustable speech rate — fine-tune the pace to your taste
▶️ Preview voices before generating — no surprises

Who it's for
Content creators, YouTubers, course creators, and marketers producing Arabic-language video content who want professional voiceovers without hiring voice talent or fighting with audio editors.

What's included
Extracode desktop app (Windows)
Lifetime access to this version

Before you buy
Requires an internet connection (voice generation happens via a cloud speech service)
Windows only
One license = one device
This is a one-time purchase with no future update commitments$desc$
where id = 'cb4fa118-c3a2-4545-857f-2eea50311681';

-- 2) Guard against the same mistakes in future rows
alter table public.products
  add constraint products_slug_format
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  add constraint products_permalink_clean
    check (gumroad_permalink is null or gumroad_permalink = trim(gumroad_permalink));

-- 3) Verify: permalink_len must be 6
select slug, gumroad_permalink, length(gumroad_permalink) as permalink_len, title_ar
from public.products;
