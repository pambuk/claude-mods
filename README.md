# Claude mods

Mods for Claude Code's desktop app.

## neon-city

Cyberpunk-inspired look: blue-black surfaces, cyan accent, teal message bubbles with a cut corner and a thin glow, mono headings and tool rows, and an animated neon-streak backdrop behind frosted glass. Dark mode only; the desktop and mobile apps draw it, the terminal does not.

Install, from the prompt of a terminal session:

```
/plugin install neon-city --marketplace pambuk/claude-mods
```

Answer `y` to add the marketplace, then pick a scope. The mod sets the theme at session start; nothing else to configure.

## License

MIT, see [LICENSE](LICENSE), for everything except `neon-city/hooks/make-colors.js`, which is a generated helper from Anthropic's Claude Code plugin-authoring skill, copied unchanged as that skill instructs.
