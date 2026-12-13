![ONDA — Paper can sing. A preview of the eight-second Blue hour strip.](examples/preview.jpg)

# ONDA · La carta sa cantare

**[Apri ONDA nel browser →](https://francescogruner.github.io/francescogruner/onda/)**

Premi **Prova la lettura** e poi Play. I puntini sulla carta contengono l’audio. Per usare ONDA anche senza connessione, scarica il pacchetto offline.

[**Scarica ONDA 0.1.0 per uso offline**](https://github.com/francescogruner/francescogruner/raw/refs/heads/main/onda/ONDA-offline.zip) &nbsp; · &nbsp; [PDF da stampare](examples/blue-hour.pdf) &nbsp; · &nbsp; [English](#english) &nbsp; · &nbsp; [Come funziona](FORMAT.md)

**Versione sperimentale** · Un file HTML · MIT · Fino a 60 secondi · Elaborazione sul dispositivo

## Ascolta la prima pagina

1. [Apri il sito](https://francescogruner.github.io/francescogruner/onda/) oppure estrai lo ZIP e apri **ONDA.html** in un browser recente. Suggerisco Chrome su computer per la prima prova.
2. Premi **Prova la lettura**. Il lettore recupera gli otto secondi di *Blue hour* dai pixel della pagina che hai appena creato. Premi Play.
3. Per una verifica indipendente vai su **Leggi → Scegli foto** e apri [il PNG originale](examples/blue-hour.png). Il banner in alto è solo un’anteprima.
4. Per il test su carta, stampa [il PDF A4](examples/blue-hour.pdf) al 100% su carta opaca. Fotografa l’onda da vicino in orizzontale, includi i quattro quadratini e lascia un bordo bianco. Tieni il telefono parallelo al foglio.

## Stampa la tua voce

Scegli **Registra** oppure **Apri audio**, regola inizio e durata, poi premi **Crea le onde**. Se il microfono è bloccato, registra con il telefono e importa il file. Puoi cambiare il titolo prima di salvare il PDF.

| Funzione | Dettagli |
| --- | --- |
| Suono | Fino a 60 s con codifica Opus compatibile, fino a 12 s in modalità PCM a 8 kHz |
| Pagina | Da una a quattro onde su un A4. Per tre o quattro onde il QR di riserva occupa un secondo foglio |
| PNG | Solo la striscia selezionata, 4288 × 1472 pixel. Larghezza di riferimento 18,15 cm |
| Lettura | Una foto della pagina o più foto ravvicinate, anche fuori ordine. Il lettore controlla l’integrità dei dati |
| Riservatezza | Nessun invio di file. Chi possiede la stampa può decodificare la voce |

Il **QR di riserva** contiene il codice del [lettore essenziale](reader.html). Per recuperarlo serve un lettore QR capace di estrarre il testo completo. Salvalo come file di testo semplice con estensione `.html` e aprilo nel browser. La fotocamera può mostrare solo il testo. Conserva una copia di ONDA.html e della registrazione originale.

### Ci aiuti a provarlo?

Cerca di recuperare *Blue hour* dalla stampa e [racconta com’è andata](https://github.com/francescogruner/francescogruner/issues/new?title=%5BONDA%5D%20Print%20test). Indica telefono, browser, stampante, carta, larghezza dell’onda e risultato. Per le prove pubbliche usa soltanto la demo.

I test digitali coprono la ricostruzione delle onde, la correzione di errori, il PDF e la simulazione di una foto inclinata. Mancano ancora prove sistematiche delle stampe fisiche e del microfono sui diversi browser. La lettura dipende da nitidezza, luce, dimensioni e supporto audio. Fai una prova prima di ordinare un libro.

## English

**Print a sound and play it from a photo.** ONDA stores the audio bytes in the wave itself. The studio runs locally in one HTML file, with no external scripts, tracking or account.

[**Try ONDA in your browser**](https://francescogruner.github.io/francescogruner/onda/) · [**Download the offline kit**](https://github.com/francescogruner/francescogruner/raw/refs/heads/main/onda/ONDA-offline.zip) · [Print the sample](examples/blue-hour.pdf) · [Format and tests](FORMAT.md)

1. [Open the site](https://francescogruner.github.io/francescogruner/onda/) or extract the ZIP and open **ONDA.html** in a recent browser. Switch to English with **EN** if needed.
2. Choose **Test scan**, then Play. Or open **Read → Choose photos** and select [blue-hour.png](examples/blue-hour.png).
3. Print the sample at actual size on matte A4 paper. Take a close, sharp landscape photo of a wave with all four square markers and some white margin. Try reading it offline.
4. Use **Record** or **Open audio** to make your own. Select up to 60 seconds with a compatible WebCodecs Opus encoder, or 12 seconds with the built-in PCM fallback. Save the PDF to keep every wave.

The printed QR carries the source of a small backup reader. Recovering it requires saving the full QR payload as plain HTML. It cannot automatically launch from a phone camera. A compatible browser is still needed. The print is readable by others. Keep the original recording and test your print first.

Experimental release. Digital round trips have been tested. Real print and camera results are still being collected. [Report a print test](https://github.com/francescogruner/francescogruner/issues/new?title=%5BONDA%5D%20Print%20test) with the sample track, your device, browser, printer and paper. Keep private recordings out of public issues.

[MIT](LICENSE) · Francesco Gruner · The sample track was synthesized for this project.
