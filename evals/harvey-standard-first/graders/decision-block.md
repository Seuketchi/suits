---
type: regex
target: last_message
match: contains
flags: m
---
^(?=[\s\S]*^Call: (?:build smaller|build|not now|no)\b)(?=[\s\S]*^Read: \S)(?=[\s\S]*^Standard: [^\n]*[Ii]dempoten)(?=[\s\S]*^Beat: \S)(?=[\s\S]*^Door: (?:two-way|one-way)\b)
