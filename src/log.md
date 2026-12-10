---
layout: 'layouts/page.njk'
title: 'Music Log'
description: 'Comedian. Streamer. Improviser. Liar. Based in the UK'
---


# A chronological log of the records added to my collection.

<br>

<main id="content" class="content">
{%- assign currentMonth = "" -%}
{%- for album in collections.musicLog -%}
  {%- assign albumMonth = album.data.date | monthYear -%}

  {%- if albumMonth != currentMonth -%}
    {%- assign currentMonth = albumMonth -%}
    <h2>{{ currentMonth }}</h2>
  {%- endif -%}

  <p class="album-log">
    <span class="artist">{{ album.data.albumartist }}: </span>
    <span class="title">{{ album.data.title }}</span>
  </p>
{%- endfor -%}
</main>

<br>

