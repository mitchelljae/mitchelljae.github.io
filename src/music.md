---
layout: 'layouts/page.njk'
title: 'Mitchell Jae'
description: 'Comedian. Streamer. Improviser. Liar. Based in the UK'
---

# Record Club

<p class="context">In late 2026, I decided to start a personal project of owning as many of my favourite albums, EPs, and singles as I could, whilst slowly limiting my use of corporate streaming platforms. This is the current list of all <strong>{{ collections.musicCollection | size }}</strong> releases in my collection, made up of {{ collections.musicCollection | where_exp: "item", "item.data.formats contains 'CD'" | size }} CDs, {{ collections.musicCollection | where_exp: "item", "item.data.formats contains 'vinyl'" | size }} vinyls, and {{ collections.musicCollection | where_exp: "item", "item.data.formats contains 'digital'" | size }} digital downloads.</p>

  <ul class="grid album-list">
    {%- for album in collections.musicCollection -%}
      <li>
        <img src="/assets/covers/{{ album.data.cover }}" class="four">
        <div class="album-data">
          <p class="artist">{{ album.data.albumartist }} {% if album.data.favourite == 'Y' %}<i class="fa-solid fa-star"></i>{% endif %}</p>
          <p class="title">{{ album.data.title }}</p>
          <p class="comment">{{ album.data.comment }}</p>
        </div>
      </li>
    {%- endfor -%}
  </ul>