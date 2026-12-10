---
layout: 'layouts/page.njk'
title: 'Mitchell Jae'
description: 'Comedian. Streamer. Improviser. Liar. Based in the UK'
---

# Record Club Favourites

<p class="context">My <strong>{{ collections.musicCollection | where: "data.favourite", "Y" | size }}</strong> favourite records in my current collection. I may add or remove from this at any time, depending on how I feel in any given moment.</p>

  <ul class="grid album-list">
    {%- for album in collections.musicCollection -%}
    {%- assign fav = album.data.favourite | upcase -%}
    {%- if fav == "Y" -%}
      <li>
        <img src="/assets/covers/{{ album.data.cover }}" class="four">
        <div class="album-data">
          <p class="artist">{{ album.data.albumartist }}<i class="fa-solid fa-star"></i></p>
          <p class="title">{{ album.data.title }}</p>
          <p class="comment">{{ album.data.comment }}</p>
        </div>
      </li>
    {%- endif -%}
    {%- endfor -%}
  </ul>