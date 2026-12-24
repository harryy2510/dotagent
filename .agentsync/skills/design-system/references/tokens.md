# Tokens on more than one platform

Read this only when a second platform (native, email, a separate brand) needs the same values.

## The file

Use the Design Tokens Community Group format, version 2025.10, the first stable release. It is a
community standard, not a W3C Recommendation. Values carry `$value` and `$type`; aliases use braces.

```json
{
	"color": {
		"$type": "color",
		"green": {
			"700": { "$value": { "colorSpace": "oklch", "components": [0.42, 0.09, 165] } }
		},
		"primary": { "$value": "{color.green.700}", "$description": "The one main action on a view" }
	},
	"space": {
		"4": { "$type": "dimension", "$value": { "value": 16, "unit": "px" } }
	}
}
```

## The compiler

Style Dictionary turns the file into CSS, Swift, Kotlin and more. Check how much of the 2025.10 format
the installed version supports before using newer features. Rules:

- The token file is the source. Generated output is never edited and says so in its header.
- Generate `:root` variables for each theme, then map them once in Tailwind's `@theme inline`.
- CI regenerates and fails when the committed output differs.

## Checks worth having

- Every alias resolves.
- Every theme defines the same names.
- Every foreground and background pair passes contrast.
- No name disappears between releases without a major version.
