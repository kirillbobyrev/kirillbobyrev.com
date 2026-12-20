+++
title = "{{ replace .Name "-" " " | title }}"
# One plain sentence: meta description, RSS, the Writing index, link previews.
description = ""
# Optional lede under the title.
deck = ""
publishDate = {{ .Date | time.Format "2006-01-02" }}
draft = true
+++
