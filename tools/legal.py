"""Builds public/privacy.html and public/contact.html (RU + EN in one page, language like the rest of the site)."""
from pathlib import Path
import html
ROOT = Path(__file__).resolve().parent.parent
EMAIL = "intrend.tallinn@gmail.com"
UPDATED = {"ru": "22 декабря 2026", "en": "22 December 2026"}

PRIVACY = {
"ru": ("Политика конфиденциальности", "Что сайт хранит, кто это видит и как это удалить.", [
 ("Кто мы", f"«Кубик Мудростей» (wisdomdice.com) — небольшой авторский проект из Таллина, Эстония. Мы не продаём и не передаём ваши данные. По любым вопросам о данных пишите на <a href=\"mailto:{EMAIL}\">{EMAIL}</a>."),
 ("Без аккаунтов", "На сайте нет регистрации. Мы не спрашиваем имя, email или телефон, чтобы пользоваться колодой."),
 ("Что хранится на вашем устройстве", "Язык, тема, размер текста, избранное, недавно открытые карточки и другие настройки хранятся в памяти вашего браузера (localStorage). Они не уходят к нам на сервер, кроме случаев, описанных ниже. Удалить их можно, очистив данные сайта в настройках браузера."),
 ("Подсчёт посещений", "Чтобы понимать, полезна ли колода, мы считаем, сколько раз за день её открыли, сколько карточек посмотрели и какими кнопками пользовались. На сервере хранятся только общие суммы по дням с разбивкой по языку, источнику перехода, времени суток, новым или вернувшимся посетителям, браузеру или приложению, а для избранного, «Поделиться», вопросов и кнопок ИИ — ещё и по карточке. Имени, идентификатора и IP-адреса в них нет, cookie мы для этого не используем. Чтобы посчитать возвращения, ваш браузер сам помнит день первого визита, время последнего и отметки о возвращении. Отключить подсчёт на своём устройстве можно, открыв <a href=\"/?me=1\">эту ссылку</a>."),
 ("Синхронизация избранного", "Если вы включаете синхронизацию через личную ссылку, на нашем сервере (Cloudflare) хранится только список номеров избранных карточек под случайным ключом. Ни имени, ни контактов там нет. Кто знает ссылку, тот видит список — не публикуйте её."),
 ("«Спросить близкого»", "Когда вы отправляете вопрос близкому, на сервере хранятся вопрос, имя, которое вы сами укажете, и ваши ответы. Ответы видны только двоим участникам. Чтобы удалить переписку, напишите нам."),
 ("Реклама Google AdSense", "На сайте показывается реклама Google AdSense. Google и его партнёры используют файлы cookie, чтобы показывать рекламу, в том числе с учётом ваших прошлых посещений этого и других сайтов. Отключить персонализированную рекламу можно в <a href=\"https://adssettings.google.com\" rel=\"noopener\">настройках рекламы Google</a>. Подробнее — в статье <a href=\"https://policies.google.com/technologies/partner-sites\" rel=\"noopener\">как Google использует данные сайтов-партнёров</a>. Посетителям из ЕС, ЕЭЗ, Великобритании и Швейцарии Google показывает окно согласия на cookie."),
 ("Поддержка проекта", "Если вы поддерживаете проект деньгами, платёж обрабатывает Stripe. Данные карты вводятся в форму Stripe, и мы их не видим и не храним. Подробнее — в <a href=\"https://stripe.com/privacy\" rel=\"noopener\">политике Stripe</a>."),
 ("Технические сервисы", "Сайт работает на Cloudflare, который для защиты и работы сервиса обрабатывает технические данные запроса (например, IP-адрес). Шрифты загружаются с Google Fonts. Обложки книг мы получаем из Open Library через свой сервер."),
 ("Дети", "Колода подходит для подростков, все тексты без взрослых тем. Сайт не предназначен специально для детей младше 13 лет, и мы сознательно не собираем данные детей."),
 ("Ваши права", f"Вы можете попросить показать, исправить или удалить данные, связанные с вами (синхронизация, «Спросить близкого»). Напишите на <a href=\"mailto:{EMAIL}\">{EMAIL}</a> — ответим в течение нескольких дней."),
 ("Изменения", "Если политика изменится, мы обновим эту страницу и дату ниже."),
]),
"en": ("Privacy policy", "What the site stores, who can see it and how to delete it.", [
 ("Who we are", f"Wisdom Dice (wisdomdice.com) is a small independent project from Tallinn, Estonia. We don't sell or share your data. For any question about your data, write to <a href=\"mailto:{EMAIL}\">{EMAIL}</a>."),
 ("No accounts", "There's no sign-up. We don't ask for your name, email or phone to use the deck."),
 ("What's stored on your device", "Your language, theme, text size, favorites, recently opened cards and other settings are kept in your browser's storage (localStorage). They aren't sent to our server, except as described below. You can delete them by clearing this site's data in your browser settings."),
 ("Counting visits", "To see whether the deck is useful, we count how many times a day it is opened, how many cards are viewed and which buttons are used. The server keeps only daily totals, split by language, referring source, time of day, new or returning visitors, and browser or app; favorites, shares, questions and AI buttons are also totalled per card. They contain no name, identifier or IP address, and we don't use cookies for this. To count returns, your browser itself remembers the day of your first visit, the time of the last one and whether you came back. You can turn counting off on your device by opening <a href=\"/?me=1\">this link</a>."),
 ("Favorites sync", "If you turn on sync via a personal link, our server (Cloudflare) stores only the list of your favorite card numbers under a random key. No name or contact details. Anyone with the link can see the list — don't publish it."),
 ("Ask someone close", "When you send a question to someone, the server stores the question, the name you choose to give and your answers. The answers are visible only to the two people involved. To delete a thread, write to us."),
 ("Google AdSense ads", "This site shows Google AdSense ads. Google and its partners use cookies to serve ads, including ads based on your previous visits to this and other websites. You can opt out of personalised ads in <a href=\"https://adssettings.google.com\" rel=\"noopener\">Google Ads Settings</a>. Learn more about <a href=\"https://policies.google.com/technologies/partner-sites\" rel=\"noopener\">how Google uses data from partner sites</a>. Visitors from the EU, EEA, UK and Switzerland see Google's cookie consent message."),
 ("Supporting the project", "If you support the project with money, the payment is processed by Stripe. Card details are entered in Stripe's form; we never see or store them. See <a href=\"https://stripe.com/privacy\" rel=\"noopener\">Stripe's privacy policy</a>."),
 ("Technical services", "The site runs on Cloudflare, which processes technical request data (such as IP address) to protect and run the service. Fonts load from Google Fonts. Book covers come from Open Library through our own server."),
 ("Children", "The deck is suitable for teenagers; all texts are free of adult themes. The site isn't directed at children under 13, and we don't knowingly collect children's data."),
 ("Your rights", f"You can ask us to show, correct or delete data linked to you (sync, Ask someone close). Write to <a href=\"mailto:{EMAIL}\">{EMAIL}</a> — we reply within a few days."),
 ("Changes", "If this policy changes, we'll update this page and the date below."),
]),
}
CONTACT = {
"ru": ("Контакты", "Мы рады письмам — читаем каждое.", [
 ("Почта", f"<a class=\"big\" href=\"mailto:{EMAIL}\">{EMAIL}</a><br>Отвечаем обычно в течение нескольких дней."),
 ("О чём можно написать", "Предложить книгу или статью для колоды. Сообщить об ошибке или неточности в мудрости. Рассказать, какая карточка помогла. Попросить удалить данные. Предложить сотрудничество."),
 ("Кто делает колоду", "«Кубик Мудростей» — небольшой авторский проект из Таллина, Эстония. Мудрости отбираются вручную из книг и статей, пересказываются своими словами и проверяются перед добавлением."),
]),
"en": ("Contact", "We love hearing from you — we read every message.", [
 ("Email", f"<a class=\"big\" href=\"mailto:{EMAIL}\">{EMAIL}</a><br>We usually reply within a few days."),
 ("What to write about", "Suggest a book or article for the deck. Report a mistake or inaccuracy in a wisdom. Tell us which card helped you. Ask us to delete your data. Propose a collaboration."),
 ("Who makes the deck", "Wisdom Dice is a small independent project from Tallinn, Estonia. Wisdoms are hand-picked from books and articles, retold in our own words and checked before they're added."),
]),
}
NAV = {"ru": [("/", "Колода"), ("/welcome", "О колоде"), ("/contact", "Контакты"), ("/privacy", "Конфиденциальность")],
       "en": [("/", "Deck"), ("/welcome", "About"), ("/contact", "Contact"), ("/privacy", "Privacy")]}
UPD = {"ru": "Обновлено", "en": "Updated"}

def page(slug, data):
    blocks = ""
    for lang in ("ru", "en"):
        title, lead, secs = data[lang]
        body = "".join(f"<section><h2>{html.escape(h)}</h2><p>{t}</p></section>" for h, t in secs)
        nav = " · ".join(f'<a href="{u}{"?lang=en" if lang=="en" else ""}"{" aria-current=page" if u=="/"+slug else ""}>{html.escape(n)}</a>' for u, n in NAV[lang])
        upd = f'<p class="upd">{UPD[lang]}: {UPDATED[lang]}</p>' if slug == "privacy" else ""
        blocks += f'<div class="l" data-lang="{lang}"><h1>{html.escape(title)}</h1><p class="lead">{html.escape(lead)}</p>{body}{upd}<nav>{nav}</nav></div>'
    t_ru, t_en = data["ru"][0], data["en"][0]
    return f"""<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{t_ru} — Кубик Мудростей</title>
<meta name="description" content="{html.escape(data['ru'][1])}">
<link rel="canonical" href="https://wisdomdice.com/{slug}">
<link rel="icon" href="/favicon.png" type="image/png">
<script>let __k=null;try{{__k=JSON.parse(localStorage.getItem("wisdom-skin"))}}catch(e){{}}if(__k==="paper")__k="light";const __h=new Date().getHours();document.documentElement.dataset.skin=__k||(__h>=7&&__h<20?"light":"dark");</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@600;700&family=Literata:opsz,wght@7..72,400;7..72,600&display=swap" rel="stylesheet">
<style>
:root{{--bg:#efe7d8;--card:#faf5ea;--ink:#2e261b;--muted:#7b6c57;--line:#ddd0b9;--accent:#2346d8}}
:root[data-skin="dark"]{{--bg:#10151b;--card:#18202a;--ink:#e8edf2;--muted:#93a2b2;--line:#2a3542;--accent:#8aa2ff}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 Literata,Georgia,serif}}
.top{{max-width:760px;margin:0 auto;padding:18px 20px 0;display:flex;align-items:center;justify-content:space-between}}
.brand{{display:flex;align-items:center;gap:10px;font:700 15px Unbounded,system-ui,sans-serif;text-decoration:none;color:inherit}}
.lang button{{font:600 12px Unbounded,system-ui;background:transparent;border:1px solid var(--line);color:var(--muted);border-radius:99px;padding:6px 11px;cursor:pointer}}
.lang button[aria-pressed=true]{{background:var(--ink);color:var(--bg);border-color:var(--ink)}}
main{{max-width:760px;margin:0 auto;padding:10px 20px 60px}}
h1{{font:700 clamp(26px,6vw,38px)/1.15 Unbounded,system-ui,sans-serif;margin:28px 0 8px}}
.lead{{color:var(--muted);margin:0 0 22px}}
section{{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px 18px;margin:0 0 12px}}
h2{{font:600 16px Unbounded,system-ui,sans-serif;margin:0 0 6px}}section p{{margin:0}}
a{{color:var(--accent)}}a.big{{font-size:20px;font-weight:600}}
.upd{{color:var(--muted);font-size:14px}}nav{{margin-top:22px;font-size:15px;color:var(--muted)}}nav a{{color:inherit}}nav a[aria-current]{{color:var(--ink);font-weight:600;text-decoration:none}}
.l{{display:none}}html[data-lang="ru"] .l[data-lang="ru"],html[data-lang="en"] .l[data-lang="en"]{{display:block}}
</style></head><body>
<header class="top"><a class="brand" href="/"><img src="/cube.png" alt="" width="30" height="30">Кубик Мудростей</a><div class="lang"><button data-l="ru">RU</button> <button data-l="en">EN</button></div></header>
<main>{blocks}</main>
<script>
let lang=(new URLSearchParams(location.search).get("lang")||(()=>{{try{{return JSON.parse(localStorage.getItem("wisdom-lang"))}}catch(e){{return null}}}})()||"ru")==="en"?"en":"ru";
const T={{ru:{t_ru!r},en:{t_en!r}}};
function apply(){{document.documentElement.dataset.lang=lang;document.documentElement.lang=lang;document.title=T[lang]+(lang==="ru"?" — Кубик Мудростей":" — Wisdom Dice");document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));document.querySelector(".brand").lastChild.textContent=lang==="ru"?"Кубик Мудростей":"Wisdom Dice"}}
document.querySelector(".lang").addEventListener("click",e=>{{const b=e.target.closest("button");if(!b)return;lang=b.dataset.l;try{{localStorage.setItem("wisdom-lang",JSON.stringify(lang))}}catch(e){{}}apply()}});apply();
</script></body></html>
"""
for slug, d in (("privacy", PRIVACY), ("contact", CONTACT)):
    (ROOT / "public" / f"{slug}.html").write_text(page(slug, d), encoding="utf-8")
print("ok")
