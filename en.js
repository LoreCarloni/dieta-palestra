// Inglese: traduce i testi dell'interfaccia scritti in italiano nel codice, solo quando la lingua scelta e l'inglese.
// Ogni riga: italiano|english. Le voci con piu parole valgono anche dentro frasi piu lunghe.
(() => {
const VOCI = `
Backup da fare: ultimo file|Backup due: last file
ultimo file|last file
al giorno sotto il target, in media questa settimana|per day under target, on average this week
sotto il target|under target
sopra il target|over target
in media questa settimana|on average this week
Grammi per pezzo|Grams per piece
un bicchiere|a glass
Quanti pezzi hai mangiato|How many pieces you ate
Se cambi la quantità, calorie e macro si riscalano in proporzione; puoi poi correggerli a mano.|If you change the amount, calories and macros are rescaled proportionally; you can then correct them by hand.
Giorno A|Day A
Macro del medico:|Doctor macros:
calcolati dall'app|calculated by the app
Target calorie (medico):|Medical calorie target:
non impostato|not set
COPIA DI SICUREZZA|SAFETY COPY
Nella copia, per ieri, nessun numero salvato.|The copy has no numbers saved for yesterday.
Ripristina questa copia|Restore this copy
Peso iniziale (kg)|Starting weight (kg)
Peso obiettivo (kg)|Goal weight (kg)
DA DISCUTERE CON IL DIETOLOGO|TO DISCUSS WITH YOUR DIETITIAN
L'albume cotto non mi piace: posso prenderlo pastorizzato senza cuocerlo, o con cosa lo sostituisco?|I do not like cooked egg white: can I have it pasteurised without cooking, or what can replace it?
Aggiungi una nota|Add a note
TO LOG OGGI|TO LOG TODAY
prima e ultima pesata|first and last weigh-in
sedute di forza|strength sessions
Ti mancano|You are missing
Al ritmo impostato di|At your set pace of
grammi a settimana arrivi all'obiettivo verso|grams per week you reach your goal around
Esercizi di forza:|Strength exercises:
recupero 60 a 90 secondi|rest 60 to 90 seconds
Ogni giorno punta ad almeno 8000 passi.|Aim for at least 8000 steps every day.
Aumenta il carico quando completi tutte le ripetizioni con facilità.|Increase the load when you complete all reps easily.
level principiante|level beginner
level intermedio|level intermediate
maggio|May
Cereali e derivati|Cereals and grain products
Verdure e ortaggi|Vegetables
Frutta secca a guscio e semi oleaginosi|Nuts and seeds
Oli e grassi|Oils and fats
Carni trasformate e conservate|Processed and preserved meats
Fast-food a base di carne|Meat fast food
Prodotti della pesca|Fish and seafood
Latte e yogurt|Milk and yogurt
Formaggi e latticini|Cheese and dairy
Caffè con zucchero|Coffee with sugar
Succo di frutta|Fruit juice
Cocktail (gin tonic e simili)|Cocktail (gin and tonic and similar)
Latte di soia (non zuccherato)|Soy milk (unsweetened)
Copia i valori per 100 g dall'etichetta. Lo trovi poi tra|Copy the values per 100 g from the label. You will then find it under
Errore|Error
Copia questo testo e mandalo: serve per correggere l'app.|Copy this text and send it: it helps fix the app.
Il resto dell'app funziona.|The rest of the app works.
Errore nella schermata|Screen error
Scrivi a chi ti ha dato l'app questo messaggio, e intanto apri il Profilo o un'altra scheda.|Send this message to whoever gave you the app, and meanwhile open Profile or another tab.
I tuoi alimenti abituali|Your usual foods
Inserisci|Add
Più tardi|Later
Settimana scorsa:|Last week:
Modifica|Edit
Duplica|Duplicate
Sei in recupero:|You are in recovery:
devi mangiare|you need to eat
kcal al giorno, per altri|kcal per day, for another
Target normale senza recupero:|Normal target without recovery:
Sotto il metabolismo basale|Below basal metabolic rate
da concordare con un medico|to be agreed with a doctor
Aggiungi alimento|Add food
Incolla un riepilogo|Paste a summary
Come ieri|Same as yesterday
Copia da data|Copy from date
Ricalcola|Recalculate
Da inserire|To log
Bevande|Drinks
Altra bevanda|Other drink
Attività|Activity
Scrivi o incolla le attività|Type or paste activities
Ho fatto giorno|I did day
Peso, misure e note|Weight, measurements and notes
Note (fame, sonno, stress, ciclo, sgarri)|Notes (hunger, sleep, stress, period, slip-ups)
Vita bassa stabile rispetto alla misura precedente.|Lower waist unchanged since the previous measurement.
Vita bassa aumentata di|Lower waist up by
Vita bassa diminuita di|Lower waist down by
Note (come ti svegli, gonfiore, ciclo)|Notes (how you wake up, bloating, period)
vita ombelico|waist at navel
Vita ombelico|Waist at navel
Vita bassa|Lower waist
Coscia|Thigh
Polpaccio|Calf
Peso|Weight
misura principale|main measure
2 o 3 cm sotto l'ombelico|2 or 3 cm below the navel
Riepilogo ultimi|Summary of last
Proteine|Protein
Carboidrati|Carbs
Grassi|Fat
proteine|protein
carboidrati|carbs
grassi|fat
acqua|water
Acqua|Water
Giorno|Day
Pesati ogni mattina a digiuno e guarda la media della settimana, non il singolo giorno.|Weigh yourself every morning before eating and look at the weekly average, not a single day.
Dormi almeno 7 ore: dormire poco aumenta la fame del giorno dopo.|Sleep at least 7 hours: poor sleep increases hunger the next day.
Metà piatto di verdura a pranzo e cena.|Half a plate of vegetables at lunch and dinner.
Le indicazioni sono stime generali e non sostituiscono il parere di un medico o di un nutrizionista, soprattutto in presenza di patologie.|These are general estimates and do not replace advice from a doctor or nutritionist, especially if you have a medical condition.
Bloccato oggi|Locked today
Blocca oggi|Lock today
Bloccata|Locked
Blocca|Lock
+ abbina|+ pair
Salva|Save
I miei cibi preferiti|My favorite foods
Inserisci i tuoi dati: calcolo calorie, proteine e acqua per il tuo obiettivo. I dati restano solo su questo dispositivo, salvo i valori dei codici a barre che scansioni, condivisi con gli altri utenti.|Enter your details: I calculate calories, protein and water for your goal. Data stays only on this device, except the values of barcodes you scan, which are shared with other users.
Inserisci i tuoi dati: calcolo calorie, proteine e acqua per il tuo obiettivo. I dati restano solo su questo dispositivo.|Enter your details: I calculate calories, protein and water for your goal. Data stays only on this device.
Calcolo Mifflin St Jeor. Gli obiettivi si aggiornano in automatico quando registri un nuovo peso.|Mifflin St Jeor formula. Goals update automatically when you log a new weight.
Scarica il file e aprilo: il calendario del telefono ti avviserà ogni giorno agli orari scelti, con il link diretto all'app.|Download the file and open it: your phone calendar will remind you every day at the chosen times, with a direct link to the app.
Scarica promemoria per il calendario|Download calendar reminders
Cercati e non trovati. Arrivano con il report settimanale e li aggiungo alla lista.|Searched and not found. They come with the weekly report and get added to the list.
Nessun alimento in attesa. Quando cerchi qualcosa che non trovo, comparirà qui.|No pending foods. When you search for something that is not found, it will appear here.
Ricalcolo storico: confronta i pasti passati con i valori aggiornati e applica solo le voci che scegli.|History recalculation: compare past meals with updated values and apply only the entries you choose.
I dati sono salvati solo in questo browser. Fai un backup ogni tanto.|Data is saved only in this browser. Make a backup now and then.
Tocca il titolo per creare la previsione.|Tap the title to create the forecast.
Hai già superato calorie o carboidrati di oggi: la previsione non propone altro cibo. Le righe bloccate, se ci sono, restano visibili.|You are already over today's calories or carbs: the forecast suggests no more food. Locked rows, if any, stay visible.
valori mancanti|missing values
Hai già superato il target di oggi di|You are already over today's target by
Non c'è altro da mangiare.|There is nothing else to eat.
Restano|Remaining
la previsione ne vale|the forecast adds up to
Togli qualche riga con × oppure mangia meno.|Remove some rows with × or eat less.
Aggiungi un cibo a un pasto|Add a food to a meal
Scegli il pasto|Choose the meal
Riapri i cibi tolti oggi|Restore foods removed today
Hai alimenti doppi:|You have duplicate foods:
Cancella i doppioni|Delete duplicates
Scansiona codice a barre|Scan barcode
Leggi etichetta|Read label
Alimento non in lista|Food not in list
Incolla una lista|Paste a list
Solo calorie|Calories only
da controllare|to check
Sembra un riepilogo di più alimenti, non il nome di un alimento.|This looks like a summary of several foods, not a food name.
Importa come riepilogo|Import as summary
Usati di recente|Recently used
Categorie|Categories
Nome|Name
Giorno prima|Day before
Oggi|Today
Aggiungi ai preferiti|Add to favorites
Salva modifiche|Save changes
Scegli il giorno da cui copiare: gli alimenti selezionati si aggiungono a|Choose the day to copy from: selected foods are added to
Copia da|Copy from
Scegli un giorno diverso da quello aperto.|Choose a day other than the open one.
Nessun alimento registrato in quel giorno.|No food logged on that day.
Copia nel giorno aperto|Copy to the open day
Nessuna differenza|No differences
Non ci sono voci da aggiornare o da collegare.|There are no entries to update or link.
Ricalcolo con i valori aggiornati|Recalculation with updated values
Applica tutte le voci da fonte verificata|Apply all entries from a verified source
Applica solo le voci selezionate|Apply selected entries only
Collega le voci senza grammi|Link entries without grams
non collegare|do not link
Collega e aggiorna le voci scelte|Link and update selected entries
Dall'inizio:|Since the start:
Dall'inizio|Since the start
Adesso|Now
Dettagli|Details
Non hai ancora inserito alimenti che ne contengano.|You have not logged any foods containing it yet.
Copia questa scheda|Copy this plan
Schede di allenamento|Workout plans
Nessuna scheda. Incollane una qui sotto.|No plan yet. Paste one below.
Nome della scheda|Plan name
Scheda|Plan
Salva scheda|Save plan
Durata in minuti|Duration in minutes
Registra allenamento di oggi|Log today's workout
Una riga per attività con i minuti, per esempio: Krav Maga, 75 minuti, corso serale. Le attività non in elenco usano una stima generica.|One line per activity with minutes, for example: Krav Maga, 75 minutes. Unlisted activities use a generic estimate.
Incolla un riepilogo dei pasti|Paste a meal summary
Una riga per alimento, con le calorie e, se vuoi, proteine, carboidrati e grassi, per esempio: Caffè con zucchero: circa 10 kcal, 2,5 g di carboidrati. Le righe di totale vengono ignorate.|One line per food, with calories and optionally protein, carbs and fat. Total lines are ignored.
Consiglio: usa un'intelligenza artificiale per stimare i valori, un valore per riga. Sono solo stime.|Tip: use an AI to estimate the values. They are only estimates.
Analizza|Analyze
Controlla gli alimenti|Check the foods
Togli la spunta a ciò che non vuoi aggiungere. Sono stime:|Untick what you do not want to add. These are estimates:
alimenti|foods
kcal in totale.|kcal in total.
macro non letti|macros not read
Aggiungi al diario|Add to diary
Aggiungi alla lista|Add to list
Scansiona il codice a barre|Scan the barcode
Inquadra il codice a barre sulla confezione.|Frame the barcode on the package.
Scatta una foto del codice|Take a photo of the code
Oppure scrivi le cifre sotto le barre|Or type the digits below the bars
Cerca codice|Search code
Ricerca del prodotto|Product search
Codice|Code
Prodotto non trovato|Product not found
Il codice|The code
non ha valori nutrizionali nel database. Inserisci i valori dall'etichetta.|has no nutrition values in the database. Enter the values from the label.
Inserisci dall'etichetta|Enter from the label
Per 100 g:|Per 100 g:
I valori coincidono, usa questo prodotto|Values match, use this product
Non coincidono, inserisco io|They do not match, I will enter them
Ricerca non riuscita|Search failed
Controlla la connessione, oppure inserisci i valori dall'etichetta.|Check the connection, or enter the values from the label.
Confronta questi numeri con la tabella sulla confezione prima di confermare: se coincidono, il prodotto resta salvato e non dovrai rifarlo.|Compare these numbers with the table on the package before confirming: if they match, the product stays saved.
Quanti ne mangi uguali (es. 3 bicchieri)|How many of the same (e.g. 3 glasses)
Questo cibo è già nei preferiti.|This food is already in your favorites.
Questo cibo è già nei preferiti|This food is already in your favorites
Aggiungi ai miei preferiti|Add to my favorites
Aggiungi bevanda|Add drink
Quantità in ml|Amount in ml
Aggiungi allenamento|Add workout
Aggiungi|Add
Note (esercizi, carichi, sensazioni)|Notes (exercises, loads, how it felt)
Nuovo alimento|New food
Da dove vengono i valori|Where the values come from
Etichetta|Label
Tabella ufficiale|Official table
Stima|Estimate
stima|estimate
Fotografa l'etichetta|Photograph the label
Preferito|Favorite
kcal per 100 g|kcal per 100 g
Grammi di partenza|Starting grams
Salva e continua|Save and continue
verificato: valori bloccati|verified: values locked
Inserimento rapido|Quick entry
Usalo solo quando non puoi pesare, ad esempio al ristorante. Stima per eccesso.|Use it only when you cannot weigh, for example at a restaurant. Round the estimate up.
Descrizione|Description
kcal totali|total kcal
Proteine stimate (g)|Estimated protein (g)
Peso di oggi|Today's weight
Al mattino, a digiuno, dopo il bagno.|In the morning, before eating, after the bathroom.
Peso (kg)|Weight (kg)
Testo letto dall'etichetta|Text read from the label
Per porzione:|Per serving:
Quanti grammi ne mangi?|How many grams do you eat?
Oppure, se preferisci, quante porzioni da|Or, if you prefer, how many servings of
Quante porzioni?|How many servings?
Aggiungi o correggi un alimento|Add or correct a food
Cerca|Search
I miei alimenti|My foods
Piatto composto (es. pasta e zucca)|Composite dish (e.g. pasta and pumpkin)
Piatto composto|Composite dish
Ingrediente|Ingredient
Grammi|Grams
grammi|grams
Oppure cucchiai|Or spoons
Peso di un cucchiaio (g)|Weight of one spoon (g)
Valori|Values
Quantità|Amount
Per pesare solo il cibo: appoggia il piatto vuoto sulla bilancia, premi azzera (tara), poi metti il cibo sul piatto: il peso che legge è quello del cibo, senza piatto e posate. Senza bilancia, un cucchiaio da tavola di zucca cotta pesa circa 15 o 20 grammi. Al ristorante chiedi al cameriere quanti grammi è una porzione: spesso lo sanno o lo pesano.|To weigh only the food: put the empty plate on the scale, press tare, then put the food on it. Without a scale, a tablespoon of cooked pumpkin weighs about 15 to 20 grams. At a restaurant, ask how many grams a portion is.
Correggi i valori del cibo|Correct the food values
Ottimo, la vita bassa è scesa di|Great, your lower waist went down by
Rispetto alla misura precedente la pancia sta cedendo: è il segnale che la dieta sta funzionando.|Compared with the previous measurement your belly is shrinking: the diet is working.
Negli ultimi 7 giorni hai mangiato in media|In the last 7 days you ate on average
Una differenza di un centimetro può dipendere dall'acqua e dall'ora della misura. Misura sempre nello stesso modo, e osserva la tendenza di più settimane.|A one centimetre difference can depend on water and time of day. Always measure the same way and watch the trend over several weeks.
Continua così|Keep it up
Cambia data|Change date
Puoi cambiare ogni ingrediente: grammi, cucchiai o peso del cucchiaio. Se non sai una quantità, lascia vuoto: resta una stima.|You can change each ingredient: grams, spoons or spoon weight. If you do not know an amount, leave it empty: it stays an estimate.
Nome del piatto|Dish name
Carica il piatto salvato con questo nome|Load the saved dish with this name
Aggiungi ingrediente|Add ingredient
Salva il piatto|Save the dish
dell'obiettivo|of goal
kcal al giorno|kcal per day
rispetto alla misura precedente. Controlla cosa è cambiato nella dieta questa settimana.|compared with the previous measurement. Check what changed in your diet this week.
rispetto alla misura precedente. Continua così.|compared with the previous measurement. Keep it up.
servono almeno due misurazioni per vedere l'andamento.|you need at least two measurements to see the trend.
allenamenti a settimana, livello|workouts per week, level
kcal sopra il target, cioè|kcal over target, that is
Le voci più pesanti sono|The heaviest entries are
Pesano soprattutto|The biggest are
sgarri calorici su|calorie slip-ups out of
giorni registrati. Grassi sopra il limite in|logged days. Fat over the limit on
Vengono soprattutto da|They come mostly from
Alcuni valori mancano nel database.|Some values are missing in the database.
Peso al chilo|Weight per kilo
di grasso perso stimato|estimated fat lost
variazione peso reale|actual weight change
kcal sopra il target di oggi.|kcal over today's target.
Dieta|Diet
Misure|Measures
Fumo|Smoking
Profilo|Profile
Segnala un problema: copia la schermata|Report a problem: copy the screen
Chiudi|Close
Lingua|Language
I tuoi dati|Your data
Età|Age
Sesso|Sex
Livello|Level
I tuoi obiettivi giornalieri|Your daily goals
Promemoria giornalieri|Daily reminders
Calorie|Calories
Colazione|Breakfast
Pranzo|Lunch
Cena|Dinner
Spuntino|Snack
a colazione|at breakfast
a pranzo|at lunch
a cena|at dinner
a spuntino|as a snack
colazione|breakfast
pranzo|lunch
cena|dinner
spuntino|snack
Peso e misure (settimanale)|Weight and measurements (weekly)
Controllo acqua|Water check
Chiusura giornata|Close the day
Domenica|Sunday
Lunedì|Monday
Martedì|Tuesday
Mercoledì|Wednesday
Giovedì|Thursday
Venerdì|Friday
Sabato|Saturday
QUESTA SETTIMANA|THIS WEEK
Questa settimana|This week
al giorno sopra il target, in media questa settimana|per day over target, on average this week
al giorno sotto il target, in media questa settimana|per day under target, on average this week
kcal rimanenti|kcal remaining
kcal oltre obiettivo|kcal over goal
kcal assunte|kcal eaten
kcal bruciate|kcal burned
Obiettivo giornaliero:|Daily goal:
Ripartizione impostata:|Set split:
Con quanto previsto|With the forecast
arrivi a|you reach
COSA HAI MANGIATO|WHAT YOU ATE
Cosa hai mangiato oggi|What you ate today
Cosa hai mangiato|What you ate
Previsione della giornata|Day forecast
DA INSERIRE OGGI|TO LOG TODAY
DA INSERIRE IN QUESTO GIORNO|TO LOG ON THIS DAY
DA FARE|TO DO
da fare|to do
Peso e misure della settimana|Weekly weight and measurements
Passi e allenamento (sezione Attività)|Steps and workout (Activity section)
Passi del giorno|Steps today
Chiudi la giornata|Close the day
Ripeti ogni giorno|Repeat daily
Non si ripete più|No longer repeats
Mangiato|Eaten
Non mi piace|I do not like it
Non oggi|Not today
Rigenera|Regenerate
Cancella|Clear
Riduci|Collapse
Mostra tutto|Show all
BEVANDE|DRINKS
ATTIVITÀ|ACTIVITY
Palestra fatta: giorno|Gym done: day
Palestra: nessun giorno ancora segnato|Gym: no day logged yet
Giorno di riposo|Rest day
PESO, MISURE E NOTE|WEIGHT, MEASUREMENTS AND NOTES
Inserisci peso e misure di oggi|Enter today's weight and measurements
Ho inserito tutto: chiudi la giornata|All logged: close the day
Riapri la giornata|Reopen the day
Completo|Complete
GIORNATA IN LINEA|DAY ON TRACK
Giornata in linea|Day on track
Giornata un po' sopra l'obiettivo|Day slightly over goal
Giornata fuori obiettivo|Day off target
Calorie in linea ma grassi troppo alti|Calories on target but fat too high
Rispetto alla settimana scorsa stai mangiando più o meno uguale.|You are eating about the same as last week.
Settimana in linea, senza sgarri calorici.|Week on track, no calorie slip-ups.
NUOVA MISURAZIONE|NEW MEASUREMENT
Una volta a settimana, di lunedì, al mattino, dopo il bagno e prima di mangiare. Lascia vuoto ciò che non misuri.|Once a week, on Monday morning, after the bathroom and before eating. Leave empty what you do not measure.
Salva misurazione|Save measurement
ANDAMENTO|TREND
primo valore|first value
invariato rispetto all'ultima volta|unchanged since last time
dai dati registrati|from logged data
nel periodo|in the period
entro obiettivo|within goal
non disponibile|not available
Hai raggiunto il peso obiettivo. Imposta il ritmo su mantenimento nel profilo.|You reached your goal weight. Set the pace to maintenance in your profile.
Panca piana o piegamenti|Bench press or push-ups
Squat o leg press|Squat or leg press
Rematore con manubrio|Dumbbell row
Affondi alternati|Alternating lunges
Stacco rumeno|Romanian deadlift
Lento avanti con manubri|Dumbbell shoulder press
Lat machine o trazioni assistite|Lat pulldown or assisted pull-ups
Panca piana|Bench press
Rematore|Row
Lento avanti|Shoulder press
Curl bicipiti|Biceps curl
Push down tricipiti|Triceps pushdown
Affondi|Lunges
Polpacci in piedi|Standing calf raises
Parte alta|Upper body
Parte bassa|Lower body
Intervalli|Intervals
Cardio zona 2|Zone 2 cardio
35 a 45 minuti a ritmo in cui riesci ancora a parlare: camminata in salita, bici, ellittica|35 to 45 minutes at a pace where you can still talk: uphill walk, bike, elliptical
Riscaldamento 5 minuti|Warm-up 5 minutes
Defaticamento 5 minuti|Cool-down 5 minutes
8 a 10 ripetizioni da 30 secondi forte e 90 secondi piano|8 to 10 rounds of 30 seconds hard and 90 seconds easy
serie da|sets of
ripetizioni|reps
Mantenimento|Maintenance
Lento, 250 g a settimana|Slow, 250 g per week
Consigliato, 500 g a settimana|Recommended, 500 g per week
Veloce, 750 g a settimana|Fast, 750 g per week
Sedentaria, lavoro alla scrivania|Sedentary, desk job
Leggera, spesso in piedi|Light, often standing
Moderata, lavoro in movimento|Moderate, active job
Alta, lavoro fisico|High, physical job
Principiante|Beginner
Intermedio|Intermediate
Inizia|Start
Macro del medico|Doctor macros
Macro medico annullati: si usano i calcoli dell'app|Doctor macros cleared: using the app's calculation
Proteine confermate dal medico (grammi al giorno), vuoto per annullare:|Protein confirmed by your doctor (grams per day), empty to cancel:
Carboidrati confermati dal medico (grammi al giorno):|Carbs confirmed by your doctor (grams per day):
Grassi confermati dal medico (grammi al giorno):|Fat confirmed by your doctor (grams per day):
Target calorie confermato dal medico (kcal):|Calorie target confirmed by your doctor (kcal):
Backup da fare: ultimo file|Backup due: last file
Esporta backup.|Export backup.
Esporta backup|Export backup
Importa backup|Import backup
Dati e backup|Data and backup
Elimina|Delete
Giorno precedente|Previous day
Giorno successivo|Next day
Calorie giornaliere|Daily calories
Togli|Remove
per esempio 150|for example 150
Scrivi il secondo cibo e scegli dall'elenco|Type the second food and pick from the list
Scrivi un cibo e scegli dall'elenco|Type a food and pick from the list
Scrivi un cibo|Type a food
Il tuo nome|Your name
Rimuovi|Remove
Sposta su|Move up
Sposta giù|Move down
Togli questa riga|Remove this row
Modifica preferiti|Edit favorites
Aggiungi un cibo|Add a food
Cerca: pasta, pollo, mela|Search: pasta, chicken, apple
Scheda ottobre|October plan
Incolla qui il riepilogo|Paste the summary here
Incolla qui la lista|Paste the list here
Incolla qui|Paste here
Pranzo al ristorante|Restaurant lunch
Es. fiocchi|E.g. flakes
es.|e.g.
Zucca|Pumpkin
Pasta e zucca|Pasta and pumpkin
Nuova versione disponibile: tocca per aggiornare|New version available: tap to update
Schermata copiata|Screen copied
Copia non riuscita: seleziona il testo a mano|Copy failed: select the text by hand
Leggo l'etichetta...|Reading the label...
(nessun testo riconosciuto)|(no text recognised)
Non ho riconosciuto i valori: controlla il testo letto e inseriscili a mano|Values not recognised: check the text and enter them by hand
Controlla i valori letti prima di salvare|Check the values before saving
Non riesco a leggere l'etichetta: prova con più luce o inserisci i valori a mano|Cannot read the label: try more light or enter the values by hand
Leggo il codice dalla foto...|Reading the code from the photo...
Non riesco a leggere il codice dalla foto. Riprova più vicino e dritto, oppure scrivi le cifre a mano.|Cannot read the code from the photo. Try closer and straight, or type the digits.
Fotocamera non disponibile. Scrivi il codice a mano qui sotto.|Camera not available. Type the code below.
Codice non valido|Invalid code
Quanto ne mangi adesso (grammi del piatto)|How much you are eating now (grams of the dish)
Quantità in grammi|Amount in grams
Valori dall'etichetta del prodotto|Values from the product label
Stima, non verificata|Estimate, not verified
Inserisci la quantità|Enter the amount
Aggiunto ai preferiti|Added to favorites
Aggiunto|Added
Stima inserita dall'utente|Estimate entered by the user
Nome e kcal sono obbligatori|Name and kcal are required
Nome e calorie sono obbligatori|Name and calories are required
Scegli da dove vengono i valori|Choose where the values come from
Inserisci le calorie|Enter the calories
Non lo ripropongo per oggi|Will not suggest it again today
Scegli prima il pasto: colazione, pranzo, spuntino o cena|Choose the meal first: breakfast, lunch, snack or dinner
Scegli un cibo dall'elenco di ricerca, senza scrivere il nome a mano|Pick a food from the search list
Questo cibo non e nella previsione di oggi.|This food is not in today's forecast.
Bloccato per oggi.|Locked for today.
Questo alimento non è nel database: inseriscilo e poi segnalo come mangiato|This food is not in the database: add it and then mark it as eaten
Nessun piatto salvato con questo nome|No saved dish with this name
Piatto salvato senza elenco ingredienti: l'ingrediente che aggiungi si somma al totale|Dish saved without ingredient list: the ingredient you add is summed to the total
Piatto caricato: aggiungi l'ingrediente nuovo e salva|Dish loaded: add the new ingredient and save
Scrivi il nome e almeno un ingrediente|Type the name and at least one ingredient
Serve almeno un ingrediente con il peso|At least one ingredient with weight is needed
Previsione aggiornata|Forecast updated
Cosa vuoi discutere con il dietologo?|What do you want to discuss with your dietitian?
Inserisci i grammi|Enter the grams
Grammi aggiornati|Grams updated
Tolto dai preferiti|Removed from favorites
Previsione rigenerata|Forecast regenerated
Non trovo una cena abituale nei giorni passati|No usual dinner found in past days
Nessun cibo abituale da aggiungere|No usual food to add
Cancellare tutta la previsione di oggi?|Clear today's whole forecast?
Previsione cancellata|Forecast cleared
Spostare la previsione tra i cibi mangiati di oggi?|Move the forecast to today's eaten foods?
Inserisci la data|Enter the date
Inserisci almeno un valore|Enter at least one value
Peso non valido|Invalid weight
Misurazione salvata|Measurement saved
Misure caricate|Measurements loaded
Eliminare questa misurazione?|Delete this measurement?
alimento aggiornato|food updated
alimenti aggiornati|foods updated
Già nei preferiti|Already in favorites
Non puoi scegliere una data futura|You cannot pick a future date
Modifiche salvate|Changes saved
Scegli un giorno diverso da quello aperto|Choose a day other than the open one
Scegli una data|Choose a date
Non riconosco alimenti: scrivi il nome con i grammi, per esempio Pasta, 80 g|No food recognised: type the name with grams, for example Pasta, 80 g
Nessuna riga valida, controlla il formato|No valid line, check the format
Incolla almeno una riga|Paste at least one line
Righe non lette:|Lines not read:
Copiato da ieri|Copied from yesterday
Si inserirà da solo ogni giorno|It will be added automatically every day
Camminata in salita|Uphill walk
Corsa leggera|Light run
Camminata veloce|Brisk walk
Bicicletta moderata|Moderate cycling
Pesi moderato|Moderate weights
Nuoto moderato|Moderate swimming
Scrivi almeno un giorno con gli esercizi, per esempio: Giorno A|Write at least one day with exercises, for example: Day A
Scheda salvata|Plan saved
Scheda copiata|Plan copied
Inserisci la durata|Enter the duration
Nessuna riga valida: scrivi i minuti, per esempio 60 minuti|No valid line: write the minutes, for example 60 minutes
Allenamento registrato|Workout logged
Peso salvato|Weight saved
Non hai inserito nessun alimento. Chiudere comunque la giornata?|You logged no food. Close the day anyway?
Giornata chiusa|Day closed
Report copiato|Report copied
Cancellare tutti i dati? Operazione irreversibile.|Delete all data? This cannot be undone.
Sei sicuro?|Are you sure?
Sostituire i dati attuali con il backup?|Replace current data with the backup?
Backup importato|Backup imported
File di backup non valido|Invalid backup file
Profilo salvato|Profile saved
Hai dimenticato di registrare qualcosa? Aggiungilo qui con l'ora in cui è successo.|Forgot to log something? Add it here with the time it happened.
Ho fumato|I smoked
Ho fatto un'azione|I did an action
Da classificare|Unclassified
Gruppi di attività|Activity groups
Salva gruppo|Save group
Per attività|By activity
Nessuna attività in questo periodo.|No activity in this period.
Per giorno|By day
Nessuna voce in questo periodo.|No entries in this period.
Riepilogo di oggi|Today's summary
Totale|Total
Chiudi l'elenco|Close the list
Fatto|Done
Nuova azione:|New action:
Registra|Log
Cosa stai facendo al posto di fumare?|What are you doing instead of smoking?
Interrompi|Stop
Sigarette di oggi|Today's cigarettes
Ho appena acceso la sigaretta|I just lit a cigarette
Hai resistito|You resisted
Quanti minuti riesci ad aspettare?|How many minutes can you wait?
Scorri la rotella fino al numero che vuoi.|Scroll the wheel to the number you want.
La faccio|I will do it
Un'altra|Another one
Cronometro|Stopwatch
Il tuo motivo:|Your reason:
Ce l'ho fatta|I made it
7 giorni|7 days
Questo mese|This month
Quest'anno|This year
Tutto|All
In totale|In total
In questo periodo|In this period
Cosa senti adesso|What you feel now
Nota cosa stai pensando e sentendo, senza giudicarlo. Dai un nome a quello che c'è.|Notice what you are thinking and feeling without judging it. Name what is there.
Concentrati sul respiro|Focus on your breath
Porta l'attenzione al respiro che entra ed esce. Seguilo per tutto il minuto.|Bring your attention to the breath going in and out. Follow it for the whole minute.
Allarga l'attenzione|Widen your attention
Senti il corpo nella sua interezza, le mani, i piedi, le spalle. Poi torna alla giornata.|Feel your whole body, hands, feet, shoulders. Then return to your day.
Cosa stai facendo?|What are you doing?
`;
const norm = (s) => s.replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
const esatte = new Map(), parti = [];
VOCI.split("\n").forEach((r) => { const i = r.indexOf("|"); if (i < 0) return; const it = norm(r.slice(0, i)), en = r.slice(i + 1); esatte.set(it, en); if (/ /.test(it) || /[:?.]$/.test(it)) parti.push([it, en]); });
parti.sort((a, b) => b[0].length - a[0].length);
const esc2 = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const regole = parti.map(([it, en]) => [new RegExp("(?<![A-Za-zÀ-ÿ])" + esc2(it) + "(?![A-Za-zÀ-ÿ])", "g"), en]);
regole.unshift([/Profilo, Esporta backup\./g, "Profile, Export backup."], [/al giorno (sotto|sopra) il target/g, (m, v) => "per day " + (v === "sotto" ? "under" : "over") + " target"], [/% dell'obiettivo/g, "% of goal"], [/ultimo file mai\b/g, "last file never"]);
// pezzi con numeri in mezzo
regole.push(
  [/\bP (\d+) C (\d+) G (\d+)/g, "P $1 C $2 F $3"],
  [/^(Colazione|Pranzo|Spuntino|Cena), /, (m, p) => esatte.get(p) + ", "],
  [/(\d+) giorni\b/g, "$1 days"], [/(\d+) giorno\b/g, "$1 day"], [/(\d+) minuti\b/g, "$1 minutes"],
  [/(\d+) di (\d+) g\b/g, "$1 of $2 g"], [/(\d[\d.,]*) di (\d)/g, "$1 of $2"], [/\bgiorno ([A-E])\b/g, "day $1"], [/^Giorno (\d)/, "Day $1"], [/\b(gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre) (\d{4})/g, (m, a, y) => ({gennaio:"January",febbraio:"February",marzo:"March",aprile:"April",maggio:"May",giugno:"June",luglio:"July",agosto:"August",settembre:"September",ottobre:"October",novembre:"November",dicembre:"December"}[a]) + " " + y], [/(\d+) a (\d+) (reps|ripetizioni)/g, "$1 to $2 reps"]
);
// tutti i nomi dei cibi dell'archivio, i piu lunghi per primi
let reCibi = null;
function cibi() {
  if (reCibi) return reCibi;
  const nomi = [];
  try { allFoods().forEach((f) => nomi.push(norm(String(f.name)))); } catch (e) { return /(?!)/g; }
  nomi.push("Albume", "Pane", "Pasta", "Insalata", "Olio di oliva");
  const u = [...new Set(nomi)].sort((a, b) => b.length - a.length);
  reCibi = new RegExp("(?<![A-Za-zÀ-ÿ])(?:" + u.map(esc2).join("|") + ")(?![A-Za-zÀ-ÿ])", "g");
  return reCibi;
}
function traduci(s) {
  const t = norm(s);
  if (!t) return s;
  let out = esatte.get(t);
  if (out === undefined) { out = t.replace(cibi(), (m) => window.nomeInglese(m)); regole.forEach(([re, en]) => { out = out.replace(re, en); }); }
  return out === t ? s : s.match(/^\s*/)[0] + out + s.match(/\s*$/)[0];
}
window.traduciInglese = traduci;
const originali = new WeakMap(); // testo italiano, per tornare indietro se si cambia lingua
const inglese = () => { try { return S.lang === "en"; } catch (e) { return false; } };
const ATTR = ["placeholder", "aria-label", "title"];
function testo(n) {
  if (n.parentElement && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentElement.tagName)) return;
  const o = originali.get(n);
  if (!inglese()) { if (o && n.nodeValue === o.en) n.nodeValue = o.it; return; }
  if (o && o.en === n.nodeValue) return;
  const en = traduci(n.nodeValue);
  if (en === n.nodeValue) return;
  const p = n.parentElement;
  if (p && p.tagName === "OPTION" && !p.hasAttribute("value")) p.setAttribute("value", n.nodeValue);
  originali.set(n, { it: n.nodeValue, en });
  n.nodeValue = en;
}
function attributi(el) {
  if (!inglese()) return;
  ATTR.forEach((a) => { const v = el.getAttribute(a); if (v) { const en = traduci(v); if (en !== v) el.setAttribute(a, en); } });
}
function albero(nodo) {
  if (nodo.nodeType === 3) return testo(nodo);
  if (nodo.nodeType !== 1) return;
  attributi(nodo);
  const w = document.createTreeWalker(nodo, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeType === 3 ? testo(n) : attributi(n);
}
new MutationObserver((lista) => lista.forEach((m) => {
  if (m.type === "childList") m.addedNodes.forEach(albero);
  else if (m.type === "characterData") testo(m.target);
  else attributi(m.target);
})).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
// i testi fissi della pagina non vengono ridisegnati: si controllano anche al cambio lingua
document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest('[data-act^="lang-"]')) setTimeout(() => albero(document.body), 0); });
albero(document.body);
["confirm", "prompt", "alert"].forEach((f) => { const v = window[f].bind(window); window[f] = (m, ...r) => v(inglese() ? traduci(String(m)) : m, ...r); });
})();
