# Changelog

All notable changes to **SlothMod** are listed here ([Keep a Changelog](https://keepachangelog.com/en/1.1.0/), [Semantic Versioning](https://semver.org/)).

## 1.7.1 - 2026-12-25

Use the AI program you already have, without a key, and choose your AI in one simple place.

- **Use the AI program you already have:** Claude Code, Codex, Gemini (Antigravity), Grok and OpenCode are found on your PC and connected with one click, no key needed. SlothMod starts the program and never sees your sign-in. OpenCode is new and little tested.
- **Simpler AI settings:** Pick the AI, the model and how long it thinks from three lists. The models load by themselves.
- **Fitting pictures:** Every adventure and idea card shows its own photo from the real game, or none. The last old models are gone from the ideas.

## 1.7.0 - 2026-12-24

Describe any idea, however big, and the AI designs, builds, tests and repairs it with the studio's new tools. New mods are made for Minecraft 26.4.1, in one file for Fabric and NeoForge.

- **One flow for every idea:** Type a wish into one open box. You get a concept you can edit, then the studio builds it, starts the real game, lets a robot player try what the mod promises, takes photos and repairs what looks or works wrong. Big wishes become a plan in chapters.
- **The AI makes its own things:** Models, textures, animations, sounds, voices, effects, menus and worlds are designed for each mod instead of picked from a list. The AI is told about every tool the studio has and can look up how to use it.
- **New building blocks:** Vehicles and machines, living towns and people, whole new worlds, storms and disasters, cameras, creatures that change in stages, changed vanilla items and creatures, falling ground and collapsing buildings.
- **Creatures that think together:** Squads with orders, cover, flanking, scouting and courage. Creatures and machines that learn while you play.
- **Gemini without a key:** Use the Google sign-in of the Antigravity command line program. Any other AI works as before, also free ones on your own PC.
- **Good to know:** A larger mod can take 45 minutes or more with a fast, cheap AI. The robot player cannot check everything; the report says what does not work yet and what only you can check.
- **Older versions:** Existing mods for 1.12.2 to 26.4 can still be opened, changed and moved to another version. The new tools are for 26.4.1.

## 1.6.0 - 2026-12-13

Rideable 3D vehicles with cockpit HUDs, 1-click `.slothsync` friend invites & Co-op Host Bar, `$0` 3D shader material depth, Director Mode custom builds with reversible Sky Undo & proximity tripwires, and smarter AI gameplay rule import.

- **Rideable 3D Vehicles, Cockpit HUDs & Guided Creator:** Sit inside hollow human-scale helicopters, supercars, planes, jets, tanks, trucks, buses, and trains with translucent glass canopies, live altitude/speed/compass cockpit HUDs, flying 6-rocket salvos, synthesized turbine/V8/explosion audio, and a simpler step-by-step creator flow.
- **1-Click `.slothsync` Friend Invites & Co-op Host Bar:** Friends starting with zero profiles can drop a `.slothsync` invite to create a matching profile, reuse cached mods, verify every JAR through Security Shield, and click **Launch & Join** in one step — while hosts get a live **Co-op Host** bar with **Play & Join** and scope badges inside **Local Dedicated Server**.
- **`$0` 3D Shader Material Depth (Auto-LabPBR):** Generate normal and specular depth maps (`sloth_labpbr.zip`) offline for every block and item texture in your modpack so Iris and Oculus shaders render crisp 3D relief and metallic shine at `$0` AI cost.
- **Sloth Director Mode Custom Builds, Sky Undo & Proximity Tripwires:** Drop your own `.nbt`, `.schem`, and `.litematic` builds live into co-op worlds with non-destructive **Sky Undo**, arm edge-triggered or one-shot **Radar Tripwires** on the live Party Radar, and bake the entire session (including tripwires) into a standalone `$0` datapack.
- **Smarter Gameplay Rule Paste & Lighter Bundle:** Paste partial or tiny-model AI gameplay rule replies cleanly with automatic intent hints, plus faster Modpacks & Code Editor loading (`-71%` lighter library chunk).

## 1.5.0 - 2026-12-06

Sloth Director Mode, 1-click Local Dedicated Servers, `.slothsync` Co-op Packs, Mod Security Shield, World & Save Doctor, `$0` Multi-Mod Compatibility Bridge, Minecraft `26.4` support, and `-90%` faster startup.

- **Sloth Director Mode (Live Multiplayer DM Cockpit):** Run live co-op encounters on any Vanilla, Fabric, or NeoForge modpack with a real-time Party Radar, custom bosses & bossbars, reversible structure drops, in-game NPC dialogue puppeteering, weather/time/chapter controls, 1-click Undo, and `$0` session datapack baking.
- **1-Click Local Dedicated Server & `.slothsync` Co-op Sync:** Host a dedicated server straight from any profile (auto-stripping client-only mods with live console, RCON commands, and visual `server.properties`), and share zero-port-forwarding `.slothsync` delta bundles that sync mods and gameplay configs while keeping friends' personal keybinds, shaders, and waypoints untouched.
- **Mod Security Shield & Active Pre-Launch Gate:** Pure-Rust bytecode malware scanner and SHA-512 integrity baseline that catches credential stealers and silent JAR tampering before Minecraft starts, with confirm-first reversible `.jar.disabled` quarantine.
- **World & Save Doctor + Offline Keybind Conflict Resolver:** Diagnose damaged `level.dat` headers and corrupted Anvil `.mca` chunks with automatic backups and reversible `.sloth-quarantine/` repair, Quick Play straight into saved worlds, and resolve mod keybind clashes in `options.txt` before launching.
- **Pack-Aware Studio Bridge (`$0`), Combat Timeline & Modrinth Gallery:** Autocomplete every installed modpack item, block, entity, and biome inside Studio pickers, build `$0` cross-mod compatibility datapacks, catch crafting grid & duplicate ore collisions, author FX/audio/hitbox tracks compiling to GeckoLib 4/5, and upload screenshots straight to Modrinth drafts.
- **Launcher Powerhouse & Storage Optimization:** Sub-second Java Hot-Swap (plus optional 1-click JetBrains Runtime 21/25), Live Game Console with redacted log copy, Smart JVM/GC presets (G1GC, Generational ZGC, Low-RAM Compact Headers), Multi-Account Microsoft Switcher, Global `Ctrl+K` Command Palette, Screenshots Gallery, Datapacks support, Orphan Library Cleaner, Profile Snapshots, Interactive 50/50 Crash Bisector, Startup Performance Profiler, Direct Local Launcher Importer (Prism, MultiMC, Modrinth, CurseForge, ATLauncher), CurseForge Assisted Downloads Catcher, and read-only SHA-512 hardlink deduplication.
- **Minecraft `26.4` ("Deep Freeze") & `-90%` Faster Startup:** Full MC `1.12.2`–`26.4` support, automatic Java4Shell (`CVE-2026-114938`) launch mitigation, refreshed late-2026 AI models & local `llama-server` detection, and lazy-loaded Studios cutting cold-boot JavaScript parse by ~90%.

## 1.4.0 - 2026-11-30

Full native Linux and Steam Deck support with signed `.AppImage` and `.deb` installers, automatic updates, and cross-platform launcher & display parity.

- **Native Linux & Steam Deck Installers:** Official 64-bit `.AppImage` (any Linux distro & Steam Deck Desktop Mode) and `.deb` (Ubuntu, Debian, Linux Mint, Pop!_OS) packages with built-in signed auto-updates.
- **Linux Minecraft Launcher & Mod Reuse:** Launch Vanilla, Fabric, Quilt, NeoForge, and Forge straight from SlothMod on Linux with automatic Java setup and read-only mod reuse from existing Prism, Modrinth, and Flatpak launcher caches.
- **Display, Audio & GPU Compatibility:** Plays smoothly across X11 and Wayland desktops, PipeWire and PulseAudio sound, and Nvidia, AMD, and Intel graphics — including crisp 3D studio previews.
- **Linux Keyring & Session Fallback:** Stores API keys and optional Microsoft sign-in tokens in your Linux OS keyring, falling back cleanly to a RAM-only session on minimal setups with zero plaintext key files.
- **Steam Deck `1280×800` Auto-Fit:** Automatically fits the main window and dialogs cleanly to `1280×800` displays with zero clipped modals or horizontal overflow.

## 1.3.0 - 2026-11-30

Instant live game sync, visual modpack config tweaking, combat vehicles, `$0` cross-version porting, and broader `.jar` mod support.

- **Live Game Link (No `F3+T`):** Painted textures and model tweaks update right inside your open Minecraft world, with 1-click **Give in Game** and **Spawn in Game**.
- **Visual Mod Config Tweaker:** Tune modpack config files with sliders, switches, search, and 1-click reset right from your library — no text editors needed.
- **Combat Vehicles & `$0` Starters:** Build rideable cars, flyable airplanes, and armored tanks with HUD gauges, turbo boost, contrails, and onboard weapons across all six targets.
- **All-6-Target `$0` Porting:** Switch or downgrade your Studio mods across Fabric, NeoForge, and Forge (`26.3`, `1.21.1`, `1.20.1`) offline with safe **Test / Undo / Keep** staging.
- **Instant Mod Cache Reuse:** Reuses verified mods already installed by other launchers on your PC so popular modpacks install without re-downloading.
- **1,163-Mod `.jar` Compatibility Sweep:** Improved texture, recipe, icon, version, and 3D creature recognition across over a thousand real-world Fabric, NeoForge, and Forge mods.

## 1.2.0 - 2026-11-30

Faster `.jar` editing, a built-in Minecraft launcher, universal drag-and-drop, and a calmer workspace; existing `1.0` and `1.1` mods keep their original art and layouts.

- **Built-in Minecraft Launcher:** Launch Vanilla, Fabric, Quilt, NeoForge, and Forge profiles directly from SlothMod with live logs and plain-English crash cards.
- **Optional Microsoft Sign-In:** Sign in securely via Windows Credential Manager, or skip sign-in and keep launching through the Official Minecraft Launcher.
- **Universal Drag-and-Drop:** Drop any `.jar` mod, `.mrpack` modpack, `.mca`/`.zip` world save, or `.schem`/`.litematic` structure onto SlothMod to open it immediately.
- **1-Click `.jar` Quick Tweaks:** Rename items, multiply crafting outputs (`1×–8×`), cheapen or disable recipes, boost loot drops, and test live via **Try My Tweak**.
- **Broader `.jar` Mod Support (`1.12.2`–`26.3`):** Recognizes far more layered textures, animated icons, 3D creature models, `.nbt` structures, and custom modded recipes.
- **1-Click Starters & Feel Presets:** Add starter items, mobs, or modpack presets in one click and tune stats with *Simple* vs *All Options* views.
- **Built-in 3D Model & Paint Studio:** Reshape 3D boxes, paint directly onto 3D surfaces, scale creature bones (`0.05×–8×`), and preview animations in one workspace.
- **Calmer 3-Job Home & Help Menu:** Start cleanly from three Home choices, a single-row Studio bar, and a 1-click `?` Help & Feedback menu.
- **Sharper 3D World Saves & Towns:** Fly across `1,480`-block stepped-voxel `.mca`/`.zip` horizons with a crisp `Follow`/`World` minimap, clear town doorways, and 5-tab NPC talks.

## 1.1.0 - 2026-11-23

Custom RPG HUDs, unclamped player origins, layered character skins, and modpack health checks across all six supported targets.

- **Themed RPG HUD & Containers:** Replaces heart rows with a beveled Health Bar (`20–10,000+` HP), Crystal Orbs, and matching skins for six vanilla containers.
- **Unclamped Origins & Classes (`Lv 1–10,000`):** Start as a `Lv 1` newcomer or `Lv 100+` ruler with live 3D previews, 12-class trees, and saved gear kits.
- **Custom `64×64` Skins, Regalia & Disguises:** Wear layered skins, glowing eyes, capes, 3D crowns, and Disguise Signets that fool strangers while companions recognize you.
- **Custom Living Towns & Multi-Town Rule:** Populate towns and 10-floor dungeons with your own sculpted creatures and townspeople, plus elections, charters, and Guild bounties.
- **Ritual Magic, Codex (`K`) & Verify Pack:** Cast high-tier ritual spells, browse an illustrated in-game guide, and check modpacks for conflicts and keybind clashes.

## 1.0.0 - 2026-11-21

First public release of **SlothMod** for Windows 10 and 11.

- **World Studio (`$0` offline):** Sculpt stepped 3D voxel continents, rivers, biomes, drawings, real-world maps, and `.mca` saves at 60 FPS with Undo/Redo.
- **Build Studio & Blueprint Scrolls:** Compose castles, cottages, and `.nbt`/`.schem`/`.litematic` structures with 3D facades, 16-room furnishing, and craftable in-game Blueprint scrolls.
- **Brain & Colony Studios (`$0` offline):** Tune NPC minds in a 24-hour simulator or run player-built colonies with `Lv 1–3` builders, zones, and Storyteller events.
- **Game & Theme Studios (`$0` offline):** Remix 8 survival overhaul worlds and style mod-wide pixel palettes, materials, and `8×8` stamps on a live sheet.
- **3D Sculpt, Keyframes & Procedural Audio:** Sculpt and paint 3D weapons (`F3+T` live sync), animate `0–200` tick timelines, and synthesize 614 sounds plus looping music.
- **Visual Blueprints, `.jar` Opener & Modrinth:** Wire rules visually or in Java **Code** mode, tweak `.jar` mods into Overlay Packs, and manage Modrinth modpacks safely.
