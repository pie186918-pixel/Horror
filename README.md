# Turno di notte

Gioco horror 3D in prima persona, ambientato in una clinica veterinaria di notte. Si gioca nel browser, da PC o telefono.

Alle 3:07 è saltata la corrente. Una gabbia è aperta. Trova i fusibili, riaccendi la luce, esci.

> Contiene jumpscare e inseguimenti. Si possono attenuare dal menu.

## Come si gioca

- Trova 3 fusibili e riaccendi la corrente: si apre il seminterrato.
- Trova il badge, la chiave dell'archivio, le 3 valvole e le 4 medagliette per ricostruire il codice della porta.
- Dopo il codice devi resistere finché la porta non si apre.
- La figura con il collare ti vede. La creatura del seminterrato è cieca, ma ti sente.
- Negli armadietti trattieni il respiro se si avvicina.
- Le boccette lanciate attirano i mostri altrove.
- Tre difficoltà, 10 appunti, 3 ricordi nascosti e 4 finali.

## Comandi

| Azione | PC | Telefono |
| --- | --- | --- |
| Muoversi | WASD o frecce | Pollice sinistro |
| Guardare | Mouse | Pollice destro |
| Correre | Maiusc | Levetta fino in fondo |
| Abbassarsi | C | Abbassati |
| Torcia | F | Torcia |
| Usare | E | Usa |
| Trattenere il respiro | Spazio | Respiro |
| Lanciare una boccetta | G | Lancia |
| Mappa e appunti | M | Mappa |
| Pausa | P o Esc | Pausa |

La sensibilità si regola nel menu e nella pausa.

## Installare come app

Apri il link di GitHub Pages del gioco, poi:

- **Android (Chrome):** menu ⋮, poi "Installa app" o "Aggiungi a schermata Home"
- **iPhone (Safari):** Condividi, poi "Aggiungi alla schermata Home"
- **PC (Chrome o Edge):** icona di installazione nella barra dell'indirizzo

Dopo la prima apertura funziona anche senza internet.

## Modificare la difficoltà

I valori sono in `CFG` e `DIFF`, all'inizio dello script in `index.html`: velocità, durata della torcia, distanza a cui vieni visto, numero di catture.

## Tecnologia

HTML, CSS e JavaScript in un solo file, con [Three.js](https://threejs.org) 0.160.0. Texture, modelli e suoni sono generati dal codice.
