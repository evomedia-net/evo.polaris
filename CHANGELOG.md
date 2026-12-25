# Changelog

Notable changes to evo.polaris, newest first. Each entry links the pull request that made it.

Versions have five parts, `v{major}.{rc}.{beta}.{alpha}.{build}`, and the build number
advances once per release. New changes go under Unreleased in the same pull request,
and the release moves them under its version.

## Unreleased

## v0.0.1.0.77 - 2026-12-25

### Changed

- **sky:** after jumping to the ISS the view travels with it, so it stays on screen along its whole path; pan it off the edge and the view stops following ([#308](https://github.com/evomedia-net/evo.polaris/pull/308))

### Fixed

- **sky:** the dashed paths of the ISS, the planets and the Moon hold still: each dash is fixed to its stretch of sky, instead of sliding along the line whenever the view moved ([#308](https://github.com/evomedia-net/evo.polaris/pull/308))

## v0.0.1.0.76 - 2026-12-08

### Changed

- **privacy:** the altitude lookup is gone, so the app never sends your position anywhere: GPS fills in the altitude, and for typed coordinates a link to whatismyelevation.com sits beside the box, which is fine left blank ([#305](https://github.com/evomedia-net/evo.polaris/pull/305))

## v0.0.1.0.75 - 2026-12-04

### Added

- **site:** one quiet "Support this project" link in the footer, to evomedia.net/support.html, on polaris.evomedia.net only and never in the store apps ([#303](https://github.com/evomedia-net/evo.polaris/pull/303))

## v0.0.1.0.74

### Fixed

- **site:** the position readout shows 95.3698° W, not -95.3698° W: a minus sign in front of a hemisphere said the opposite side ([#301](https://github.com/evomedia-net/evo.polaris/pull/301))

### Documentation

- **changelog:** the fleet format, evo.polaris's with no date on version headings; the .txt twins underline a third-level heading with ~ ([#299](https://github.com/evomedia-net/evo.polaris/pull/299))

## v0.0.1.0.73

### Fixed

- **sky:** tie an iPhone's orientation to its compass, so the sky view points where the phone does ([#296](https://github.com/evomedia-net/evo.polaris/pull/296))

## v0.0.1.0.72

### Added

- **site:** link card says single taps reach everything, and pinch and drag too ([#291](https://github.com/evomedia-net/evo.polaris/pull/291))

## v0.0.1.0.71

### Added

- **sky:** pinch to zoom the sky, on touch screens and trackpads ([#290](https://github.com/evomedia-net/evo.polaris/pull/290))

## v0.0.1.0.70

### Added

- **site:** a privacy policy at polaris.evomedia.net/privacy.html, for the website and the store apps ([#287](https://github.com/evomedia-net/evo.polaris/pull/287))

### Fixed

- **sky:** full-screen key never covers a control, buttons two by two upright, Track labels wrap; README twin keeps no bold markers ([#286](https://github.com/evomedia-net/evo.polaris/pull/286))

## v0.0.1.0.69

### Fixed

- **sky:** night stars in full red, WCAG Mode lifts the night veil, and the Az/Alt plate keeps its taps ([#284](https://github.com/evomedia-net/evo.polaris/pull/284))

## v0.0.1.0.68

### Fixed

- **sky:** a tap on the key plate stays on the key instead of moving the sky ([#279](https://github.com/evomedia-net/evo.polaris/pull/279))

## v0.0.1.0.67

### Fixed

- **sky:** galaxy credit reads in the key's ink; its link moves under the map ([#276](https://github.com/evomedia-net/evo.polaris/pull/276))

## v0.0.1.0.66

### Fixed

- **sky:** frame each galaxy when the Galaxies button lands on it, and turn outlines to their position angle ([#273](https://github.com/evomedia-net/evo.polaris/pull/273))

## v0.0.1.0.65

### Added

- **sky:** show thirteen galaxies as photographs, at true size and turned as they sit in the sky ([#268](https://github.com/evomedia-net/evo.polaris/pull/268))

### Fixed

- **sky:** draw every galaxy at RC3's D25 size — M 110 was 15% of it, the Magellanic Clouds half ([#269](https://github.com/evomedia-net/evo.polaris/pull/269))

## v0.0.1.0.64

### Fixed

- **sky:** Polaris ring on the star, the Moon where it is from here (0.83° → 0.014° vs JPL), and its phase on the label ([#265](https://github.com/evomedia-net/evo.polaris/pull/265))

## v0.0.1.0.63

### Added

- **copy:** the footer says Polaris is for every astronomer ([#259](https://github.com/evomedia-net/evo.polaris/pull/259))

## v0.0.1.0.62

### Added

- **copy:** say it is made for every astronomer, including those with disabilities ([#258](https://github.com/evomedia-net/evo.polaris/pull/258))

## v0.0.1.0.61

### Added

- **meta:** lead the link preview and page title with finding things in the sky ([#256](https://github.com/evomedia-net/evo.polaris/pull/256))

### Documentation

- **readme:** lead with finding things in the sky, and explain the 2.4° dial residual instead of pointing at Stellarium ([#255](https://github.com/evomedia-net/evo.polaris/pull/255))

## v0.0.1.0.60

### Fixed

- **sky:** announce Track presses in full screen, by moving the live region into the figure ([#252](https://github.com/evomedia-net/evo.polaris/pull/252))

## v0.0.1.0.59

### Fixed

- **chrome:** write the strip's wordmark as evomedia.net, lowercase ([#249](https://github.com/evomedia-net/evo.polaris/pull/249))

## v0.0.1.0.58

### Fixed

- **readme:** say taps reach everything, with drag and hold as shortcuts ([#246](https://github.com/evomedia-net/evo.polaris/pull/246))
- **licence:** make LICENSE the plain MIT text so GitHub names it ([#244](https://github.com/evomedia-net/evo.polaris/pull/244))

## v0.0.1.0.57

### Changed

- **sky:** bring back the full-length star spikes (reverts #236) ([#241](https://github.com/evomedia-net/evo.polaris/pull/241))

## v0.0.1.0.56

### Fixed

- **sky:** stop the constellation art's warp mesh drawing thin lines along its seams ([#239](https://github.com/evomedia-net/evo.polaris/pull/239))

## v0.0.1.0.55

### Fixed

- **sky:** shorten the star-glow spikes and stop the brightness buttons stretching them ([#236](https://github.com/evomedia-net/evo.polaris/pull/236))

## v0.0.1.0.54

### Fixed

- **night:** draw the photo credits at full ink in Night Mode ([#233](https://github.com/evomedia-net/evo.polaris/pull/233))

## v0.0.1.0.53

### Fixed

- **when:** open the date box at the time it is now, and say what that is ([#230](https://github.com/evomedia-net/evo.polaris/pull/230))

## v0.0.1.0.52

### Fixed

- **a11y:** name the Night Mode button and six others by the words they show (WCAG 2.5.3) ([#227](https://github.com/evomedia-net/evo.polaris/pull/227))

## v0.0.1.0.51

### Fixed

- **a11y:** stop the sky view flooding a screen reader, and tell it where each target is ([#223](https://github.com/evomedia-net/evo.polaris/pull/223))

## v0.0.1.0.50

### Added

- **a11y:** add WCAG Mode under A− / A+, built to meet WCAG 2.2 AA; fix the footer link's contrast ([#219](https://github.com/evomedia-net/evo.polaris/pull/219))

## v0.0.1.0.49

### Fixed

- **readme:** say plainly it is for physical disabilities, limited fine motor control and low vision, and a night-sky guide too; add screenshots ([#214](https://github.com/evomedia-net/evo.polaris/pull/214))

## v0.0.1.0.48

### Maintenance

- open every file with the evomedia.net header and link the source from the footer ([#211](https://github.com/evomedia-net/evo.polaris/pull/211))

## v0.0.1.0.47

### Fixed

- **sky:** keep the ISS path dashed on a PC and zoomed out; make the docs button a big ? over Docs ([#208](https://github.com/evomedia-net/evo.polaris/pull/208))

## v0.0.1.0.46

### Added

- **sky:** star brightness buttons, stars at full size on phones, and a visible ISS marker and path below the horizon ([#205](https://github.com/evomedia-net/evo.polaris/pull/205))

## v0.0.1.0.45

### Added

- **location:** prefill the hand-entry boxes with Sydney on a southern-hemisphere phone ([#199](https://github.com/evomedia-net/evo.polaris/pull/199))

### Maintenance

- **ci:** re-run a test run once when a job in it times out ([#200](https://github.com/evomedia-net/evo.polaris/pull/200))

## v0.0.1.0.44

### Fixed

- **sky:** draw every name on the sky in readable ink, with a halo against the art ([#197](https://github.com/evomedia-net/evo.polaris/pull/197))

## v0.0.1.0.43

### Fixed

- **sky:** name the International Space Station under Find the ISS, and replace the raw sensor readout with a plain compass line ([#193](https://github.com/evomedia-net/evo.polaris/pull/193))

## v0.0.1.0.42

### Fixed

- **offline:** fetch past the browser cache so a deploy reaches the next refresh ([#189](https://github.com/evomedia-net/evo.polaris/pull/189))
- **copy:** stop claiming every polar-alignment app costs money ([#187](https://github.com/evomedia-net/evo.polaris/pull/187))

## v0.0.1.0.41

### Fixed

- **location:** sign the altitude lookup with the hemisphere buttons ([#184](https://github.com/evomedia-net/evo.polaris/pull/184))

## v0.0.1.0.40

### Fixed

- **full-screen:** stop the controls growing past the phone, and keep the key off the Track column ([#181](https://github.com/evomedia-net/evo.polaris/pull/181))

### Maintenance

- run npm test on every pull request and push to main ([#178](https://github.com/evomedia-net/evo.polaris/pull/178))

## v0.0.1.0.39

### Maintenance

- **oss:** add SECURITY.md and repo links, and silence the bumper that broke auto-release ([#176](https://github.com/evomedia-net/evo.polaris/pull/176))

## v0.0.1.0.38

### Fixed

- **figures:** Sagittarius's bow on its stars, lines and names for the six floating zodiac drawings, Capricornus matched ([#172](https://github.com/evomedia-net/evo.polaris/pull/172))

## v0.0.1.0.37

### Fixed

- **pwa:** iPhone icon, rotation, install screenshots, landscape full screen and night key — plus release zips in releases/ ([#169](https://github.com/evomedia-net/evo.polaris/pull/169))
- **test:** stop every release turning main red through the precache guard ([#163](https://github.com/evomedia-net/evo.polaris/pull/163))

### Maintenance

- **version:** make the beta switch one command that can succeed ([#164](https://github.com/evomedia-net/evo.polaris/pull/164))

## v0.0.0.1.36

### Added

- **sky:** track the fifteen brightest galaxies, drawn at their true size ([#160](https://github.com/evomedia-net/evo.polaris/pull/160))

## v0.0.0.1.35

### Fixed

- **ui:** style every input, not one card's worth, so the date field stops being 21px and white ([#158](https://github.com/evomedia-net/evo.polaris/pull/158))

### Documentation

- **meta:** say on the shared card that this was made for astronomers with disabilities ([#156](https://github.com/evomedia-net/evo.polaris/pull/156))

### Maintenance

- **sw:** fail the suite when a precached file changes without the cache key ([#155](https://github.com/evomedia-net/evo.polaris/pull/155))

## v0.0.0.1.34

### Added

- **sky:** draw the bright stars as a glow with crossed spikes, each rotated its own way ([#153](https://github.com/evomedia-net/evo.polaris/pull/153))

## v0.0.0.1.33

### Fixed

- **ui:** hold the site chrome at one height, so the sizing pair really does stay put ([#151](https://github.com/evomedia-net/evo.polaris/pull/151))

## v0.0.0.1.32

### Fixed

- **ui:** five text sizes, A− and A+ that never move, no more overlap on the windowed map, and sunrise/sunset under the coordinates ([#148](https://github.com/evomedia-net/evo.polaris/pull/148))

## v0.0.0.1.31

### Added

- **sky:** add a Track switch that makes the Planets and Constellations walks skip what is below the horizon ([#142](https://github.com/evomedia-net/evo.polaris/pull/142))

## v0.0.0.1.30

### Fixed

- **sky:** draw the Moon below the horizon, and say "has not risen yet" of a body still to rise ([#140](https://github.com/evomedia-net/evo.polaris/pull/140))

## v0.0.0.1.29

### Added

- **sky:** open at +2, stop at +7, stop at +4 with the art on a phone, and grey out a zoom button at its limit ([#137](https://github.com/evomedia-net/evo.polaris/pull/137))

## v0.0.0.1.28

### Added

- **sky:** add Draco, and put Boötes, Gemini, Andromeda and Canis Major's stray stars on their bodies ([#135](https://github.com/evomedia-net/evo.polaris/pull/135))

## v0.0.0.1.27

### Changed

- **sky:** three levels of detail for the figures, a draw-speed readout, Cassiopeia and the bull's horn tips ([#133](https://github.com/evomedia-net/evo.polaris/pull/133))

## v0.0.0.1.26

### Added

- **sky:** hand-match Taurus, Ursa Major, Canis Major and Boötes; reload once when a new worker takes over ([#131](https://github.com/evomedia-net/evo.polaris/pull/131))

## v0.0.0.1.25

### Fixed

- **sky:** hand-match Perseus so Eta sits on his head and Zeta on his right foot ([#129](https://github.com/evomedia-net/evo.polaris/pull/129))

## v0.0.0.1.24

### Added

- **sky:** hand-match eight of Hedberg's figures to their stars, keeping the drawings ([#127](https://github.com/evomedia-net/evo.polaris/pull/127))

## v0.0.0.1.23

### Added

- **sky:** 25 known figures cropped to the ink at 768 px, brighter, tilt kept; Ursa Major finally ships ([#123](https://github.com/evomedia-net/evo.polaris/pull/123))

### Fixed

- **sky:** draw a planet that has set under the wireframe ground, as the ground was made see-through to allow ([#125](https://github.com/evomedia-net/evo.polaris/pull/125))

## v0.0.0.1.22

### Fixed

- **sky:** put the constellation art in the same frame as the stars (and three more from the same hunt) ([#120](https://github.com/evomedia-net/evo.polaris/pull/120))

## v0.0.0.1.21

### Fixed

- **sky:** bring the constellation figures up out of the dark ([#118](https://github.com/evomedia-net/evo.polaris/pull/118))

## v0.0.0.1.20

### Added

- **sky:** textured planets with computed rings, and Hedberg's constellation figures ghosted behind the stars ([#115](https://github.com/evomedia-net/evo.polaris/pull/115))

## v0.0.0.1.19

### Maintenance

- write the site name as evomedia.net, lowercase ([#114](https://github.com/evomedia-net/evo.polaris/pull/114))

## v0.0.0.1.18

### Fixed

- **sky:** repaint the live sky when Night Mode is switched, not on the next tap ([#112](https://github.com/evomedia-net/evo.polaris/pull/112))

## v0.0.0.1.17

### Added

- **sky:** az/alt readout plate on the picture, in both modes ([#100](https://github.com/evomedia-net/evo.polaris/pull/100))

## v0.0.0.1.16

### Fixed

- **sky:** the map drags the sky windowed too; deselecting the target no longer freezes the picture ([#108](https://github.com/evomedia-net/evo.polaris/pull/108))

## v0.0.0.1.15

### Added

- **sky:** the Track list rolls up -- one press opens the targets, the next closes them ([#104](https://github.com/evomedia-net/evo.polaris/pull/104))

## v0.0.0.1.14

### Fixed

- **sky:** restore the sky canvas when the browser takes its context away ([#102](https://github.com/evomedia-net/evo.polaris/pull/102))

## v0.0.0.1.13

### Fixed

- **sky:** solve the drag exactly and hold the view as a rotation; drop the -30 hand floor ([#98](https://github.com/evomedia-net/evo.polaris/pull/98))

## v0.0.0.1.12

### Added

- **sky:** see-through wireframe ground, green live target, words under the icons, one row fewer ([#95](https://github.com/evomedia-net/evo.polaris/pull/95))

### Fixed

- **sky:** stop the hand floor ratcheting, which froze the view under a target ([#94](https://github.com/evomedia-net/evo.polaris/pull/94))

## v0.0.0.1.11

### Added

- **sky:** the Sun as a target that is always pointed at, and a button that walks the constellations by name ([#90](https://github.com/evomedia-net/evo.polaris/pull/90))
- **sky:** the active target looks active, presses again to let go, and the caption stops looking like a button ([#89](https://github.com/evomedia-net/evo.polaris/pull/89))
- **sky:** an arrow press is a nudge, an arrow hold is a hold -- nothing snaps ([#88](https://github.com/evomedia-net/evo.polaris/pull/88))
- **sky:** a solid wireframe ground that hides the sky below the horizon, with a switch ([#83](https://github.com/evomedia-net/evo.polaris/pull/83))

### Fixed

- **sky:** a named star under the ring is named once, by the ring ([#84](https://github.com/evomedia-net/evo.polaris/pull/84))
- **sky:** cap the full-screen target column above the pad, and shrink nothing ([#91](https://github.com/evomedia-net/evo.polaris/pull/91))
- **sky:** the full-screen exit button is the size of its neighbours, not the smallest thing on screen ([#87](https://github.com/evomedia-net/evo.polaris/pull/87))
- **sky:** ask for the compass on load, and defer only when the ask is refused ([#85](https://github.com/evomedia-net/evo.polaris/pull/85))

## v0.0.0.1.10

### Added

- **sky:** the Milky Way as ESO's photograph, projected on the GPU with a JavaScript fallback ([#81](https://github.com/evomedia-net/evo.polaris/pull/81))

## v0.0.0.1.9

### Fixed

- **sky:** one name per object on the map, and let a target below the horizon actually be reached ([#79](https://github.com/evomedia-net/evo.polaris/pull/79))

## v0.0.0.1.8

### Fixed

- **sky:** mode-driven Manual Controls, one reticle size, honest empty rings, drag momentum, Auto falls back on a PC ([#75](https://github.com/evomedia-net/evo.polaris/pull/75))

## v0.0.0.1.7

### Added

- **sky:** put Auto/Manual where it can be seen, and file the controls into cards ([#69](https://github.com/evomedia-net/evo.polaris/pull/69))

## v0.0.0.1.6

### Added

- **sky:** pick what the ring is on, from inside full screen ([#67](https://github.com/evomedia-net/evo.polaris/pull/67))

### Fixed

- **sky:** the iPhone round — Night Mode full screen, ring size, duplicate names, tiny arrow, compass permission, slower glide ([#66](https://github.com/evomedia-net/evo.polaris/pull/66))

## v0.0.0.1.5

### Added

- **sky:** travel to the target instead of cutting to it ([#62](https://github.com/evomedia-net/evo.polaris/pull/62))
- **sky:** tap the map to centre it, and drag it to move the sky ([#59](https://github.com/evomedia-net/evo.polaris/pull/59))

### Fixed

- **sky:** stop path names stacking up, and draw the dashes thin instead of blocky ([#61](https://github.com/evomedia-net/evo.polaris/pull/61))

## v0.0.0.1.4

### Added

- **sky:** add a key for the dashed ISS, planet and Moon paths, and give each its own dash ([#57](https://github.com/evomedia-net/evo.polaris/pull/57))
- **sky:** point the ring and the arrow at the ISS, wherever it is ([#54](https://github.com/evomedia-net/evo.polaris/pull/54))

### Fixed

- **copy:** say open source at release in the meta, og: and twitter: descriptions ([#55](https://github.com/evomedia-net/evo.polaris/pull/55))
- **sky:** heading spaces, screen-locked target ring, and never leave a visible track unnamed ([#53](https://github.com/evomedia-net/evo.polaris/pull/53))
- **layout:** stop the page growing wider than the phone at larger text sizes ([#49](https://github.com/evomedia-net/evo.polaris/pull/49))

## v0.0.0.1.3

### Fixed

- **sky:** pole ring scales with the sky; and widen zoom-out to 170° ([#46](https://github.com/evomedia-net/evo.polaris/pull/46))

## v0.0.0.1.2

### Fixed

- no full screen on load, and one red for all night-mode text ([#43](https://github.com/evomedia-net/evo.polaris/pull/43))

## v0.0.0.1.1

### Added

- orbit paths, on-map controls, Auto/Manual mode, collapsible cards, docs link — and make the build number able to move ([#38](https://github.com/evomedia-net/evo.polaris/pull/38))
- **sky:** big + and - zoom buttons in the full-screen view ([#33](https://github.com/evomedia-net/evo.polaris/pull/33))
- **dwell:** report how long the app was used, to our own server and nothing else ([#30](https://github.com/evomedia-net/evo.polaris/pull/30))
- **sky:** plan a future night, add the planets and the real Moon, and fill the screen on rotation ([#29](https://github.com/evomedia-net/evo.polaris/pull/29))
- **ui:** split into Tonight's sky and Align my mount panes, and hide the pan pad when the phone is steering ([#28](https://github.com/evomedia-net/evo.polaris/pull/28))
- the Moon's phase and position ([#23](https://github.com/evomedia-net/evo.polaris/pull/23))
- show where the ISS is right now ([#22](https://github.com/evomedia-net/evo.polaris/pull/22))
- **sky:** constellation figures and the Milky Way, both on by default ([#21](https://github.com/evomedia-net/evo.polaris/pull/21))
- Evomedia header on the site only, and a compass you can turn off ([#20](https://github.com/evomedia-net/evo.polaris/pull/20))
- live sky view — hold the phone up and see the stars where they actually are ([#18](https://github.com/evomedia-net/evo.polaris/pull/18))
- point the phone at the sky - live guidance on both axes ([#16](https://github.com/evomedia-net/evo.polaris/pull/16))
- **og:** give the card its own generator, and put the headline and paragraph back ([#14](https://github.com/evomedia-net/evo.polaris/pull/14))
- **site:** generate the link-preview card as PNG, replacing the hand-built JPEG ([#13](https://github.com/evomedia-net/evo.polaris/pull/13))
- extract the spoken briefing into a tested module, print it on screen, and fix what it said ([#12](https://github.com/evomedia-net/evo.polaris/pull/12))
- hemisphere buttons for latitude and longitude, so a dropped minus sign can't silently flip the answer ([#9](https://github.com/evomedia-net/evo.polaris/pull/9))
- start the hand-entry fields at ZIP 77339 instead of blank ([#8](https://github.com/evomedia-net/evo.polaris/pull/8))
- **site:** social card and page metadata, so a shared link shows the app ([#7](https://github.com/evomedia-net/evo.polaris/pull/7))
- proper Night Mode, the full set of mount numbers, and the procedure ([#5](https://github.com/evomedia-net/evo.polaris/pull/5))
- southern hemisphere support ([#4](https://github.com/evomedia-net/evo.polaris/pull/4))
- find true north without a compass (Polaris, solar-noon shadow), plus altitude lookup ([#1](https://github.com/evomedia-net/evo.polaris/pull/1))
- accessible offline polar-alignment PWA with validated astronomy

### Fixed

- **sky:** never disable the pan pad, and give full screen a pan cluster ([#37](https://github.com/evomedia-net/evo.polaris/pull/37))
- **sky:** precess the stars, planets and Milky Way to the date, so they share the Moon's frame ([#32](https://github.com/evomedia-net/evo.polaris/pull/32))
- **ui:** shrink the Evomedia header, and make every button label say what pressing it does ([#26](https://github.com/evomedia-net/evo.polaris/pull/26))
- **sky:** the sky view never turned the orientation listener on ([#19](https://github.com/evomedia-net/evo.polaris/pull/19))
- **og:** draw the card's chart instead of pasting a screenshot into it ([#17](https://github.com/evomedia-net/evo.polaris/pull/17))
- **og:** version the card URL, so a changed card is actually shown ([#15](https://github.com/evomedia-net/evo.polaris/pull/15))
- **site:** social card was showing the south pole, and its small type did not survive a feed ([#10](https://github.com/evomedia-net/evo.polaris/pull/10))
- two mislabelled controls found on the live site ([#6](https://github.com/evomedia-net/evo.polaris/pull/6))

### Documentation

- move the three documents to the docs site repository ([#34](https://github.com/evomedia-net/evo.polaris/pull/34))
- runbook, accuracy record and accessibility spec ([#3](https://github.com/evomedia-net/evo.polaris/pull/3))

### Maintenance

- move web app into site/ so static deploys ship only the app, not the repo ([#2](https://github.com/evomedia-net/evo.polaris/pull/2))
