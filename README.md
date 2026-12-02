# Machine Drum

A multi-track and multi-instrument kind of drum machine where the songs can be AI generated.

https://crisstanza.github.io/machine-drum/

## Supported Instruments:

- drums ([see the table below](#-general-midi-gm-percussion-key-map))
- bass (E0 - G3)
- clean guitar (E-1 - E5)
- piano (C0 - C7)

<br>

## 🥁 General MIDI (GM) Percussion Key Map:

| MIDI Note | English Name         | Portuguese Name               |
| --------- | -------------------- | ----------------------------- |
| B0        | Acoustic Bass Drum   | Bumbo Acústico                |
| C1        | Bass Drum 1 / Kick   | Bumbo / Bumbo Eletrônico      |
| C#1       | Side Stick / Rimshot | Aro da Caixa / Baqueta no Aro |
| D1        | Acoustic Snare       | Caixa Acústica                |
| D#1       | Hand Clap            | Palma                         |
| E1        | Electric Snare       | Caixa Eletrônica              |
| F1        | Low Floor Tom        | Surdo Grave (Tom de Chão)     |
| F#1       | Closed Hi-Hat        | Chimbau Fechado               |
| G1        | High Floor Tom       | Surdo Agudo                   |
| G#1       | Pedal Hi-Hat         | Chimbau Pisado (Pedal)        |
| A1        | Low Tom              | Tom Grave                     |
| A#1       | Open Hi-Hat          | Chimbau Aberto                |
| B1        | Low-Mid Tom          | Tom Médio-Grave               |
| C2        | Hi-Mid Tom           | Tom Médio-Agudo               |
| C#2       | Crash Cymbal 1       | Prato de Ataque 1             |
| D2        | High Tom             | Tom Agudo                     |
| D#2       | Ride Cymbal 1        | Prato de Condução 1           |
| E2        | Chinese Cymbal       | Prato China                   |
| F2        | Ride Bell            | Cúpula do Prato de Condução   |
| F#2       | Tambourine           | Pandeireta / Meia-Lua         |
| ~~G2~~    | ~~Splash Cymbal~~    | ~~Prato Splash~~              |
| G#2       | Cowbell              | Campana / Cowbell             |
| A2        | Crash Cymbal 2       | Prato de Ataque 2             |
| ~~A#2~~   | ~~Vibraslap~~        | ~~Vibra-slap~~                |
| B2        | Ride Cymbal 2        | Prato de Condução 2           |

_Do not use G2 and A#2 (they are empty sound files)._

<br>

## 🪘 Auxiliary and Latin Percussion

For GarageBand's more complex or percussion-oriented kits, the higher-pitched notes trigger these sounds:

| MIDI Note | English Name   | Portuguese Name         |
| --------- | -------------- | ----------------------- |
| C3        | Hi Bongo       | Bongô Agudo             |
| C#3       | Low Bongo      | Bongô Grave             |
| D3        | Mute Hi Conga  | Conga Aguda Abafada     |
| D#3       | Open Hi Conga  | Conga Aguda Aberta      |
| E3        | Low Conga      | Conga Grave             |
| F3        | High Timbale   | Timbal (Timbales) Agudo |
| F#3       | Low Timbale    | Timbal (Timbales) Grave |
| G3        | High Agogo     | Agogô Agudo             |
| G#3       | Low Agogo      | Agogô Grave             |
| A3        | Cabasa         | Cabasa                  |
| A#3       | Maracas        | Maracas                 |
| B3        | Short Whistle  | Apito Curto             |
| C4        | Long Whistle   | Apito Longo             |
| C#4       | Short Guiro    | Reco-reco Curto         |
| D4        | Long Guiro     | Reco-reco Longo         |
| D#4       | Claves         | Claves                  |
| E4        | Hi Wood Block  | Bloco de Madeira Agudo  |
| F4        | Low Wood Block | Bloco de Madeira Grave  |
| F#4       | Mute Cuica     | Cuíca Abafada           |
| G4        | Open Cuica     | Cuíca Aberta            |
| G#4       | Mute Triangle  | Triângulo Abafado       |
| A4        | Open Triangle  | Triângulo Aberto        |

<br>

## Local Development:

### Update/install Dependencies:

    scripts/.install-dependencies.bat

### Run:

    scripts/.run.bat

### Run Tests:

    scripts/.run-tests.bat

### Build and Run:

    scripts/.build.bat
    scripts/.run-build.bat

<br>

## Cool Links:

- https://fsymbols.com/signs/arrow/
- https://www.musicca.com/pt/metronomo/
- https://www.ultimate-guitar.com/explore/
- https://blog.lsantos.dev/comecando-com-o-node-js-test-runner/
- https://nodejs.org/learn/test-runner/collecting-code-coverage/
