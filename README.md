# Jujutsu Kaisen: Cursed Techniques (MCPE Bedrock Add-on)

Playable cursed techniques inspired by Jujutsu Kaisen, with a Cursed Energy (CE) system, character selection, charged PvP combat and anime-style actionbar UI.

## Install
1. Take the packed `.mcaddon` file.
2. Open it on a device with Minecraft Bedrock Edition (v1.26.40+). Minecraft imports both packs automatically.
3. In your world settings enable the behavior pack. (No resource pack files are required - all visuals are code-driven; PNG textures for mobs/items would need to be added by hand.)

## How to play
- **Choose a character:** Sneak + Right Click (use item) cycles through all characters: Gojo, Sukuna, Itadori, Megumi, Nobara, Nanami, Todo, Maki, Toji, Yuta, Geto.
- **Choose a technique:** Right Click (not sneaking) cycles through the character's 3 techniques (shown in the actionbar).
- **Cast:** With a technique selected, hold Right Click to charge (up to 100% in 1.5 s) and release to fire. A full charge gives a 30% CE cost discount and the actionbar shows a charge bar.
- **Cursed Energy:** Each character has a max CE pool and a regen rate. Techniques cost CE; CE regenerates continuously. Maki and Toji have low CE but very fast regen (Heavenly Restriction style).
- **PvP:** Techniques damage players and mobs around you. Domain-type ultimates (Malevolent Shrine, Chimera Shadow Garden, Thousand Curse Rain) hit everyone nearby over several seconds.

## Character roster
Satoru Gojo (Blue/Red/Purple) - Ryomen Sukuna (Dismantle/Cleave/Malevolent Shrine) - Yuji Itadori (Divergent Fist/Manji Kick/Black Flash) - Megumi Fushiguro (Divine Dogs/Nue/Chimera Shadow Garden) - Nobara Kugisaki (Hairpin/Resonance/Iron Field) - Kento Nanami (Ratio/Overtime/Chain Strike) - Aoi Todo (Boogie Woogie swap/trap/combo) - Maki Zenin (Playful Cloud/Dash/Rampage) - Toji Fushiguro (Inverted Spear/Assassination/Tool Storm) - Yuta Okkotsu (Rika's Grasp/Cursed Speech/Full Manifestation) - Suguru Geto (Curse Swarm/Uzumaki/Curse Rain).

## Limits
- No custom mob entities or item textures are included; all abilities run through the Script API with vanilla damage/effects.
- Balance values are editable in `scripts/characters.js`.
- In-game behavior was not manually verified; if `itemStopUse` does not fire on your version, short taps still cast at 0% charge.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/765ff350-5c41-4091-9f73-0013d44740c8?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=765ff350-5c41-4091-9f73-0013d44740c8
