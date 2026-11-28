# John Calvin, commentaries (public domain, Calvin Translation Society English edition)

Each file is one chapter: a JSON object whose keys are the verse (or verse range) Calvin comments on, and whose values are his text.
Old Testament files (the Minor Prophets and the other OT books Calvin commented on) come from the CrossWire SWORD module
`calvincommentaries` (version 1.1, "Public Domain", text from ccel.org), as given in the SOTW historical-commentary-resources
structured snapshots. The English translator's footnotes (`<note>` in the OSIS) were removed, so every key holds Calvin's own words only.

The build checks that every English phrase a voice entry relies on (`basis`) appears word for word at its key (`at`).
