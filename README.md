# Venu Glass
Animated, read-only Home Assistant dashboard cards and a standalone simulator. No remote scripts, analytics, account, API keys or external fonts. MIT licensed.

## Try it offline
Download Venu-Glass-1.0.html and open it in a browser. The simulator never contacts Home Assistant. Try a light, drag horizontally to dim it, tap the coffee machine to brew, change a scene or select a room. Choose Floating glass, Glow rows or Matte in the footer. Icons lets you filter 308 device entries, select a state and download the current SVG. Reduced motion is respected at render time.

## Install the Home Assistant cards
Copy dist/venu-glass.js to /config/www/venu-glass.js. With advanced mode enabled, add /local/venu-glass.js as a JavaScript module under Settings → Dashboards → Resources. Refresh your browser. Use a separate test dashboard first. For a GitHub repository named venu-glass, the dist folder is prepared for a HACS custom dashboard repository. No default-store listing is implied.

### Automatic overview
Add a Manual card with this YAML. Omit entities for basic local discovery of lights, fans, climate devices, media, covers, locks and selected sensor names. Room grouping uses HA areas where available. For predictable results supply an explicit list with your own IDs.

```yaml
type: custom:venu-home
entities:
  - entity: sensor.solar_power
    icon: solar-panel
    wave: true
    history: true
  - entity: sensor.grid_voltage
    icon: grid-voltage
    history: true
  - light.kitchen
```

### Single tile
Search for Venu Glass in the card chooser or use this YAML.

```yaml
type: custom:venu-glass
entity: sensor.solar_power
icon: solar-panel
name: Solar production
style: lift
wave: true
history: true
threshold: 0
active: Producing
idle: Idle
```

Use the slug under each gallery item as the icon. Available styles are lift, inset and flat. Set still to true for a static view. For numeric sensors set active and idle explicitly and adjust threshold in the sensor's native units. Values strictly above threshold use active. For custom text use a states mapping such as {"running": "Producing", "sleep": "Idle"}. History uses a GET for the last 24 hours from the current Home Assistant, sampled for display and refreshed every five minutes. Decorative waves carry no measurement. History requires recorder data and permission. These graphs are approximate and are not suitable for alarm decisions.

dashboard.yaml is a whole dashboard example with placeholder IDs. Replace them with your sensor entities before use. No service calls are implemented. Remove the cards and module resource to uninstall.

## Development
Node 22 or newer. Run node test.js to regenerate the offline preview from template.txt and dist/venu-glass.js. Run node card-test.js for read-only checks. Open test-dashboard.html alongside dist for an isolated test against mocked HA inputs. Changes to JavaScript must be followed by a preview rebuild.

## Scope of the 1.0 release candidate
The simulator has ten views. The live read-only overview has seven views. The simulator's controls, scenes and media are illustrative only. No sound or playback is included. The 811 named states use 64 illustration families, some with shared shapes, motions and status lights. They are not 811 bespoke animations. The public Animara gallery inspired the device checklist and glass aesthetic. This independent project includes original SVG drawings and no vendor package or website screenshots. Live installation and HACS validation are pending.

Contributions welcome. Include original artwork, reproducible tests and reduced-motion behavior. Never submit tokens, private household snapshots or personal device IDs.

