/* ThaiPath v2 — offline Thai course (EN / TL) + online AI conversation. Plain JS, no dependencies. */
{
'use strict';

// ---------- i18n ----------
const T = {
  en: {
    learn:'Learn', talk:'Talk', review:'Review', script:'Script', words:'Words', progress:'Progress', prefs:'Settings',
    level:'Level', unit:'Unit', units:'units', wordsN:'words', sentencesN:'sentences',
    continue:'Continue', start:'Start', startHere:'Start here', notes:'Lesson', vocab:'Vocabulary', sentences:'Sentences',
    practice:'Practice', quiz:'Take the quiz', best:'best', tapReveal:'show',
    lockedMsg:'Pass the previous unit’s quiz with 80% to open this one, or test out of the level.',
    levelTest:'Already know this level?', levelTestDesc:'Score 85% on a 20-question test to skip it.', levelTestLocked:'Finish the previous level to unlock its test.', takeTest:'Take the level test',
    check:'Check', next:'Continue', correct:'Correct', incorrect:'Not quite', answerWas:'Answer:',
    qTh2m:'What does this mean?', qM2th:'Which is the Thai for', qListen:'Listen, then choose what you hear', qTone:'Which tone is this?', qCls:'Which class is this consonant?', qOrder:'Put the words in order', qMatch:'Match the pairs', qRule:'Work out the tone', tapPlay:'Tap to play again',
    tone_mid:'Mid', tone_low:'Low', tone_falling:'Falling', tone_high:'High', tone_rising:'Rising',
    cls_M:'Mid class', cls_H:'High class', cls_L:'Low class',
    live:'Live syllable: long vowel, or ends in m, n, ng, y, w', deadShort:'Dead syllable with a short vowel', deadLong:'Dead syllable with a long vowel', noMark:'No tone mark', markLbl:'Tone mark',
    passed:'Passed. The next unit is open.', practiceDone:'Practice done. These words are now in your review deck.', failed:'You need {p}% to pass. Read the lesson again, then retry.', testPassed:'Level unlocked.',
    tryAgain:'Try again', backUnit:'Back to the lesson', nextUnit:'Next unit', home:'Home', drills:'Drills',
    due:'cards to review', reviewNow:'Review now', noDue:'Nothing to review right now.', reviewExtra:'Practise anyway', deckEmpty:'Your deck is empty. Finish a practice or quiz to add words.',
    showAnswer:'Show answer', again:'Again', hard:'Hard', good:'Good', easy:'Easy', reviewDone:'Review finished', inDeck:'in deck', mastered:'mastered', boxes:'Cards by memory strength',
    searchPh:'Search in Thai, English or romanization', results:'results',
    streak:'day streak', streakS:'days', wordsLearned:'words in deck', accuracy:'accuracy', unitsDone:'units done', today:'answers today', seeProgress:'Progress', last28:'Last 4 weeks',
    teachLang:'Teaching language', langEn:'English', langTl:'Filipino', langBoth:'Both',
    roman:'Romanization', roman_auto:'Auto: shown in Levels 1–2, then tap to show', roman_always:'Always show', roman_hidden:'Hide until tapped',
    speed:'Speech speed', testVoice:'Test the Thai voice', voiceOk:'Thai voice found:', voiceNone:'No Thai voice on this device yet.',
    voiceHelp:'iPhone/iPad: Settings › Accessibility › Spoken Content › Voices › Thai › download “Kanya”. Android: Settings › Languages › Text-to-speech › Google › Install voice data › Thai.',
    unlockAll:'Open all units (for teachers and review)', sync:'Move progress to another device', syncHelp:'Copy the code here, then paste it into Import on the other device.',
    exportBtn:'Copy progress code', importBtn:'Import', importPh:'Paste a progress code', imported:'Progress imported', badCode:'That code isn’t valid. Copy it again and paste the whole thing.', copied:'Copied', reset:'Delete all progress', resetConfirm:'Delete all progress on this device? Tap again to confirm.',
    welcome:'Learn Thai, one sound at a time', welcomeSub:'From your first สวัสดี to reading the news. Lessons work offline; conversation practice runs in Claude.', chooseLang:'Explain lessons in',
    readTl:'Basahin sa Filipino', readEn:'Read in English', consonants:'Consonants', vowels:'Vowels', toneRules:'Tone rules',
    clsDrill:'Consonant classes', ruleDrill:'Tone rules', drillDesc:'10 quick questions',
    rulesIntro:'A syllable’s tone comes from three things: the class of its first consonant, whether it is live or dead, and its tone mark.', liveH:'Live', deadSH:'Dead, short', deadLH:'Dead, long', examples:'Tap to hear',
    yourPath:'Your path', wordToday:'From your current unit', toneKey:'Colours show the tone of each syllable',
    install:'Install on your device', installText:'iPhone/iPad in Safari: Share › Add to Home Screen. Android in Chrome: menu › Install app.',
    // talk
    talkTitle:'Talk with Ploy', talkSub:'Ploy is a friendly Bangkok local. She speaks at your level, corrects you gently and suggests what to say next. Chat or speak.',
    pickScene:'Choose a situation', typeHere:'Type in Thai or English', send:'Send', showMeaning:'Meaning', listen:'Listen',
    tryThis:'More natural:', looksGood:'Natural Thai. Nice.', newTopic:'New situation', thinking:'Ploy is typing',
    aiOff:'Conversation needs internet and an AI connection', aiOffText:'Add an Anthropic API key in Settings › AI conversation. Lessons, review and the dictionary keep working offline.', openPrefs:'Open settings',
    aiErr:'Ploy didn’t answer. Check your connection, then send again.', aiBusy:'Too many messages at once. Wait a moment, then send again.',
    aiSec:'AI conversation', aiKey:'Anthropic API key', aiKeyHelp:'Stored only on this device and sent only to Anthropic. Create one at console.anthropic.com.', aiVia:'Connected through Claude', aiNone:'Not connected', save:'Save', saved:'Saved',
    levelNow:'Speaking at level {n}',
    inClaudeT:'Talk with Ploy opens in Claude', inClaudeP:'Conversation practice runs through your Claude account, so it opens in the Claude app or claude.ai. It needs internet. Lessons, review and the word list here work offline.', openClaude:'Open Talk in Claude',
    panelT:'Talk with Ploy opens in a Claude panel', panelP:'It slides up inside ThaiPath and uses your Claude account. Sign in to Claude once in the panel; tap ✕ to come back to your lessons. Needs internet.', openClaude2:'Open Talk',
    accent:'Theme colour', ac_tea:'Thai tea', ac_lotus:'Lotus', ac_pandan:'Pandan', ac_elephant:'Elephant blue', ac_indigo:'Royal indigo', ac_mango:'Mango', ac_tamarind:'Tamarind', ac_orchid:'Orchid',
    aiNoView:'Ploy can’t reach Claude in this view', aiHowTo:'Open the ThaiPath link inside claude.ai or the Claude app while you’re signed in to your own Claude account, then allow ThaiPath to use Claude when asked. Ploy uses the viewer’s own Claude account.',
    aiNotGranted:'ThaiPath wasn’t allowed to use Claude', aiDisabled:'Claude isn’t available for this account', aiSignIn:'Your Claude sign-in has expired. Sign in again, then reload.', aiLimit:'You’ve reached your Claude usage limit for now. Try again later.',
    aiOffline:'Talk needs internet. Connect, then send again. Lessons still work offline.', aiDaily:'Ploy has reached today’s free limit. Try again later or tomorrow.', aiServer:'Connected through the ThaiPath server (Google Gemini). Needs internet.',
    connecting:'Connecting to Claude…', connectingP:'This takes a few seconds.',
    bkTitle:'Backup and restore', bkLast:'Last backup', bkNever:'No backups yet', bkFileLast:'Last saved to a file', bkFileNever:'Never. Save a backup file to keep your progress if you uninstall the app or change phones.',
    bkNow:'Back up now', bkFile:'Save backup file', bkOpen:'Restore from file', bkAuto:'Automatic backups: daily, and after every passed quiz or level test',
    bkSnaps:'Backups on this device', bkSnapsNote:'Kept on this phone only. The newest 20 are kept.', bkRestore:'Restore', bkSure:'Replace your current progress with this backup?', bkYes:'Yes, restore', bkCancel:'Cancel',
    bkMore:'Show all {n}', bkLog:'Backup log', bkLogEmpty:'Nothing logged yet.', bkCode:'Copy progress as a text code', bkCodeHelp:'Paste the code into Import on another device.',
    bkDone:'Backup saved', bkRestored:'Progress restored', bkFileSaved:'Backup file saved', bkFileFail:'Backup file wasn’t saved. Try again, or copy the text code instead.', bkBadFile:'That file isn’t a ThaiPath backup. Choose a file named ThaiPath-backup-….json.',
    bkFull:'Backup failed: this device’s storage for the app is full. Save a backup file instead.',
    r_daily:'Automatic daily backup', r_quiz:'Automatic backup after a passed quiz', r_test:'Automatic backup after a passed level test', r_manual:'Manual backup', r_before_restore:'Safety backup before restoring', r_before_import:'Safety backup before importing', r_before_reset:'Safety backup before deleting progress',
    e_restore:'Restored progress from the backup of {d}', e_file:'Saved backup file {f}', e_filefail:'Backup file not saved', e_importfile:'Imported progress from file {f}', e_importcode:'Imported progress from a text code', e_reset:'Deleted all progress', e_fail:'Backup failed: storage full',
    sumWords:'{w} words', sumUnits:'{u} units done',
    chatMode:'Chat', voiceMode:'Voice', tapSpeak:'Tap the mic and speak', listening:'Listening… tap to send', speaking:'Ploy is speaking. Tap to interrupt',
    handsFree:'Hands-free: listen again after Ploy speaks', handsFreeShort:'Hands-free', speakIn:'I’ll speak', noMic:'Voice input isn’t available in this view. It works in the installed app: Chrome on Android, Safari on iPhone and iPad, or Chrome on a computer.',
    micDenied:'Microphone access was refused. Allow it in your browser or phone settings, then tap the mic again.', notHeard:'Didn’t catch that. Tap the mic and try again.', dictate:'Speak instead of typing',
    langZh:'简体中文', langZht:'繁體中文', langJa:'日本語', vocabTab:'Vocabulary',
    about:'About', aboutApp:'About ThaiPath', version:'Version', build:'build', creator:'Created by', course:'Course', courseStat:'{l} levels, {u} units, {w} words, {p} phrases', langsLbl:'Teaching languages', platforms:'Works on', offlineNote:'Lessons, review and the word list work offline. Talk with Ploy needs internet.', rights:'All rights reserved.',
    rvAsk:'Do you remember what it means?', rvRate:'How well did you know it?', rForgot:'Forgot', rHard:'Hard', rGood:'Got it', rEasy:'Easy', rNow:'soon', day1:'1 day', daysN:'{n} days', month1:'1 month', monthsN:'{n} months', rvTipT:'How Review works', rvTip:'Words you practise come back just before you would forget them. Look at the Thai, try to recall the meaning, tap Show answer, then rate yourself honestly. The better you know a word, the longer until you see it again.', rvTipOk:'OK, got it',
    writeT:'Practise writing', clear:'Clear', done:'Done', guide:'Show the grey guide letter', accuracyL:'Accuracy', timeL:'Time', bestL:'Best', newBest:'New best!', trHelp:'Trace the letter with your finger. Thai letters usually start at the little circle (the head). Neater and faster scores higher.', trMore:'Trace the whole letter, then tap Done.', trGreat:'Beautiful writing!', trGood:'Nice! Try a little neater or a little faster.', trKeep:'Keep practising. Follow the grey letter closely.',
    showMe:'Show me', trHelpArrows:'Start at the green dot (the head) and follow the arrows. Tap Show me to watch it written. Neater and faster scores higher.',
    tradT:'Traditional', handT:'Handwriting', tradD:'Printed letter', handD:'With arrows', soon:'coming soon',
    nextLetter:'Next letter', prevLetter:'Previous letter', trNeedBoth:'Pass both Traditional and Handwriting to earn the letter\'s stars and open the next letter.', trNow:'Now try {m}', trMessy:'Too much extra ink. Trace along the letter instead of shading it.', trOrder:'Follow the arrows in order, starting at the green dot.',
    aiUpdate:'Talk needs the latest version of ThaiPath. Update the app, then try again.',
    talkNoteT:'Before you start', talkNote:'Talk sends your messages to the ThaiPath server and to Google\u2019s Gemini AI, which writes Ploy\u2019s replies. Google may use them to improve its products, and its reviewers may read them, so don\u2019t share personal details. Talk is for users aged 18 and over.', talkOk:'I\u2019m 18 or older and I understand', talkFoot:'Ploy\u2019s replies are written by Google Gemini. Don\u2019t share personal details.', privacyL:'Privacy policy',
    hint:'Hint', combo:'{n} in a row!', points:'points', bestStreak:'best streak', toWork:'Words to work on', practiseMistakes:'Practise my mistakes ({n})', noMistakes:'No mistakes. Excellent!', qGap:'Choose the missing word', qLorder:'Listen, then build the sentence', sfx:'Quiz sounds', mistakesDone:'Mistakes practised. Well done.', soundOn:'Sound on', soundOff:'Sound off',
    phrases:'Phrases', phrasesN:'phrases', allTopics:'All', phrasesSub:'Everyday Thai for travel and daily life. Tap any phrase to hear it.', fromPhrasebook:'Phrasebook',
    pt_greet:'Greetings & manners', pt_chat:'Small talk', pt_food:'Eating out', pt_shop:'Shopping', pt_travel:'Getting around', pt_hotel:'Hotels', pt_time:'Time & plans', pt_help:'Emergencies', pt_feel:'Feelings & reactions', pt_work:'At work', pt_phone:'Phone & internet', pt_love:'Friends & dating'
  },
  tl: {
    learn:'Aral', talk:'Usap', review:'Repaso', script:'Sulat', words:'Salita', progress:'Progreso', prefs:'Settings',
    level:'Antas', unit:'Yunit', units:'yunit', wordsN:'salita', sentencesN:'pangungusap',
    continue:'Ituloy', start:'Simulan', startHere:'Magsimula rito', notes:'Aralin', vocab:'Bokabularyo', sentences:'Mga pangungusap',
    practice:'Magsanay', quiz:'Kumuha ng pagsusulit', best:'pinakamataas', tapReveal:'ipakita',
    lockedMsg:'Pumasa nang 80% sa pagsusulit ng naunang yunit para mabuksan ito, o kumuha ng level test.',
    levelTest:'Alam mo na ba ang antas na ito?', levelTestDesc:'Kumuha ng 85% sa 20 tanong para laktawan ito.', levelTestLocked:'Tapusin muna ang naunang antas para mabuksan ang test nito.', takeTest:'Kumuha ng level test',
    check:'Suriin', next:'Ituloy', correct:'Tama', incorrect:'Hindi pa tama', answerWas:'Sagot:',
    qTh2m:'Ano ang ibig sabihin nito?', qM2th:'Alin ang Thai para sa', qListen:'Makinig, tapos piliin ang narinig mo', qTone:'Anong tono ito?', qCls:'Anong klase ang katinig na ito?', qOrder:'Ayusin ang mga salita', qMatch:'Pagtapatin', qRule:'Alamin ang tono', tapPlay:'Pindutin para marinig ulit',
    tone_mid:'Mid (gitna)', tone_low:'Low (mababa)', tone_falling:'Falling (pababa)', tone_high:'High (mataas)', tone_rising:'Rising (pataas)',
    cls_M:'Gitnang klase', cls_H:'Mataas na klase', cls_L:'Mababang klase',
    live:'Buhay na pantig: mahabang patinig, o nagtatapos sa m, n, ng, y, w', deadShort:'Patay na pantig, maikling patinig', deadLong:'Patay na pantig, mahabang patinig', noMark:'Walang tone mark', markLbl:'Tone mark',
    passed:'Pasado. Bukas na ang susunod na yunit.', practiceDone:'Tapos ang pagsasanay. Nasa repaso mo na ang mga salitang ito.', failed:'Kailangan ng {p}% para pumasa. Basahin ulit ang aralin, tapos subukan muli.', testPassed:'Bukas na ang antas.',
    tryAgain:'Subukan muli', backUnit:'Bumalik sa aralin', nextUnit:'Susunod na yunit', home:'Home', drills:'Drill',
    due:'kard na irerepaso', reviewNow:'Magrepaso', noDue:'Wala pang irerepaso.', reviewExtra:'Magsanay pa rin', deckEmpty:'Wala pang laman ang deck mo. Tapusin ang isang pagsasanay o pagsusulit para madagdagan.',
    showAnswer:'Ipakita ang sagot', again:'Ulitin', hard:'Mahirap', good:'Ayos', easy:'Madali', reviewDone:'Tapos ang repaso', inDeck:'sa deck', mastered:'kabisado', boxes:'Mga kard ayon sa tibay ng alaala',
    searchPh:'Maghanap sa Thai, Filipino o romanisasyon', results:'resulta',
    streak:'araw na sunod-sunod', streakS:'araw', wordsLearned:'salita sa deck', accuracy:'katumpakan', unitsDone:'tapos na yunit', today:'sagot ngayon', seeProgress:'Progreso', last28:'Huling 4 na linggo',
    teachLang:'Wika ng pagtuturo', langEn:'English', langTl:'Filipino', langBoth:'Pareho',
    roman:'Romanisasyon', roman_auto:'Auto: makikita sa Antas 1–2, tapos pindutin para makita', roman_always:'Laging ipakita', roman_hidden:'Itago hanggang pindutin',
    speed:'Bilis ng boses', testVoice:'Subukan ang boses na Thai', voiceOk:'May boses na Thai:', voiceNone:'Wala pang boses na Thai sa device na ito.',
    voiceHelp:'iPhone/iPad: Settings › Accessibility › Spoken Content › Voices › Thai › i-download ang “Kanya”. Android: Settings › Languages › Text-to-speech › Google › Install voice data › Thai.',
    unlockAll:'Buksan lahat ng yunit (para sa guro at repaso)', sync:'Ilipat ang progreso sa ibang device', syncHelp:'Kopyahin ang code dito, tapos i-paste sa Import sa kabilang device.',
    exportBtn:'Kopyahin ang progress code', importBtn:'I-import', importPh:'I-paste ang progress code', imported:'Na-import ang progreso', badCode:'Hindi tama ang code. Kopyahin ulit at i-paste nang buo.', copied:'Nakopya', reset:'Burahin lahat ng progreso', resetConfirm:'Burahin lahat ng progreso sa device na ito? Pindutin ulit para kumpirmahin.',
    welcome:'Matuto ng Thai, isang tunog sa bawat hakbang', welcomeSub:'Mula sa unang สวัสดี hanggang sa pagbabasa ng balita. Gumagana offline ang mga aralin; kailangan ng internet ang pakikipag-usap.', chooseLang:'Ipaliwanag ang aralin sa',
    readTl:'Basahin sa Filipino', readEn:'Read in English', consonants:'Katinig', vowels:'Patinig', toneRules:'Tuntunin ng tono',
    clsDrill:'Klase ng katinig', ruleDrill:'Tuntunin ng tono', drillDesc:'10 mabilis na tanong',
    rulesIntro:'Ang tono ng pantig ay galing sa tatlong bagay: ang klase ng unang katinig, kung buhay o patay ito, at ang tone mark.', liveH:'Buhay', deadSH:'Patay, maikli', deadLH:'Patay, mahaba', examples:'Pindutin para marinig',
    yourPath:'Ang landas mo', wordToday:'Mula sa kasalukuyang yunit', toneKey:'Ipinapakita ng kulay ang tono ng bawat pantig',
    install:'I-install sa device', installText:'iPhone/iPad sa Safari: Share › Add to Home Screen. Android sa Chrome: menu › Install app.',
    talkTitle:'Makipag-usap kay Ploy', talkSub:'Si Ploy ay magiliw na taga-Bangkok. Nagsasalita siya ayon sa antas mo, itinatama ka nang malumanay, at nagmumungkahi ng susunod mong sasabihin. Mag-chat o magsalita.',
    pickScene:'Pumili ng sitwasyon', typeHere:'Mag-type sa Thai o Ingles', send:'Ipadala', showMeaning:'Kahulugan', listen:'Pakinggan',
    tryThis:'Mas natural:', looksGood:'Natural na Thai. Galing.', newTopic:'Bagong sitwasyon', thinking:'Nagta-type si Ploy',
    aiOff:'Kailangan ng internet at AI connection para makipag-usap', aiOffText:'Maglagay ng Anthropic API key sa Settings › AI conversation. Gumagana pa rin offline ang aralin, repaso at diksiyonaryo.', openPrefs:'Buksan ang settings',
    aiErr:'Hindi sumagot si Ploy. Tingnan ang koneksyon, tapos ipadala ulit.', aiBusy:'Masyadong maraming mensahe. Maghintay sandali, tapos ipadala ulit.',
    aiSec:'AI conversation', aiKey:'Anthropic API key', aiKeyHelp:'Sa device na ito lang nakatago at sa Anthropic lang ipinapadala. Gumawa nito sa console.anthropic.com.', aiVia:'Konektado sa pamamagitan ng Claude', aiNone:'Hindi konektado', save:'I-save', saved:'Na-save',
    levelNow:'Nagsasalita sa antas {n}',
    inClaudeT:'Bubukas sa Claude ang pakikipag-usap kay Ploy', inClaudeP:'Gumagamit ng Claude account mo ang pagsasanay sa pakikipag-usap, kaya bubukas ito sa Claude app o claude.ai. Kailangan ng internet. Gumagana offline dito ang mga aralin, repaso at listahan ng salita.', openClaude:'Buksan ang Talk sa Claude',
    panelT:'Bubukas si Ploy sa Claude panel', panelP:'Lilitaw ito sa loob ng ThaiPath at gagamitin ang Claude account mo. Mag-sign in sa Claude nang isang beses sa panel; pindutin ang ✕ para bumalik sa mga aralin. Kailangan ng internet.', openClaude2:'Buksan ang Talk',
    accent:'Kulay ng tema', ac_tea:'Thai tea', ac_lotus:'Lotus', ac_pandan:'Pandan', ac_elephant:'Asul ng elepante', ac_indigo:'Royal indigo', ac_mango:'Mangga', ac_tamarind:'Sampalok', ac_orchid:'Orkidyas',
    aiNoView:'Hindi maabot ni Ploy ang Claude dito', aiHowTo:'Buksan ang ThaiPath link sa loob ng claude.ai o ng Claude app habang naka-sign in sa sarili mong Claude account, tapos payagan ang ThaiPath na gamitin ang Claude kapag tinanong. Ginagamit ni Ploy ang Claude account ng tumitingin.',
    aiNotGranted:'Hindi pinayagan ang ThaiPath na gamitin ang Claude', aiDisabled:'Hindi available ang Claude sa account na ito', aiSignIn:'Nag-expire ang sign-in mo sa Claude. Mag-sign in ulit, tapos i-reload.', aiLimit:'Naabot mo na ang limit ng paggamit ng Claude sa ngayon. Subukan ulit mamaya.',
    aiOffline:'Kailangan ng internet ang Talk. Kumonekta, tapos ipadala ulit. Gumagana pa rin offline ang mga aralin.', aiDaily:'Naabot na ni Ploy ang libreng limit ngayong araw. Subukan ulit mamaya o bukas.', aiServer:'Konektado sa ThaiPath server (Google Gemini). Kailangan ng internet.',
    connecting:'Kumokonekta sa Claude…', connectingP:'Ilang segundo lang ito.',
    bkTitle:'Backup at restore', bkLast:'Huling backup', bkNever:'Wala pang backup', bkFileLast:'Huling na-save sa file', bkFileNever:'Hindi pa. Mag-save ng backup file para hindi mawala ang progreso kapag in-uninstall ang app o nagpalit ng telepono.',
    bkNow:'Mag-backup ngayon', bkFile:'I-save ang backup file', bkOpen:'I-restore mula sa file', bkAuto:'Awtomatikong backup: araw-araw, at tuwing pumasa sa pagsusulit o level test',
    bkSnaps:'Mga backup sa device na ito', bkSnapsNote:'Nasa teleponong ito lang. Itinatago ang 20 pinakabago.', bkRestore:'I-restore', bkSure:'Palitan ang kasalukuyang progreso ng backup na ito?', bkYes:'Oo, i-restore', bkCancel:'Kanselahin',
    bkMore:'Ipakita lahat ({n})', bkLog:'Log ng backup', bkLogEmpty:'Wala pang naka-log.', bkCode:'Kopyahin ang progreso bilang text code', bkCodeHelp:'I-paste ang code sa Import sa ibang device.',
    bkDone:'Na-save ang backup', bkRestored:'Na-restore ang progreso', bkFileSaved:'Na-save ang backup file', bkFileFail:'Hindi na-save ang backup file. Subukan ulit, o kopyahin na lang ang text code.', bkBadFile:'Hindi ThaiPath backup ang file na iyan. Pumili ng file na ThaiPath-backup-….json.',
    bkFull:'Hindi nag-backup: puno na ang storage ng app sa device na ito. Mag-save na lang ng backup file.',
    r_daily:'Awtomatikong backup araw-araw', r_quiz:'Awtomatikong backup pagkatapos pumasa sa pagsusulit', r_test:'Awtomatikong backup pagkatapos pumasa sa level test', r_manual:'Manwal na backup', r_before_restore:'Pangkaligtasang backup bago mag-restore', r_before_import:'Pangkaligtasang backup bago mag-import', r_before_reset:'Pangkaligtasang backup bago burahin ang progreso',
    e_restore:'Na-restore ang progreso mula sa backup noong {d}', e_file:'Na-save ang backup file {f}', e_filefail:'Hindi na-save ang backup file', e_importfile:'Na-import ang progreso mula sa file {f}', e_importcode:'Na-import ang progreso mula sa text code', e_reset:'Binura lahat ng progreso', e_fail:'Hindi nag-backup: puno ang storage',
    sumWords:'{w} salita', sumUnits:'{u} tapos na yunit',
    chatMode:'Chat', voiceMode:'Boses', tapSpeak:'Pindutin ang mic at magsalita', listening:'Nakikinig… pindutin para ipadala', speaking:'Nagsasalita si Ploy. Pindutin para sumingit',
    handsFree:'Hands-free: makinig ulit pagkatapos magsalita ni Ploy', handsFreeShort:'Hands-free', speakIn:'Magsasalita ako sa', noMic:'Hindi magagamit ang boses dito. Gumagana ito sa naka-install na app: Chrome sa Android, Safari sa iPhone at iPad, o Chrome sa computer.',
    micDenied:'Hindi pinayagan ang mikropono. Payagan ito sa settings ng browser o telepono, tapos pindutin ulit ang mic.', notHeard:'Hindi kita narinig. Pindutin ang mic at subukan ulit.', dictate:'Magsalita sa halip na mag-type',
    langZh:'简体中文', langZht:'繁體中文', langJa:'日本語', vocabTab:'Bokabularyo',
    about:'Tungkol', aboutApp:'Tungkol sa ThaiPath', version:'Bersyon', build:'build', creator:'Ginawa ni', course:'Kurso', courseStat:'{l} antas, {u} yunit, {w} salita, {p} parirala', langsLbl:'Wika ng pagtuturo', platforms:'Gumagana sa', offlineNote:'Gumagana offline ang aralin, repaso at listahan ng salita. Kailangan ng internet para makipag-usap kay Ploy.', rights:'Nakalaan ang lahat ng karapatan.',
    rvAsk:'Naaalala mo ba ang ibig sabihin?', rvRate:'Gaano mo ito kakilala?', rForgot:'Nakalimutan', rHard:'Mahirap', rGood:'Alam ko', rEasy:'Madali', rNow:'maya-maya', day1:'1 araw', daysN:'{n} araw', month1:'1 buwan', monthsN:'{n} buwan', rvTipT:'Paano gumagana ang Repaso', rvTip:'Bumabalik ang mga salitang napag-aralan mo bago mo pa ito makalimutan. Tingnan ang Thai, alalahanin ang kahulugan, pindutin ang Ipakita ang sagot, at markahan nang tapat ang sarili mo. Kapag mas kilala mo ang salita, mas matagal bago ito bumalik.', rvTipOk:'Sige, gets ko',
    writeT:'Magsanay sumulat', clear:'Burahin', done:'Tapos', guide:'Ipakita ang abong gabay na titik', accuracyL:'Katumpakan', timeL:'Oras', bestL:'Pinakamataas', newBest:'Bagong record!', trHelp:'Bakatin ang titik gamit ang daliri. Karaniwang nagsisimula ang titik Thai sa maliit na bilog (ulo). Mas mataas ang marka kapag mas maayos at mas mabilis.', trMore:'Bakatin ang buong titik, tapos pindutin ang Tapos.', trGreat:'Ang ganda ng sulat mo!', trGood:'Magaling! Subukang mas maayos o mas mabilis pa.', trKeep:'Magsanay pa. Sundan nang mabuti ang abong titik.',
    showMe:'Ipakita', trHelpArrows:'Magsimula sa berdeng tuldok (ang ulo) at sundan ang mga palaso. Pindutin ang Ipakita para makita kung paano isulat. Mas mataas ang marka kapag mas maayos at mas mabilis.',
    tradT:'Tradisyonal', handT:'Sulat-kamay', tradD:'Nakalimbag na titik', handD:'May mga palaso', soon:'malapit na',
    nextLetter:'Susunod na titik', prevLetter:'Naunang titik', trNeedBoth:'Ipasa ang Tradisyonal at Sulat-kamay para makuha ang mga bituin at mabuksan ang susunod na titik.', trNow:'Subukan ang {m}', trMessy:'Sobra ang tinta. Bakatin ang titik, huwag kulayan.', trOrder:'Sundan ang mga palaso nang sunod-sunod, simula sa berdeng tuldok.',
    aiUpdate:'Kailangan ng pinakabagong bersyon ng ThaiPath para sa Talk. I-update ang app, tapos subukan ulit.',
    talkNoteT:'Bago ka magsimula', talkNote:'Ipinapadala ng Talk ang mga mensahe mo sa ThaiPath server at sa Gemini AI ng Google, na sumusulat ng mga sagot ni Ploy. Maaaring gamitin ito ng Google para pagandahin ang mga produkto nito at maaaring basahin ito ng mga tagasuri nila, kaya huwag magbahagi ng personal na detalye. Para sa edad 18 pataas ang Talk.', talkOk:'18 pataas ako at naiintindihan ko', talkFoot:'Ang Gemini ng Google ang sumusulat ng mga sagot ni Ploy. Huwag magbahagi ng personal na detalye.', privacyL:'Patakaran sa privacy',
    hint:'Pahiwatig', combo:'{n} sunod-sunod!', points:'puntos', bestStreak:'pinakamahabang sunod-sunod', toWork:'Mga salitang pag-aaralan pa', practiseMistakes:'Sanayin ang mga mali ko ({n})', noMistakes:'Walang mali. Napakahusay!', qGap:'Piliin ang nawawalang salita', qLorder:'Makinig, tapos buuin ang pangungusap', sfx:'Tunog sa pagsusulit', mistakesDone:'Tapos ang pagsasanay sa mga mali. Magaling.', soundOn:'May tunog', soundOff:'Walang tunog',
    phrases:'Mga parirala', phrasesN:'parirala', allTopics:'Lahat', phrasesSub:'Thai na pang-araw-araw at pambiyahe. Pindutin ang parirala para marinig.', fromPhrasebook:'Mga parirala',
    pt_greet:'Pagbati at magandang asal', pt_chat:'Kuwentuhan', pt_food:'Pagkain sa labas', pt_shop:'Pamimili', pt_travel:'Pagbibiyahe', pt_hotel:'Hotel', pt_time:'Oras at plano', pt_help:'Emergency', pt_feel:'Damdamin at reaksyon', pt_work:'Sa trabaho', pt_phone:'Telepono at internet', pt_love:'Kaibigan at pag-ibig'
  }
};

// Chinese and Japanese menus; Traditional Chinese is converted from Simplified.
const UIX = window.THAI_UI || {};
['zh', 'ja'].forEach((k) => { if (UIX[k]) T[k] = Object.assign({}, UIX[k]); });
const ZHT = window.THAI_ZHT || { c:'', p:[] };
const ZMAP = {}; { const a = Array.from(ZHT.c || ''); for (let i = 0; i + 1 < a.length; i += 2) ZMAP[a[i]] = a[i + 1]; }
const toTrad = (s) => { if (s == null || s === '') return s; let o = String(s); const P = ZHT.p || []; P.forEach((x, i) => { o = o.split(x[0]).join(String.fromCharCode(0xE000 + i)); }); return Array.from(o).map((ch) => { const c = ch.charCodeAt(0) - 0xE000; return c >= 0 && c < P.length ? P[c][1] : ZMAP[ch] || ch; }).join(''); };
if (T.zh) { T.zht = {}; Object.keys(T.zh).forEach((k) => { T.zht[k] = toTrad(T.zh[k]); }); T.zht.langZh = T.zh.langZh; T.zht.langZht = T.zh.langZht; }
const LANGS = ['en', 'tl', 'zh', 'zht', 'ja'];
const LOCALE = { en:'en-GB', tl:'fil-PH', zh:'zh-CN', zht:'zh-TW', ja:'ja-JP' };
const HTML_LANG = { en:'en', tl:'fil', zh:'zh-Hans', zht:'zh-Hant', ja:'ja' };

const SCENES = [
  { id:'greet', th:'สวัสดี', t:{en:'Meet someone new', tl:'Makipagkilala'}, d:{en:'Names, where you’re from, what you do', tl:'Pangalan, taga-saan, trabaho'}, brief:'You meet the learner for the first time at a friend’s party in Bangkok. Get to know them.' },
  { id:'market', th:'ตลาด', t:{en:'At the market', tl:'Sa palengke'}, d:{en:'Prices, fruit, friendly bargaining', tl:'Presyo, prutas, magiliw na tawaran'}, brief:'You sell fruit at a market stall. The learner is a customer. Mangoes are 60 baht a kilo; you can go down to 50.' },
  { id:'food', th:'อาหาร', t:{en:'Ordering food', tl:'Pag-order ng pagkain'}, d:{en:'Dishes, spice level, paying', tl:'Ulam, anghang, pagbabayad'}, brief:'You work at a small street-food restaurant. Take the learner’s order, ask about spice and drinks, then the bill.' },
  { id:'taxi', th:'แท็กซี่', t:{en:'Taxi & directions', tl:'Taxi at direksyon'}, d:{en:'Where to, which way, stopping here', tl:'Saan pupunta, aling daan, dito na lang'}, brief:'You are a Bangkok taxi driver. Ask where they are going, chat about traffic, and follow their directions.' },
  { id:'work', th:'งาน', t:{en:'Small talk at work', tl:'Kuwentuhan sa trabaho'}, d:{en:'Weekend plans, lunch, the boss', tl:'Plano sa weekend, tanghalian, amo'}, brief:'You are the learner’s Thai colleague. Chat during a coffee break about work, lunch and weekend plans.' },
  { id:'free', th:'คุย', t:{en:'Free chat', tl:'Malayang usapan'}, d:{en:'Any topic you like', tl:'Kahit anong paksa'}, brief:'Casual chat as friends. Follow whatever topic the learner brings up; if none, ask about their day.' }
];
SCENES.forEach((s) => { const x = UIX.scenes && UIX.scenes[s.id]; if (x) { s.t.zh = x.t[0]; s.t.ja = x.t[1]; s.d.zh = x.d[0]; s.d.ja = x.d[1]; } });

// ---------- data ----------
const LEVELS = window.THAI_LEVELS || [];
const UNIT = {}, ORDER = [], ALL = [], KEY = {};
const rows = (s) => (s || '').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//')).map((l) => l.split('|').map((x) => x.trim()));
LEVELS.forEach((lv) => {
  lv.units.forEach((u, ui) => {
    u.level = lv.id; u.idx = ui; u.g = ORDER.length; ORDER.push(u); UNIT[u.id] = u;
    u.items = rows(u.v).map((r) => ({ th:r[0], ro:r[1]||'', en:r[2]||'', tl:r[3]||r[2]||'', x:r[4]||'', say:r[5]||'', unit:u.id }));
    u.items.forEach((it) => { it.key = it.th + '|' + it.ro; if (!KEY[it.key]) KEY[it.key] = it; ALL.push(it); });
    u.sents = rows(u.s).map((r) => { const tok = r[0].split('·').map((x) => x.trim()).filter(Boolean); return { tok, th:tok.join(''), ro:r[1]||'', en:r[2]||'', tl:r[3]||r[2]||'', unit:u.id, key:tok.join('') + '|' + r[1] }; });
  });
});
// Chinese and Japanese course text (src/data/tr*.js), matched line by line.
const TR = window.THAI_TR || {};
LEVELS.forEach((lv) => {
  const tr = TR[lv.id]; if (!tr) return;
  if (tr.t) lv.t = Object.assign({}, lv.t, tr.t);
  if (tr.d) lv.d = Object.assign({}, lv.d, tr.d);
  lv.units.forEach((u) => {
    const x = tr.u && tr.u[u.id]; if (!x) return;
    if (x.t) u.t = Object.assign({}, u.t, { zh:x.t[0], ja:x.t[1] });
    if (x.n) u.n = Object.assign({}, u.n || {}, x.n);
    rows(x.v).forEach((r, i) => { const it = u.items[i]; if (it) { it.zh = r[0]; it.ja = r[1] || r[0]; } });
    rows(x.s).forEach((r, i) => { const s = u.sents[i]; if (s) { s.zh = r[0]; s.ja = r[1] || r[0]; } });
  });
});
// Phrasebook (src/data/phrases.js)
const PHRASES = [], PTOPICS = [];
(window.THAI_PHRASES || []).forEach((tp) => {
  PTOPICS.push(tp);
  rows(tp.v).forEach((r) => { const tok = r[0].split('·').map((x) => x.trim()).filter(Boolean); PHRASES.push({ tok, th:tok.join(''), ro:r[1]||'', en:r[2]||'', tl:r[3]||r[2]||'', zh:r[4]||'', ja:r[5]||'', topic:tp.id, key:'p|' + tok.join('') }); });
});

// ---------- state ----------
const SKEY = 'thaipath.v1';
const DEF = () => ({ settings:{ lang:'en', roman:'auto', rate:0.8, unlockAll:false, onboarded:false, aiKey:'', talkMode:'chat', voiceLang:'th', handsFree:true, autoBackup:true, accent:'elephant' }, units:{}, srs:{}, tested:{}, stats:{ days:{}, ok:0, n:0 } });
let S = DEF();
try { const raw = localStorage.getItem(SKEY); if (raw) S = Object.assign(DEF(), JSON.parse(raw)); S.settings = Object.assign(DEF().settings, S.settings); if (S.settings.lang === 'both') S.settings.lang = 'en'; if (!S.settings.accentSet || S.settings.accent === 'andaman') S.settings.accent = 'elephant'; } catch (e) { /* storage unavailable */ }
const save = () => { try { localStorage.setItem(SKEY, JSON.stringify(S)); } catch (e) { /* ignore */ } };

const L = () => (LANGS.includes(S.settings.lang) ? S.settings.lang : 'en');
const t = (k, v) => { let s = (T[L()][k] != null ? T[L()][k] : T.en[k]) || k; if (v) Object.keys(v).forEach((x) => { s = s.replace('{' + x + '}', v[x]); }); return s; };
const tx = (o) => { if (!o) return ''; const l = L(); if (o[l]) return o[l]; if (l === 'zht' && o.zh) return (o.zht = toTrad(o.zh)); return o.en || ''; };
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const DAY = 86400000;
const dkey = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => dkey(new Date());

const mean = (it) => tx(it);
const meanHTML = (it) => esc(mean(it));

// ---------- tones ----------
function toneOf(ro) {
  if (!ro) return null;
  const n = ro.normalize('NFD').toLowerCase();
  if (!/^[a-zɛɔəʉŋ̀-ͯ]+$/.test(n)) return null;
  const m = n.match(/[̀́̂̌]/g);
  if (m && m.length > 1) return null;
  if (!m) return 'mid';
  return { '̀':'low', '́':'high', '̂':'falling', '̌':'rising' }[m[0]];
}
const TONES = ['mid', 'low', 'falling', 'high', 'rising'];
const CONTOUR = { mid:'M3 8 H23', low:'M3 9 Q13 12 23 13', falling:'M3 6 Q12 1 23 13', high:'M3 9 Q15 9 23 3', rising:'M3 10 Q12 15 23 3' };
const contour = (tone) => '<svg class="ct" viewBox="0 0 26 16" style="stroke:var(--t-' + tone + ')" aria-hidden="true"><path d="' + CONTOUR[tone] + '"/></svg>';
function roColor(ro) {
  return String(ro || '').split(/(\s+|-|,)/).map((seg) => {
    const core = seg.replace(/[^\p{L}\p{M}]/gu, '');
    const tn = core ? toneOf(core) : null;
    return tn ? '<span class="tn ' + tn + '">' + esc(seg) + '</span>' : esc(seg);
  }).join('');
}
function toneRule(c, live, short, mark) {
  if (mark === '่') return c === 'L' ? 'falling' : 'low';
  if (mark === '้') return c === 'L' ? 'high' : 'falling';
  if (mark === '๊') return 'high';
  if (mark === '๋') return 'rising';
  if (c === 'M') return live ? 'mid' : 'low';
  if (c === 'H') return live ? 'rising' : 'low';
  return live ? 'mid' : short ? 'high' : 'falling';
}
const MARKN = { '':'noMark', '่':'ไม้เอก ่ (mái èek)', '้':'ไม้โท ้ (mái too)', '๊':'ไม้ตรี ๊ (mái dtrii)', '๋':'ไม้จัตวา ๋ (mái jàt-dtà-waa)' };
const showRo = (lvl) => S.settings.roman === 'always' || (S.settings.roman === 'auto' && lvl <= 2);
const roHTML = (ro, lvl) => (!ro ? '' : showRo(lvl) ? '<span class="ro">' + roColor(ro) + '</span>' : '<button class="ro hid" data-act="reveal" data-ro="' + esc(ro) + '">' + esc(t('tapReveal')) + '</button>');

// ---------- icons ----------
const P = {
  learn:'<path d="M4 5.5c2.5-1.2 5.5-1.2 8 .5 2.5-1.7 5.5-1.7 8-.5V19c-2.5-1.2-5.5-1.2-8 .5-2.5-1.7-5.5-1.7-8-.5z"/><path d="M12 6v13.5"/>',
  talk:'<path d="M20 12.5a7.5 7.5 0 0 1-11 6.6L4.5 20l1-3.8A7.5 7.5 0 1 1 20 12.5z"/><path d="M9 11.5h6M9 14.5h4"/>',
  review:'<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/>',
  script:'<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8.5 16.5v-6a3.5 3.5 0 0 1 7 0v6M8.5 10.5c0-1.2.9-1.8 1.8-1.4"/>',
  words:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  spk:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  back:'<path d="m15 5-7 7 7 7"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>', chev:'<path d="m9 5 7 7-7 7"/>',
  lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>', check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  flame:'<path d="M12 21c-3.9 0-6.5-2.6-6.5-6 0-3.2 2.3-5 3.5-7.5.6 1.7 1.6 2.6 2.6 3C12 7.8 13 5 15 3c.5 3.5 3.5 5.7 3.5 10.5 0 4.4-2.8 7.5-6.5 7.5z"/>',
  cards:'<rect x="3.5" y="6.5" width="13" height="14" rx="2"/><path d="M8 3.5h10.5a2 2 0 0 1 2 2V17"/>', send:'<path d="M4.5 12 20 4.5 15.5 20l-3.5-6.5z"/><path d="m12 13.5 8-9"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>', chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  pen:'<path d="M4 20l1-4.5L16.5 4a2 2 0 0 1 2.8 0l.7.7a2 2 0 0 1 0 2.8L8.500 19z"/><path d="m14.500 6 3.500 3.500"/>',
  star:'<path fill="currentColor" d="m12 3.500 2.600 5.300 5.900.9-4.300 4.100 1 5.800-5.200-2.700-5.200 2.700 1-5.800L3.500 9.700l5.900-.9z"/>',
  bulb:'<path d="M9 17.500h6M10 20.500h4M8.500 14.500a6 6 0 1 1 7 0c-.6.5-.9 1.200-.9 2H9.400c0-.8-.3-1.500-.9-2z"/>',
  play:'<path fill="currentColor" d="M8 5.500v13l10.500-6.500z"/>'
};
const ELE = (cls, full) => '<svg class="' + cls + '" viewBox="0 0 512 512" aria-hidden="true">' + (full ? '<rect width="512" height="512" rx="112" fill="#1f7fc4"/>' : '') +
  '<ellipse cx="160" cy="290" rx="86" ry="104" fill="#bcdcf5"/><ellipse cx="352" cy="290" rx="86" ry="104" fill="#bcdcf5"/><circle cx="256" cy="282" r="104" fill="#eef6fd"/>' +
  '<path d="M256 340 C 256 400, 262 430, 312 432" fill="none" stroke="#eef6fd" stroke-width="54" stroke-linecap="round"/><circle cx="220" cy="270" r="13" fill="#1c2031"/><circle cx="292" cy="270" r="13" fill="#1c2031"/>' +
  '<path d="M206 316 q-14 18 2 30 M306 316 q14 18 -2 30" stroke="#f3a9bf" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M256 112 L388 158 L256 204 L124 158 Z" fill="#1c2031"/>' +
  '<path d="M190 182 V214 C 220 232, 292 232, 322 214 V182 L256 204 Z" fill="#2b3150"/><path d="M388 158 V226" stroke="#f6c64a" stroke-width="9" stroke-linecap="round"/><circle cx="388" cy="234" r="13" fill="#f6c64a"/></svg>';
const ic = (n, cls) => '<svg class="i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + P[n] + '</svg>';

// ---------- speech ----------
let thVoice = null;
const capTTS = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TextToSpeech;
function loadVoices() { try { const vs = window.speechSynthesis ? speechSynthesis.getVoices() : []; thVoice = vs.find((v) => /^th([-_]|$)/i.test(v.lang)) || null; } catch (e) { thVoice = null; } }
if (window.speechSynthesis) { loadVoices(); try { speechSynthesis.onvoiceschanged = () => { loadVoices(); if (route()[0] === 'prefs') render(); }; } catch (e) { /* ignore */ } }
const hasTTS = () => !!capTTS() || !!thVoice;
function speak(text, onEnd) {
  let done = false; const fin = () => { if (!done) { done = true; if (onEnd) onEnd(); } };
  if (!text) { fin(); return; }
  const rate = +S.settings.rate || 0.8, p = capTTS();
  if (p) { try { p.stop && p.stop(); Promise.resolve(p.speak({ text, lang:'th-TH', rate, category:'playback' })).then(fin, fin); } catch (e) { fin(); } return; }
  if (!window.speechSynthesis || !hasTTS()) { setTimeout(fin, 300); return; }
  try {
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'th-TH'; if (thVoice) u.voice = thVoice; u.rate = rate;
    u.onend = fin; u.onerror = fin; speechSynthesis.speak(u);
    setTimeout(fin, 1500 + text.length * 260 / rate);
  } catch (e) { fin(); }
}
function stopSpeak() { try { const p = capTTS(); if (p && p.stop) p.stop(); else if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
const sayOf = (it) => it.say || it.th.replace(/[–\-]/g, 'อ');
const spkBtn = (txt) => '<button class="ib spk" data-act="say" data-say="' + esc(txt) + '" aria-label="' + esc(t('listen')) + '">' + ic('spk') + '</button>';

// ---------- progress ----------
const unitDone = (u) => !!((S.units[u.id] && S.units[u.id].done) || S.tested[u.level]);
const unitOpen = (u) => S.settings.unlockAll || u.g === 0 || unitDone(u) || unitDone(ORDER[u.g - 1]) || S.tested[u.level];
const levelDone = (lv) => lv.units.every(unitDone);
const levelTestOpen = (lv) => S.settings.unlockAll || lv.id === LEVELS[0].id || levelDone(LEVELS[LEVELS.indexOf(lv) - 1]);
const nextUnit = () => ORDER.find((u) => !unitDone(u));
const INT = [0, 1, 2, 4, 8, 16, 32, 64, 120];
const dueKeys = () => { const now = Date.now(); return Object.keys(S.srs).filter((k) => KEY[k] && S.srs[k].due <= now); };
function addToDeck(items, box) { items.forEach((it) => { if (!S.srs[it.key]) S.srs[it.key] = { b:box || 1, due:Date.now() + INT[box || 1] * DAY }; }); }
function tally(ok) { S.stats.n++; if (ok) S.stats.ok++; const d = today(); S.stats.days[d] = (S.stats.days[d] || 0) + 1; }
function grade(it, ok) {
  tally(ok);
  if (it && it.key && S.srs[it.key]) { const c = S.srs[it.key]; if (ok) { c.b = Math.min(c.b + 1, 8); c.due = Date.now() + INT[c.b] * DAY; } else { c.b = 1; c.due = Date.now(); } }
  save();
}
function streak() { let n = 0; const d = new Date(); if (!S.stats.days[dkey(d)]) d.setDate(d.getDate() - 1); while (S.stats.days[dkey(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }

// ---------- theme colour ----------
const ACCENTS = [['elephant', '#1f7fc4', '#ffffff'], ['tea', '#e0702a', '#ffffff'], ['lotus', '#d9466f', '#ffffff'], ['pandan', '#2e8b57', '#ffffff'], ['indigo', '#3f3cbb', '#ffffff'], ['mango', '#e8a317', '#1c1404'], ['tamarind', '#8a5a3c', '#ffffff'], ['orchid', '#9b3fb5', '#ffffff']];
function applyAccent() {
  const a = ACCENTS.find((x) => x[0] === S.settings.accent) || ACCENTS[0];
  const root = document.documentElement; if (!root) return; if (a[0] === 'elephant') delete root.dataset.accent; else root.dataset.accent = a[0];
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', a[1]);
  try { const SB = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.StatusBar; if (SB) SB.setBackgroundColor({ color:'#ffffff' }); } catch (e) { /* ignore */ }
}

// ---------- backups ----------
const BKEY = 'thaipath.backups', LKEY = 'thaipath.backuplog', MAXSNAP = 20;
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const cleanState = () => { const c = JSON.parse(JSON.stringify(S)); c.settings.aiKey = ''; return c; };
const sumOf = (st) => ({ w:Object.keys(st.srs || {}).filter((k) => KEY[k]).length, u:ORDER.filter((u) => ((st.units || {})[u.id] && st.units[u.id].done) || (st.tested || {})[u.level]).length });
const sumText = (m) => (m.w === 1 && L() === 'en' ? '1 word' : t('sumWords', { w:m.w })) + ', ' + (m.u === 1 && L() === 'en' ? '1 unit done' : t('sumUnits', { u:m.u }));
const when = (ms) => { try { return new Date(ms).toLocaleString(LOCALE[L()] || 'en-GB', { day:'numeric', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' }); } catch (e) { return new Date(ms).toISOString().slice(0, 16).replace('T', ' '); } };
function logEvent(type, d) { const log = lsGet(LKEY, []); log.unshift(Object.assign({ t:Date.now(), type }, d || {})); lsSet(LKEY, log.slice(0, 80)); }
function snapshot(reason) {
  const snaps = lsGet(BKEY, []), data = cleanState(), sum = sumOf(data);
  snaps.unshift({ id:Date.now().toString(36) + Math.random().toString(36).slice(2, 5), t:Date.now(), reason, sum, data });
  while (snaps.length > MAXSNAP) snaps.pop();
  let ok = lsSet(BKEY, snaps);
  while (!ok && snaps.length > 2) { snaps.pop(); ok = lsSet(BKEY, snaps); }
  logEvent(ok ? 'backup' : 'fail', { reason, sum });
  return ok;
}
function autoBackup(reason) {
  if (S.settings.autoBackup === false || !S.settings.onboarded) return;
  const last = lsGet(BKEY, [])[0];
  if (reason === 'daily') {
    if (last && Date.now() - last.t < DAY) return;
    if (last && JSON.stringify(last.data) === JSON.stringify(cleanState())) return; // nothing changed since the last one
    if (!Object.keys(S.srs).length && !Object.keys(S.units).length) return; // brand-new learner
  }
  snapshot(reason);
}
function applyBackup(data) {
  const key = S.settings.aiKey;
  S = Object.assign(DEF(), data); S.settings = Object.assign(DEF().settings, data.settings || {}, { onboarded:true, aiKey:key }); save(); DICT = null;
}
const validState = (o) => o && typeof o === 'object' && o.settings && o.srs && o.units;
const fileName = () => 'ThaiPath-backup-' + today() + '.json';
async function saveFile() {
  const data = cleanState(), f = fileName();
  const body = JSON.stringify({ app:'ThaiPath', version:2, saved:new Date().toISOString(), summary:sumOf(data), data }, null, 1);
  const ok = () => { lsSet('thaipath.lastfile', Date.now()); logEvent('file', { f, sum:sumOf(data) }); toast(t('bkFileSaved')); render(); };
  const bad = () => { logEvent('filefail'); toast(t('bkFileFail')); render(); };
  try {
    const C = window.Capacitor && window.Capacitor.Plugins;
    if (C && C.Filesystem && C.Share) {
      const w = await C.Filesystem.writeFile({ path:f, data:body, directory:'CACHE', encoding:'utf8' });
      await C.Share.share({ title:f, url:w.uri, dialogTitle:t('bkFile') }); ok(); return;
    }
    if (AI.downloads) { await AI.downloads.save({ filename:f, data:body }); ok(); return; }
    const file = typeof File === 'function' ? new File([body], f, { type:'application/json' }) : null;
    if (file && navigator.canShare && navigator.canShare({ files:[file] }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) { await navigator.share({ files:[file], title:f }); ok(); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type:'application/json' })); a.download = f; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); ok();
  } catch (e) { if (e && e.name === 'AbortError') return; bad(); }
}
function openFile(file) {
  if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const o = JSON.parse(String(r.result)); const data = o && o.data && validState(o.data) ? o.data : validState(o) ? o : null;
      if (!data) throw 0;
      snapshot('before_import'); applyBackup(data); logEvent('importfile', { f:file.name, sum:sumOf(data) }); toast(t('bkRestored')); render();
    } catch (e) { toast(t('bkBadFile')); }
  };
  r.onerror = () => toast(t('bkBadFile'));
  r.readAsText(file);
}

// ---------- routing (plain #names: #unit-1-2, #run-quiz-1-2, #talk-market) ----------
const app = document.getElementById('app');
function route() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  if (!h || h === 'home') return [''];
  const i = h.indexOf('-'); const head = i < 0 ? h : h.slice(0, i); const rest = i < 0 ? '' : h.slice(i + 1);
  if (head === 'run') { const j = rest.indexOf('-'); return ['run', j < 0 ? rest : rest.slice(0, j), j < 0 ? '' : rest.slice(j + 1)]; }
  return rest ? [head, rest] : [head];
}
const go = (h) => { location.hash = h ? '#' + h : '#home'; };
window.addEventListener('hashchange', () => { const r = route()[0]; GPOP = null; TR_SPOKE = null; if (TRS) cancelAnimationFrame(TRS.raf); TRS = null; if (r !== 'run') SES = null; if (r !== 'rev') REV = null; render(); window.scrollTo(0, 0); });

function shell(title, body, opts) {
  opts = opts || {};
  const r = route()[0] || '';
  const sect = { '':'', level:'', unit:'', progress:'', talk:'talk', review:'review', rev:'review', script:'script', words:'words' }[r];
  const tab = (h, icon, k) => '<a href="#' + (h || 'home') + '" class="tab' + (sect === h ? ' on' : '') + '"' + (sect === h ? ' aria-current="page"' : '') + '>' + ic(icon) + '<span>' + esc(t(k)) + '</span></a>';
  const mode = S.settings.roman;
  return '<header class="top">' +
    (opts.back != null ? '<a class="ib" href="#' + (opts.back || 'home') + '" aria-label="back">' + ic('back') + '</a><h1>' + esc(title) + '</h1>' : '<span class="mark">' + ELE('', true) + '<span>Thai<b>Path</b></span></span><h1></h1>') +
    '<button class="romtog" data-act="romanCycle" aria-label="' + esc(t('roman')) + '"><span class="' + (mode !== 'hidden' ? 'on' : '') + '">Aa</span><span class="th ' + (mode === 'hidden' ? 'on' : '') + '">ก</span></button>' +
    '<a class="ib" href="#prefs" aria-label="' + esc(t('prefs')) + '">' + ic('gear') + '</a></header>' +
    '<main class="wrap' + (opts.mainClass ? ' ' + opts.mainClass : '') + '">' + body + '</main>' +
    '<nav class="nav">' + tab('', 'learn', 'learn') + tab('talk', 'talk', 'talk') + tab('review', 'review', 'review') + tab('script', 'script', 'script') + tab('words', 'words', 'words') + '</nav>';
}

function render() {
  const r = route();
  try { document.documentElement.lang = HTML_LANG[L()] || 'en'; } catch (e) { /* no DOM */ }
  if (!S.settings.onboarded) { app.innerHTML = viewWelcome(); return; }
  let html;
  switch (r[0]) {
    case 'level': html = viewLevel(LEVELS.find((l) => String(l.id) === r[1])); break;
    case 'unit': html = viewUnit(UNIT[r[1]]); break;
    case 'run': html = viewRun(r[1], r[2]); break;
    case 'review': html = viewReview(); break;
    case 'rev': html = viewRev(r[1]); break;
    case 'script': html = viewScript(r[1] || 'cons'); break;
    case 'trace': html = viewTrace(parseInt(r[1], 10), /-h$/.test(r[1])); break;
    case 'words': html = viewWords(); break;
    case 'progress': html = viewProgress(); break;
    case 'prefs': html = viewPrefs(); break;
    case 'about': html = viewAbout(); break;
    case 'talk': html = r[1] ? viewChat(r[1]) : viewTalk(); break;
    default: html = viewHome();
  }
  app.innerHTML = html;
  const q = document.getElementById('dq'); if (q) { q.value = DQ; wordSearch(); }
  if (SES && SES.autoplay) { SES.autoplay = false; setTimeout(() => speak(SES.autoplayText), 250); }
  if (r[0] === 'trace') { const ti = parseInt(r[1], 10); initTrace(ti, /-h$/.test(r[1]));  }
  const sc = document.querySelector('.score[data-to]');
  if (sc && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) { const to = +sc.dataset.to, t0 = performance.now(); sc.removeAttribute('data-to'); const step = (now) => { const k = Math.min(1, (now - t0) / 700); sc.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + '%'; if (k < 1) requestAnimationFrame(step); }; sc.textContent = '0%'; requestAnimationFrame(step); }
  const swOn = document.querySelector('.swatches .sw.on'); if (swOn) { const box = swOn.parentElement; box.scrollLeft = Math.max(0, swOn.offsetLeft - (box.clientWidth - swOn.offsetWidth) / 2); }
  fitChat();
}

// ---------- views ----------
function viewWelcome() {
  return '<main class="welcome">' + ELE('hero-ele', true) + '<div class="hello" lang="th">สวัสดี</div><div class="ro" style="font-size:18px">' + roColor('sà-wàt-dii') + '</div><h1>' + esc(t('welcome')) + '</h1><p>' + esc(t('welcomeSub')) + '</p>' +
    '<p style="color:var(--ink);font-weight:600;margin-top:26px">' + esc(t('chooseLang')) + '</p><div class="stack">' +
    LANGS.map((l, i) => '<button class="btn' + (i ? '' : ' tea') + '" data-act="onboard" data-v="' + l + '" lang="' + HTML_LANG[l] + '">' + esc(T.en['lang' + { en:'En', tl:'Tl', zh:'Zh', zht:'Zht', ja:'Ja' }[l]]) + '</button>').join('') + '</div></main>';
}

const ring = (pct, label) => { const C = 2 * Math.PI * 20; return '<span class="ring"><svg viewBox="0 0 48 48"><circle class="bg" cx="24" cy="24" r="20"/><circle class="fg" cx="24" cy="24" r="20" stroke-dasharray="' + (C * pct / 100).toFixed(1) + ' ' + C.toFixed(1) + '"/></svg><span>' + label + '</span></span>'; };

// The last seven days as dots, today last.
function weekDots() {
  let h = '';
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    let n = ''; try { n = d.toLocaleDateString(LOCALE[L()] || 'en-GB', { weekday:'narrow' }); } catch (e) { /* no locale */ }
    h += '<span class="' + (S.stats.days[dkey(d)] ? 'on' : '') + (i ? '' : ' now') + '"><i></i>' + esc(n) + '</span>';
  }
  return '<div class="week" aria-hidden="true">' + h + '</div>';
}
const unitRow = (u, nu) => {
  const done = unitDone(u), open = unitOpen(u), best = S.units[u.id] && S.units[u.id].best, cur = nu === u;
  return '<a class="' + (done ? 'done' : !open ? 'lock' : cur ? 'cur' : '') + '" href="#unit-' + u.id + '"><span class="dot">' + (done ? ic('check') : cur ? ic('play') : !open ? ic('lock') : u.idx + 1) + '</span><div><div class="t">' + esc(tx(u.t)) + '</div><div class="d">' + u.items.length + ' ' + esc(t('wordsN')) + (u.sents.length ? ', ' + u.sents.length + ' ' + esc(t('sentencesN')) : '') + (best ? ', ' + esc(t('best')) + ' ' + best + '%' : '') + '</div></div><span class="chev">' + ic('chev') + '</span></a>';
};
function viewHome() {
  const nu = nextUnit(), dk = dueKeys().length, st = streak();
  let b = '';
  if (nu) {
    const pool = nu.items.filter((i) => !i.x && i.th.length > 1 && !/[–]/.test(i.th));
    const w = (pool.length ? pool : nu.items)[Math.floor(Date.now() / DAY) % Math.max(1, (pool.length ? pool : nu.items).length)];
    b += '<section class="field">' + ELE('ele', false) + '<div class="lbl">' + esc(t('level')) + ' ' + nu.level + ', ' + esc(t('unit').toLowerCase()) + ' ' + (nu.idx + 1) + '<b>' + esc(tx(nu.t)) + '</b></div>' +
      '<div class="word" lang="th" data-act="say" data-say="' + esc(sayOf(w)) + '">' + esc(w.th) + '</div><span class="ro">' + roColor(w.ro) + '</span><div class="mean">' + meanHTML(w) + '</div>' +
      '<div class="acts"><a class="btn tea" href="#unit-' + nu.id + '">' + ic('play') + esc(nu.g === 0 && !S.units[nu.id] ? t('startHere') : t('continue')) + '</a>' +
      '<button class="btn line rnd" data-act="say" data-say="' + esc(sayOf(w)) + '" aria-label="' + esc(t('listen')) + '">' + ic('spk') + '</button></div></section>';
  }
  b += '<div class="tiles"><a class="gtile" href="#progress" aria-label="' + st + ' ' + esc(t('streak')) + '. ' + esc(t('seeProgress')) + '"><span class="tn2">' + ic('flame') + '<b>' + st + '</b></span><span class="tl2">' + esc(t('streak')) + '</span>' + weekDots() + '</a>' +
    '<a class="gtile" href="#' + (dk ? 'rev-due' : 'review') + '"><span class="tn2">' + ic('cards') + '<b>' + (dk || Object.keys(S.srs).length) + '</b></span><span class="tl2">' + esc(dk ? t('due') : t('inDeck')) + '</span><span class="tgo">' + esc(dk ? t('reviewNow') : t('review')) + ic('chev') + '</span></a></div>';
  // The level in progress opens on Home, so the next lessons are one tap away.
  const lvRow = (lv) => { const d = lv.units.filter(unitDone).length; return '<a href="#level-' + lv.id + '">' + ring(Math.round(100 * d / lv.units.length), lv.id) + '<div><div class="t">' + esc(tx(lv.t)) + '</div><div class="d">' + esc(tx(lv.d)) + '</div></div><span class="cnt">' + d + '/' + lv.units.length + '</span><span class="chev">' + ic('chev') + '</span></a>'; };
  const cur = nu && LEVELS.find((l) => l.id === nu.level);
  b += '<h2 class="sec">' + esc(t('yourPath')) + '</h2>';
  if (cur) { const k = Math.max(0, Math.min(nu.idx - 1, cur.units.length - 4)); b += '<div class="panel now"><div class="path">' + lvRow(cur) + '</div><div class="units">' + cur.units.slice(k, k + 4).map((u) => unitRow(u, nu)).join('') + '</div></div>'; }
  b += '<ol class="path panel">' + LEVELS.filter((l) => l !== cur).map((lv) => '<li>' + lvRow(lv) + '</li>').join('');
  return shell('', b + '</ol>');
}

function viewLevel(lv) {
  if (!lv) return viewHome();
  const nu = nextUnit();
  let b = '<p class="lead">' + esc(tx(lv.d)) + '</p><div class="units">';
  lv.units.forEach((u) => { b += unitRow(u, nu); });
  b += '</div>';
  if (!S.tested[lv.id] && !levelDone(lv)) b += '<div class="testbox"><h3>' + esc(t('levelTest')) + '</h3><p>' + esc(levelTestOpen(lv) ? t('levelTestDesc') : t('levelTestLocked')) + '</p>' + (levelTestOpen(lv) ? '<a class="btn" href="#run-test-' + lv.id + '">' + esc(t('takeTest')) + '</a>' : '') + '</div>';
  return shell(t('level') + ' ' + lv.id + ': ' + tx(lv.t), b, { back:'' });
}

let NOTE_ALT = false, roCur = true;
function md(s) {
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[\[(.+?)\]\]/g, (m, inner) => {
    const p = inner.split('|');
    const ro = p[1] ? (roCur ? ' <small class="ro">' + roColor(p[1].replace(/&#39;/g, "'")) + '</small>' : '') : '';
    return '<span class="chip" lang="th" data-act="say" data-say="' + p[0] + '">' + p[0] + ro + '</span>';
  });
}
const toneLegend = () => '<div class="tones">' + TONES.map((x) => '<span>' + contour(x) + '<span class="tn ' + x + '">' + esc(t('tone_' + x)) + '</span></span>').join('') + '</div>';

function viewUnit(u) {
  if (!u) return viewHome();
  if (!unitOpen(u)) return shell(tx(u.t), '<div class="testbox" style="margin-top:20px"><p>' + esc(t('lockedMsg')) + '</p><a class="btn" href="#level-' + u.level + '">' + esc(t('level')) + ' ' + u.level + '</a></div>', { back:'level-' + u.level });
  roCur = showRo(u.level);
  S.units[u.id] = S.units[u.id] || {}; S.units[u.id].seen = 1; save();
  const notes = u.n ? (L() === 'zht' && u.n.zh ? (u.n.zht = u.n.zht || u.n.zh.map(toTrad)) : u.n[L()]) || u.n.en : [];
  let b = '<p class="crumb">' + esc(t('level')) + ' ' + u.level + ', ' + esc(t('unit').toLowerCase()) + ' ' + (u.idx + 1) + '</p>';
  if (u.id === '1-1') b += toneLegend();
  if (notes.length) b += '<section class="notes">' + notes.map((p) => '<p>' + md(p) + '</p>').join('') + '</section>';
  if (u.kind === 'glyph') {
    b += '<h2 class="sec">' + esc(u.vow ? t('vowels') : t('consonants')) + '</h2><div class="glyphs">' + u.items.map((it) => '<div class="glyph' + (it.x ? ' c' + it.x : '') + '" data-act="say" data-say="' + esc(sayOf(it)) + '"><div class="gl" lang="th">' + esc(it.th) + '</div><div class="ro">' + roColor(it.ro) + '</div><div class="small">' + meanHTML(it) + '</div></div>').join('') + '</div>';
  } else {
    b += '<h2 class="sec">' + esc(t('vocab')) + '</h2><div class="rows two">' + u.items.map((it) => '<div class="row" data-act="say" data-say="' + esc(sayOf(it)) + '"><div class="th" lang="th">' + esc(it.th) + '</div><div class="meta">' + roHTML(it.ro, u.level) + '<div class="mn">' + meanHTML(it) + '</div></div><span class="spk">' + ic('spk') + '</span></div>').join('') + '</div>';
  }
  if (u.sents.length) b += '<h2 class="sec">' + esc(t('sentences')) + '</h2><div class="rows">' + u.sents.map((s) => '<div class="row sent" data-act="say" data-say="' + esc(s.th) + '"><div class="meta"><div class="th" lang="th">' + esc(s.tok.join(' ')) + '</div>' + roHTML(s.ro, u.level) + '<div class="mn">' + meanHTML(s) + '</div></div><span class="spk">' + ic('spk') + '</span></div>').join('') + '</div>';
  const best = S.units[u.id] && S.units[u.id].best;
  b += '<div class="dock"><a class="btn line" href="#run-practice-' + u.id + '">' + esc(t('practice')) + '</a><a class="btn tea" href="#run-quiz-' + u.id + '">' + esc(t('quiz')) + (best ? ' (' + best + '%)' : '') + '</a></div>';
  return shell(tx(u.t), b, { back:'level-' + u.level });
}

// ---------- question engine ----------
let SES = null;
const MODE_N = { practice:10, quiz:12, test:20, rule:10, cls:10 };
const scriptCons = () => ALL.filter((i) => /^[MHL]$/.test(i.x));
function distract(it, pool, n, f) {
  const key = f || ((x) => mean(x)); const seen = new Set([key(it)]); const out = [];
  for (const src of [pool, ALL]) { for (const c of shuffle(src)) { const k = key(c); if (!seen.has(k) && c.th !== it.th) { seen.add(k); out.push(c); if (out.length >= n) return out; } } }
  return out;
}
// A question (type + word) is never asked twice in a quiz. A word comes back in a different kind of question only
// after every other word in the unit has had its turn, and never right after itself. Retries prefer what the last attempt didn't ask.
const qid = (x) => x.th;
const ASKED = {};
let MIS = null;
const ruleCombos = () => { const out = []; ['M', 'H', 'L'].forEach((c) => (c === 'M' ? ['', '่', '้', '๊', '๋'] : ['', '่', '้']).forEach((mark) => ['live', 'short', 'long'].forEach((st) => out.push({ c, mark, live:st === 'live', short:st === 'short', th:'r' + c + mark + st })))); return out; };
function availTypes(u) {
  const ty = [];
  if (u.items.length >= 2) { ty.push(['th2m', 3], ['m2th', 2]); if (hasTTS()) ty.push(['listen', 2]); }
  if (u.items.filter((i) => toneOf(i.ro)).length >= 3 && u.kind !== 'glyph') ty.push(['tone', u.level === 2 ? 3 : 1]);
  if (u.items.some((i) => /^[MHL]$/.test(i.x))) ty.push(['cls', 3]);
  if (u.sents.some((x) => x.tok.length >= 3)) { ty.push(['order', 2], ['gap', 2]); if (hasTTS() && u.level >= 2) ty.push(['lorder', 1]); }
  if (u.items.length >= 4) ty.push(['match', 1]);
  if (u.rule) ty.push(['rule', 3]);
  return ty;
}
const wpick = (ty) => { const tot = ty.reduce((a, b) => a + b[1], 0); let r = Math.random() * tot; for (const x of ty) { r -= x[1]; if (r <= 0) return x[0]; } return ty[0][0]; };
function makeQ(type, u, used, prev, reuse) {
  const lvlPool = (LEVELS.find((l) => l.id === u.level) || { units:[u] }).units.flatMap((x) => x.items);
  const unused = (arr) => arr.filter((x) => !used.item.has(qid(x)));
  const take = (it) => { used.item.add(qid(it)); used.q.add(type + '|' + qid(it)); used.recent = [qid(it)].concat(used.recent || []).slice(0, 2); return it; };
  const fresh = (arr) => {
    let f = unused(arr);
    if (!f.length && reuse) f = arr.filter((x) => !used.q.has(type + '|' + qid(x)) && !(used.recent || []).includes(qid(x)));
    if (!f.length) return null;
    const nf = f.filter((x) => !prev.has(qid(x))); return take(pick(nf.length ? nf : f));
  };
  const ss = u.sents.filter((x) => x.tok.length >= 3);
  if (type === 'th2m' || type === 'm2th' || type === 'listen') {
    const it = fresh(u.items); if (!it) return null;
    const dis = distract(it, u.items.length >= 4 ? u.items : lvlPool, 3, type === 'th2m' ? null : (x) => x.th);
    return { type, u, it, opts:shuffle([it].concat(dis)).map((o) => ({ o, ok:o === it })) };
  }
  if (type === 'tone') { const it = fresh(u.items.filter((i) => toneOf(i.ro))); if (!it) return null; const a = toneOf(it.ro); return { type, u, it, ans:a, opts:TONES.map((x) => ({ o:x, ok:x === a })) }; }
  if (type === 'cls') { const it = fresh(u.items.filter((i) => /^[MHL]$/.test(i.x))); if (!it) return null; return { type, u, it, opts:['M', 'H', 'L'].map((x) => ({ o:x, ok:x === it.x })) }; }
  if (type === 'order' || type === 'lorder') { const it = fresh(ss); if (!it) return null; let bank; do { bank = shuffle(it.tok.map((w, i) => ({ w, i }))); } while (bank.map((x) => x.w).join('') === it.th && it.tok.length > 1 && new Set(it.tok).size > 1 && Math.random() < 0.95); return { type, u, it, bank, built:[] }; }
  if (type === 'gap') {
    const it = fresh(ss); if (!it) return null;
    const idx = it.tok.map((w, i) => i), long = idx.filter((i) => it.tok[i].length > 1), k = pick(long.length ? long : idx), ans = it.tok[k];
    const words = [...new Set(u.sents.flatMap((x) => x.tok).concat(u.items.map((x) => x.th), lvlPool.map((x) => x.th)))].filter((w) => w !== ans && !it.tok.includes(w) && w.length <= 14 && !/\s/.test(w));
    return { type, u, it, k, opts:shuffle([ans].concat(shuffle(words).slice(0, 3))).map((w) => ({ o:w, ok:w === ans })) };
  }
  if (type === 'match') {
    const okm = u.items.filter((x) => !used.q.has('match|' + qid(x))), f = unused(okm), pickd = [], means = new Set(), ths = new Set();
    for (const x of shuffle(f).concat(reuse ? shuffle(okm.filter((y) => !f.includes(y))) : [])) { const m = mean(x); if (means.has(m) || ths.has(x.th)) continue; means.add(m); ths.add(x.th); pickd.push(x); if (pickd.length === 4) break; }
    if (pickd.length < 4) return null; pickd.forEach((x) => { used.item.add(qid(x)); used.q.add('match|' + qid(x)); }); used.recent = pickd.map(qid);
    return { type, u, items:pickd, left:shuffle(pickd), right:shuffle(pickd), sel:null, got:[], miss:0 };
  }
  if (type === 'rule') { const r = fresh(ruleCombos()); if (!r) return null; const ans = toneRule(r.c, r.live, r.short, r.mark); return { type, u, c:r.c, mark:r.mark, live:r.live, short:r.short, ans, opts:TONES.map((x) => ({ o:x, ok:x === ans })) }; }
  return null;
}
function buildQs(units, n, force, prev) {
  prev = prev || new Set();
  const qs = [], used = { item:new Set(), q:new Set(), recent:[] }, dead = new Set(); let guard = 0;
  const typesOf = (u) => (force ? [[force, 1]] : availTypes(u)).filter((x) => !dead.has(u.id + '|' + x[0]));
  // first pass: only words and sentences not yet used; second pass (small units): same word, new question type
  [false, true].forEach((reuse) => {
    dead.clear(); guard = 0;
    while (qs.length < n && guard++ < n * 40) {
      const live = units.filter((u) => typesOf(u).length); if (!live.length) break;
      const u = pick(live), ty = typesOf(u), type = wpick(ty), last = qs[qs.length - 1];
      if (last && last.type === type && ty.length > 2 && Math.random() < 0.7) continue;
      const q = makeQ(type, u, used, prev, reuse);
      if (q) qs.push(q); else dead.add(u.id + '|' + type);
    }
  });
  qs.used = used.item;
  return qs;
}
const resetQ = (q) => { const c = Object.assign({}, q, { built:[], got:[], miss:0, sel:null, gone:null, hinted:false }); if (c.opts) c.opts = shuffle(c.opts); if (c.bank) c.bank = shuffle(c.bank); if (c.left) { c.left = shuffle(c.left); c.right = shuffle(c.right); } if (q.type === 'match') c.it = null; return c; };
function startSes(mode, id) {
  let units, force = null, back;
  if (mode === 'test') { const lv = LEVELS.find((l) => String(l.id) === String(id)); if (!lv) return null; units = lv.units; back = 'level-' + lv.id; }
  else if (mode === 'rule') { units = [{ id:'rule', level:2, items:[], sents:[], rule:1 }]; force = 'rule'; back = 'script-drill'; }
  else if (mode === 'cls') { units = [{ id:'cls', level:2, items:scriptCons(), sents:[] }]; force = 'cls'; back = 'script-drill'; }
  else if (mode === 'mistakes') { if (!MIS || String(MIS.id) !== String(id)) return null; const qs = shuffle(MIS.qs.map(resetQ)); return { mode, id, qs, i:0, ok:0, total:qs.length, state:'ask', back:MIS.back, streak:0, best:0, pts:0, missed:[] }; }
  else { const u = UNIT[id]; if (!u) return null; units = [u]; back = 'unit-' + u.id; }
  const key = mode + ':' + id, qs = buildQs(units, MODE_N[mode] || 10, force, ASKED[key]);
  ASKED[key] = qs.used;
  return { mode, id, qs, i:0, ok:0, total:qs.length, state:'ask', back, streak:0, best:0, pts:0, missed:[] };
}
function viewRun(mode, id) {
  if (!SES || SES.mode !== mode || String(SES.id) !== String(id)) SES = startSes(mode, id);
  if (!SES || !SES.qs.length) return viewHome();
  if (SES.i >= SES.qs.length) return viewResult();
  const q = SES.qs[SES.i];
  const fb = SES.state === 'fb', bump = fb && SES.lastOk ? ' bump' : '', done = SES.i + (fb ? 1 : 0);
  let b = '<div class="runbar"><a class="ib" href="#' + SES.back + '" aria-label="close">' + ic('x') + '</a><div class="bar"><i style="width:' + Math.round(100 * done / SES.qs.length) + '%"></i></div><span class="qn">' + (SES.i + 1) + '/' + SES.qs.length + '</span>' +
    '<button class="ib sfx' + (S.settings.sfx === false ? ' off' : '') + '" data-act="sfx" aria-label="' + esc(S.settings.sfx === false ? t('soundOff') : t('soundOn')) + '" aria-pressed="' + (S.settings.sfx !== false) + '">' + ic('spk') + '</button></div>';
  b += '<div class="score2"><span class="pts' + bump + '" aria-label="' + esc(t('points')) + '">' + ic('star') + SES.pts + '</span>' + (SES.streak >= 2 ? '<span class="streak' + bump + '">' + ic('flame') + SES.streak + '</span>' : '') + '</div>';
  b += '<section class="qcard' + (fb ? '' : ' enter') + '">' + renderQ(q) + '</section>';
  if (!fb && SES.mode !== 'test' && q.type !== 'match' && !q.hinted) b += '<button class="hint" data-act="hint">' + ic('bulb') + esc(t('hint')) + '</button>';
  if (fb) b += '<div class="fb ' + (SES.lastOk ? 'ok' : 'bad') + '" role="status"><div class="fbt">' + esc(SES.lastOk ? t('correct') : t('incorrect')) + (SES.lastOk && SES.gain ? '<span class="gain">+' + SES.gain + '</span>' : '') + '</div>' + (SES.comboMsg ? '<div class="combo">' + ic('flame') + esc(SES.comboMsg) + '</div>' : '') + (SES.fbHTML || '') + '<button class="btn wide" data-act="next">' + esc(t('next')) + '</button></div>';
  return '<main class="run">' + b + '</main>';
}
const optBtn = (i, label, cls) => '<button class="opt ' + (cls || '') + '" data-act="ans" data-i="' + i + '"' + (SES.state === 'fb' || cls === 'gone' ? ' disabled' : '') + '><span class="key" aria-hidden="true">' + (i + 1) + '</span>' + label + '</button>';
const stCls = (q, i) => (SES.state !== 'fb' ? (q.gone === i ? 'gone' : '') : q.opts[i].ok ? 'right' : SES.chosen === i ? 'wrong' : 'dim');
function renderQ(q) {
  const lvl = q.u.level || 1, fb = SES.state === 'fb';
  const auto = () => { if (SES.state === 'ask' && !SES.played) { SES.autoplay = true; SES.autoplayText = sayOf(q.it); SES.played = true; } };
  const toneOpts = () => '<div class="opts">' + q.opts.map((o, i) => optBtn(i, contour(o.o) + '<span class="tn ' + o.o + '" style="font-weight:600">' + esc(t('tone_' + o.o)) + '</span>', stCls(q, i))).join('') + '</div>';
  switch (q.type) {
    case 'th2m': auto(); return '<p class="qh">' + esc(t('qTh2m')) + '</p><div class="prompt"><div class="pth" lang="th">' + esc(q.it.th) + '</div>' + roHTML(q.it.ro, lvl) + '<div>' + spkBtn(sayOf(q.it)) + '</div></div><div class="opts two">' + q.opts.map((o, i) => optBtn(i, '<span>' + meanHTML(o.o) + '</span>', stCls(q, i))).join('') + '</div>';
    case 'm2th': return '<p class="qh">' + esc(t('qM2th')) + '</p><div class="prompt"><div class="pmean">' + meanHTML(q.it) + '</div></div><div class="opts two">' + q.opts.map((o, i) => optBtn(i, '<span><span class="oth" lang="th">' + esc(o.o.th) + '</span>' + (showRo(lvl) || fb ? '<span class="sub ro">' + roColor(o.o.ro) + '</span>' : '') + '</span>', stCls(q, i))).join('') + '</div>';
    case 'listen': auto(); return '<p class="qh">' + esc(t('qListen')) + '</p><div class="prompt"><button class="bigspk" data-act="say" data-say="' + esc(sayOf(q.it)) + '" aria-label="' + esc(t('tapPlay')) + '">' + ic('spk') + '</button></div><div class="opts two">' + q.opts.map((o, i) => optBtn(i, '<span class="oth" lang="th">' + esc(o.o.th) + '</span>', stCls(q, i))).join('') + '</div>';
    case 'tone': return '<p class="qh">' + esc(t('qTone')) + '</p><div class="prompt"><div class="pth" lang="th">' + esc(q.it.th) + '</div><div class="mn">' + meanHTML(q.it) + '</div><div>' + spkBtn(sayOf(q.it)) + '</div></div>' + toneOpts();
    case 'cls': return '<p class="qh">' + esc(t('qCls')) + '</p><div class="prompt"><div class="pth huge" lang="th">' + esc(q.it.th) + '</div><span class="ro">' + roColor(q.it.ro) + '</span><div>' + spkBtn(sayOf(q.it)) + '</div></div><div class="opts">' + q.opts.map((o, i) => optBtn(i, esc(t('cls_' + o.o)), stCls(q, i))).join('') + '</div>';
    case 'rule': return '<p class="qh">' + esc(t('qRule')) + '</p><div class="prompt rule"><div><b>' + esc(t('cls_' + q.c)) + '</b></div><div>' + esc(q.live ? t('live') : q.short ? t('deadShort') : t('deadLong')) + '</div><div>' + esc(t('markLbl')) + ': <b>' + esc(q.mark ? MARKN[q.mark] : t('noMark')) + '</b></div></div>' + toneOpts();
    case 'gap': return '<p class="qh">' + esc(t('qGap')) + '</p><div class="prompt"><div class="gapline" lang="th">' + q.it.tok.map((w, i) => (i === q.k ? '<span class="gapslot' + (fb ? (SES.lastOk ? ' ok' : ' bad') : '') + '">' + (fb ? esc(w) : '&nbsp;') + '</span>' : esc(w))).join(' ') + '</div><div class="mn">' + meanHTML(q.it) + '</div></div><div class="opts two">' + q.opts.map((o, i) => optBtn(i, '<span class="oth" lang="th">' + esc(o.o) + '</span>', stCls(q, i))).join('') + '</div>';
    case 'lorder':
    case 'order': if (q.type === 'lorder' && SES.state === 'ask' && !SES.played) { SES.autoplay = true; SES.autoplayText = q.it.th; SES.played = true; }
      return '<p class="qh">' + esc(t(q.type === 'lorder' ? 'qLorder' : 'qOrder')) + '</p><div class="prompt">' + (q.type === 'lorder' ? '<button class="bigspk" data-act="say" data-say="' + esc(q.it.th) + '" aria-label="' + esc(t('tapPlay')) + '">' + ic('spk') + '</button>' : '<div class="pmean">' + meanHTML(q.it) + '</div>') + '</div>' +
      '<div class="built">' + q.built.map((bi, k) => '<button class="tile on" lang="th" data-act="untile" data-k="' + k + '"' + (fb ? ' disabled' : '') + '>' + esc(q.bank[bi].w) + '</button>').join('') + '</div>' +
      '<div class="bank">' + q.bank.map((x, i) => (q.built.includes(i) ? '<span class="tile ghost" lang="th">' + esc(x.w) + '</span>' : '<button class="tile" lang="th" data-act="tile" data-i="' + i + '"' + (fb ? ' disabled' : '') + '>' + esc(x.w) + '</button>')).join('') + '</div>' +
      (fb ? '' : '<button class="btn wide" data-act="checkOrder"' + (q.built.length === q.bank.length ? '' : ' disabled') + '>' + esc(t('check')) + '</button>');
    case 'match': {
      const btn = (side, it, i) => '<button class="mt' + (q.got.includes(it.key) ? ' got' : '') + (q.sel && q.sel.s === side && q.sel.i === i ? ' sel' : '') + '" data-act="m' + side + '" data-i="' + i + '"' + (q.got.includes(it.key) ? ' disabled' : '') + '>' + (side === 'L' ? '<span class="oth" lang="th">' + esc(it.th) + '</span>' : meanHTML(it)) + '</button>';
      return '<p class="qh">' + esc(t('qMatch')) + '</p><div class="match"><div class="col">' + q.left.map((it, i) => btn('L', it, i)).join('') + '</div><div class="col">' + q.right.map((it, i) => btn('R', it, i)).join('') + '</div></div>';
    }
  }
  return '';
}
let AC = null;
function sfx(ok) {
  if (S.settings.sfx === false) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    (ok ? [[660, 0], [990, 0.09]] : [[196, 0], [147, 0.11]]).forEach(([f, d]) => {
      const o = AC.createOscillator(), g = AC.createGain(), t0 = AC.currentTime + d;
      o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(ok ? 0.16 : 0.2, t0 + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + (ok ? 0.25 : 0.2));
      o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + 0.3);
    });
  } catch (e) { /* no audio */ }
}
function feedback(ok, q) {
  SES.state = 'fb'; SES.lastOk = ok;
  let h = '';
  if (q.it) h = '<div class="fbans"><span class="fth" lang="th">' + esc(q.it.tok ? q.it.tok.join(' ') : q.it.th) + '</span><span class="ro">' + roColor(q.it.ro) + '</span>' + spkBtn(q.it.tok ? q.it.th : sayOf(q.it)) + '<div style="width:100%">' + meanHTML(q.it) + '</div></div>';
  if ((q.type === 'tone' && !ok) || q.type === 'rule') h = '<div class="fbans">' + esc(t('answerWas')) + ' ' + contour(q.ans) + '<b class="tn ' + q.ans + '">' + esc(t('tone_' + q.ans)) + '</b>' + (q.it ? ' <span class="ro">' + roColor(q.it.ro) + '</span>' : '') + '</div>';
  SES.fbHTML = h; SES.comboMsg = ''; SES.gain = 0;
  if (ok) { SES.ok++; SES.streak++; SES.best = Math.max(SES.best, SES.streak); SES.gain = q.hinted ? 5 : 10 + Math.min(SES.streak - 1, 5) * 2; SES.pts += SES.gain; if ([3, 5, 10, 15, 20].includes(SES.streak)) SES.comboMsg = t('combo', { n:SES.streak }); }
  else { SES.streak = 0; SES.missed.push(q); }
  grade(q.it && !q.it.tok ? q.it : null, ok);
  try { if (navigator.vibrate) navigator.vibrate(ok ? 15 : [30, 40, 30]); } catch (e) { /* ignore */ }
  sfx(ok);
  if (ok && q.it) { const w = q.it.tok ? q.it.th : sayOf(q.it); setTimeout(() => speak(w), S.settings.sfx === false ? 0 : 320); }
}
function viewResult() {
  const s = SES, base = s.mode === 'practice' ? s.qs.length : s.total, pct = Math.round(100 * s.ok / Math.max(1, base)), need = s.mode === 'test' ? 85 : 80;
  let msg = '', btns = '';
  if (!s.saved) {
    s.saved = true;
    if (s.mode === 'quiz') { const u = UNIT[s.id]; const st = S.units[u.id] = S.units[u.id] || {}; st.best = Math.max(st.best || 0, pct); if (pct >= need) { st.done = true; addToDeck(u.items); s.bk = 'quiz'; } }
    if (s.mode === 'practice') addToDeck(UNIT[s.id].items);
    if (s.missed.length && s.mode !== 'mistakes') MIS = { id:s.mode + '-' + s.id, back:s.back, qs:s.missed.slice() };
    if (s.mode === 'test' && pct >= need) { const lv = LEVELS.find((l) => String(l.id) === String(s.id)); S.tested[lv.id] = true; addToDeck(lv.units.flatMap((u) => u.items), 3); s.bk = 'test'; }
    save();
    if (s.bk) autoBackup(s.bk);
  }
  if (s.mode === 'quiz') {
    const u = UNIT[s.id], nx = ORDER[u.g + 1];
    if (pct >= need) { msg = t('passed'); btns = (nx ? '<a class="btn tea" href="#unit-' + nx.id + '">' + esc(t('nextUnit')) + '</a>' : '') + '<a class="btn line" href="#level-' + u.level + '">' + esc(t('level')) + ' ' + u.level + '</a>'; }
    else { msg = t('failed', { p:need }); btns = '<button class="btn tea" data-act="retry">' + esc(t('tryAgain')) + '</button><a class="btn line" href="#unit-' + u.id + '">' + esc(t('backUnit')) + '</a>'; }
  } else if (s.mode === 'practice') {
    msg = t('practiceDone'); btns = '<a class="btn tea" href="#run-quiz-' + s.id + '">' + esc(t('quiz')) + '</a><button class="btn line" data-act="retry">' + esc(t('practice')) + '</button><a class="btn line" href="#unit-' + s.id + '">' + esc(t('backUnit')) + '</a>';
  } else if (s.mode === 'test') {
    if (pct >= need) { msg = t('testPassed'); btns = '<a class="btn tea" href="#level-' + s.id + '">' + esc(t('level')) + ' ' + s.id + '</a>'; }
    else { msg = t('failed', { p:need }); btns = '<button class="btn tea" data-act="retry">' + esc(t('tryAgain')) + '</button><a class="btn line" href="#level-' + s.id + '">' + esc(t('level')) + ' ' + s.id + '</a>'; }
  } else if (s.mode === 'mistakes') { msg = t('mistakesDone'); btns = '<a class="btn tea" href="#' + s.back + '">' + esc(t('next')) + '</a>'; }
  else btns = '<button class="btn tea" data-act="retry">' + esc(t('tryAgain')) + '</button><a class="btn line" href="#script-drill">' + esc(t('drills')) + '</a>';
  if (s.missed.length && s.mode !== 'mistakes' && MIS) btns = '<a class="btn' + (pct >= need && s.mode !== 'practice' ? ' line' : ' tea') + '" href="#run-mistakes-' + MIS.id + '">' + esc(t('practiseMistakes', { n:s.missed.length })) + '</a>' + btns.replace('btn tea', pct >= need && s.mode !== 'practice' ? 'btn tea' : 'btn line');
  const stars = pct >= 95 ? 3 : pct >= 80 ? 2 : pct >= 50 ? 1 : 0;
  const seen = new Set(), miss = s.missed.filter((q) => q.it && !seen.has(qid(q.it)) && seen.add(qid(q.it))).map((q) => q.it);
  let b = '<main class="result"><div class="stars" aria-label="' + stars + '/3">' + [0, 1, 2].map((i) => '<span class="' + (i < stars ? 'on' : '') + '" style="animation-delay:' + (0.35 + i * 0.18) + 's">★</span>').join('') + '</div>' +
    '<div class="score" data-to="' + pct + '">' + pct + '%</div><p style="color:var(--soft)">' + s.ok + ' / ' + base + '</p>' +
    '<div class="rstats"><span><b>★ ' + s.pts + '</b> ' + esc(t('points')) + '</span><span><b>' + ic('flame') + s.best + '</b> ' + esc(t('bestStreak')) + '</span></div>' +
    '<p style="font-size:18px">' + esc(s.missed.length ? msg : (msg ? msg + ' ' : '') + t('noMistakes')) + '</p><div class="stack">' + btns + '</div>';
  if (miss.length) b += '<h2 class="sec" style="text-align:left;margin-top:30px">' + esc(t('toWork')) + '</h2><div class="rows" style="text-align:left">' + miss.map((it) => '<div class="row" data-act="say" data-say="' + esc(it.tok ? it.th : sayOf(it)) + '"><div class="meta"><div class="th" lang="th">' + esc(it.tok ? it.tok.join(' ') : it.th) + '</div><span class="ro">' + roColor(it.ro) + '</span><div class="mn">' + meanHTML(it) + '</div></div><span class="spk">' + ic('spk') + '</span></div>').join('') + '</div>';
  return b + '</main>';
}

// ---------- review ----------
let REV = null;
function viewReview() {
  const dk = dueKeys(), deck = Object.keys(S.srs).filter((k) => KEY[k]), mastered = deck.filter((k) => S.srs[k].b >= 5).length;
  let b = S.settings.revTip ? '' : '<div class="rvtip"><b>' + esc(t('rvTipT')) + '</b><p>' + esc(t('rvTip')) + '</p><button class="btn line" data-act="revTip">' + esc(t('rvTipOk')) + '</button></div>';
  b += '<div style="padding-top:22px"><div class="big">' + dk.length + '</div><p style="margin:4px 0 16px;color:var(--soft)">' + esc(t('due')) + '</p>';
  if (!deck.length) b += '<p>' + esc(t('deckEmpty')) + '</p>';
  else if (dk.length) b += '<a class="btn tea" href="#rev-due">' + esc(t('reviewNow')) + '</a>';
  else b += '<p>' + esc(t('noDue')) + '</p><a class="btn line" href="#rev-extra">' + esc(t('reviewExtra')) + '</a>';
  b += '</div><div class="figs"><div><b>' + deck.length + '</b><span>' + esc(t('inDeck')) + '</span></div><div><b>' + mastered + '</b><span>' + esc(t('mastered')) + '</span></div><div><b>' + streak() + '</b><span>' + esc(t('streak')) + '</span></div></div>';
  const bx = [0, 0, 0, 0, 0, 0, 0, 0, 0]; deck.forEach((k) => bx[S.srs[k].b]++); const mx = Math.max(1, ...bx);
  b += '<h2 class="sec">' + esc(t('boxes')) + '</h2><div class="boxes">' + bx.slice(1).map((n, i) => '<div class="bx"><span>' + n + '</span><i style="height:' + Math.round(80 * n / mx) + '%"></i><small>' + (i + 1) + '</small></div>').join('') + '</div>';
  return shell(t('review'), b);
}
function viewRev(kind) {
  if (!REV || REV.kind !== kind) {
    let keys = kind === 'due' ? dueKeys() : Object.keys(S.srs).filter((k) => KEY[k]).sort((a, b) => S.srs[a].b - S.srs[b].b).slice(0, 40);
    REV = { kind, keys:shuffle(keys).slice(0, 20), i:0, show:false, again:new Set() };
  }
  if (!REV.keys.length) { REV = null; return viewReview(); }
  if (REV.i >= REV.keys.length) { REV = null; return '<main class="result"><div class="score">' + ic('check') + '</div><h1>' + esc(t('reviewDone')) + '</h1><div class="stack"><a class="btn tea" href="#review">' + esc(t('review')) + '</a><a class="btn line" href="#home">' + esc(t('home')) + '</a></div></main>'; }
  const it = KEY[REV.keys[REV.i]], lvl = UNIT[it.unit] ? UNIT[it.unit].level : 3;
  if (!REV.show && !REV.played) { REV.played = true; setTimeout(() => speak(sayOf(it)), 200); }
  let b = '<div class="runbar"><a class="ib" href="#review" aria-label="close">' + ic('x') + '</a><div class="bar"><i style="width:' + Math.round(100 * REV.i / REV.keys.length) + '%"></i></div><span style="font-size:14px;color:var(--soft)">' + (REV.i + 1) + '/' + REV.keys.length + '</span></div>';
  b += '<div class="flash" data-act="' + (REV.show ? 'say' : 'flip') + '" data-say="' + esc(sayOf(it)) + '"><div class="pth" lang="th">' + esc(it.th) + '</div>';
  b += REV.show ? '<span class="ro">' + roColor(it.ro) + '</span><div class="prompt" style="border:0;padding:6px 0"><div class="pmean">' + meanHTML(it) + '</div></div>' : roHTML(it.ro, lvl);
  b += '</div><p class="rvq">' + esc(REV.show ? t('rvRate') : t('rvAsk')) + '</p>';
  b += REV.show ? '<div class="grades">' + [['rForgot', 0], ['rHard', 1], ['rGood', 2], ['rEasy', 3]].map(([k, g]) => '<button class="gr g' + g + '" data-act="rg" data-g="' + g + '"><b>' + esc(t(k)) + '</b><span class="key" aria-hidden="true">' + (g + 1) + '</span></button>').join('') + '</div>' : '<button class="btn tea wide" data-act="flip">' + esc(t('showAnswer')) + '</button>';
  return '<main class="run">' + b + '</main>';
}
function revGrade(g) {
  const k = REV.keys[REV.i], c = S.srs[k];
  if (g === 0) { c.b = 1; c.due = Date.now(); if (!REV.again.has(k)) { REV.again.add(k); REV.keys.push(k); } }
  else if (g === 1) { c.b = Math.max(1, c.b); c.due = Date.now() + Math.max(1, INT[c.b] / 2) * DAY; }
  else { c.b = Math.min(8, c.b + (g === 3 ? 2 : 1)); c.due = Date.now() + INT[c.b] * DAY; }
  tally(g > 0); save(); REV.i++; REV.show = false; REV.played = false; render();
}

// ---------- script ----------
function viewScript(tab) {
  const tabs = [['cons', t('consonants')], ['vowels', t('vowels')], ['rules', t('toneRules')], ['drill', t('drills')]];
  let b = '<nav class="seg">' + tabs.map((x) => '<a href="#script-' + x[0] + '" class="' + (tab === x[0] ? 'on' : '') + '">' + esc(x[1]) + '</a>').join('') + '</nav>';
  if (tab === 'cons') {
    const cons = scriptCons();
    b += '<div class="cls-key"><span><i style="background:var(--t-low)"></i>' + esc(t('cls_M')) + '</span><span><i style="background:var(--t-falling)"></i>' + esc(t('cls_H')) + '</span><span><i style="background:var(--t-rising)"></i>' + esc(t('cls_L')) + '</span></div>';
    ['M', 'H', 'L'].forEach((c) => { const g = cons.filter((i) => i.x === c); b += '<h2 class="sec">' + esc(t('cls_' + c)) + ', ' + g.length + '</h2><div class="glyphs">' + g.map((it) => '<div class="glyph c' + c + '" data-act="gpop" data-g="' + glyphList().indexOf(it) + '" role="button" tabindex="0">' + trStars(it) + '<div class="gl" lang="th">' + esc(it.th) + '</div><div class="ro">' + roColor(it.ro) + '</div><div class="small">' + meanHTML(it) + '</div></div>').join('') + '</div>'; });
  } else if (tab === 'vowels') {
    ORDER.filter((u) => u.vow).forEach((u) => { b += '<h2 class="sec">' + esc(tx(u.t)) + '</h2><div class="glyphs">' + u.items.map((it) => '<div class="glyph" data-act="gpop" data-g="' + glyphList().indexOf(it) + '" role="button" tabindex="0">' + trStars(it) + '<div class="gl" lang="th">' + esc(it.th) + '</div><div class="ro">' + esc(it.ro) + '</div><div class="small">' + meanHTML(it) + '</div></div>').join('') + '</div>'; });
  } else if (tab === 'rules') {
    const cell = (c, live, short, m) => { const x = toneRule(c, live, short, m); return '<td class="tn ' + x + '">' + esc(t('tone_' + x).split(' ')[0]) + '</td>'; };
    b += '<p class="lead">' + esc(t('rulesIntro')) + '</p>' + toneLegend() + '<div class="tablewrap"><table class="rules"><thead><tr><th></th><th style="font-family:var(--ui)">' + esc(t('liveH')) + '</th><th style="font-family:var(--ui)">' + esc(t('deadSH')) + '</th><th style="font-family:var(--ui)">' + esc(t('deadLH')) + '</th><th>ก่</th><th>ก้</th><th>ก๊</th><th>ก๋</th></tr></thead><tbody>';
    ['M', 'H', 'L'].forEach((c) => { b += '<tr><th>' + esc(t('cls_' + c)) + '</th>' + cell(c, 1, 0, '') + cell(c, 0, 1, '') + cell(c, 0, 0, '') + cell(c, 1, 0, '่') + cell(c, 1, 0, '้') + (c === 'M' ? cell(c, 1, 0, '๊') + cell(c, 1, 0, '๋') : '<td>–</td><td>–</td>') + '</tr>'; });
    b += '</tbody></table></div><h2 class="sec">' + esc(t('examples')) + '</h2><p>' + ['กา', 'ขา', 'คา', 'กัด', 'คัด', 'คาด', 'ก่า', 'ค่า', 'ก้า', 'ค้า'].map((w) => '<span class="chip" lang="th" data-act="say" data-say="' + w + '">' + w + '</span>').join(' ') + '</p>';
  } else {
    b += '<div class="drill"><div><h3>' + esc(t('ruleDrill')) + '</h3><p>' + esc(t('drillDesc')) + '</p></div><a class="btn tea" href="#run-rule-0">' + esc(t('start')) + '</a></div>';
    b += '<div class="drill"><div><h3>' + esc(t('clsDrill')) + '</h3><p>' + esc(t('drillDesc')) + '</p></div><a class="btn tea" href="#run-cls-0">' + esc(t('start')) + '</a></div>';
  }
  const gp = GPOP != null && glyphList()[GPOP];
  if (gp) b += '<div class="gsheet-bg" data-act="gclose"></div><div class="gsheet" role="dialog" aria-modal="true" aria-label="' + esc(gp.th) + '"><button class="ib gx" data-act="gclose" aria-label="close">' + ic('x') + '</button>' +
    letterPic(gp) + '<div class="gbig' + (gp.x ? ' c' + gp.x : '') + '" lang="th">' + esc(gp.th) + '</div><div class="ro">' + roColor(gp.ro) + '</div><div class="gmean">' + meanHTML(gp) + (gp.x ? ' · ' + esc(t('cls_' + gp.x)) : '') + '</div>' +
    '<div class="gbtns"><button class="btn line" data-act="say" data-say="' + esc(sayOf(gp)) + '">' + ic('spk') + esc(t('listen')) + '</button><a class="btn tea" href="#trace-' + GPOP + (trPass(gp, false) && !trPass(gp, true) ? '-h' : '') + '">' + ic('pen') + esc(t('writeT')) + '</a></div>' + trProg(gp) + '</div>';
  return shell(t('script'), b);
}

// ---------- tracing ----------
let GPOP = null, GLIST = null, TRS = null, TR_SPOKE = null;
// Illustration of each consonant's name word (ก ไก่ = chicken), shown above the letter in the Script panel.
const letterPic = (it) => { const svg = it.x && typeof letterSVG === 'function' ? letterSVG(it.th) : ''; if (!svg) return ''; const word = (sayOf(it).split(' ')[1] || ''); return '<div class="gpic" aria-hidden="true">' + svg + (word ? '<span class="gword" lang="th">' + esc(word) + '</span>' : '') + '</div>'; };
const glyphList = () => GLIST || (GLIST = scriptCons().concat(ORDER.filter((u) => u.vow).flatMap((u) => u.items)));
const glyphText = (it) => (it.x ? it.th : sayOf(it));
const hasStrokes = (it) => !!(window.THAI_STROKES || {})[glyphText(it)];
const TR_PASS = 55;
const trBest = (it, hand) => (S.trace || {})[(hand ? 'h:' : '') + it.th];
const trPass = (it, hand) => (trBest(it, hand) || 0) >= TR_PASS;
const trDone = (it) => trPass(it, false) && trPass(it, true);
const starsOf = (sc) => (sc >= 90 ? 3 : sc >= 75 ? 2 : sc >= TR_PASS ? 1 : 0);
const trProg = (it) => '<div class="trprog">' + [false, true].map((h) => '<span class="' + (trPass(it, h) ? 'ok' : '') + '">' + (trPass(it, h) ? '✓ ' : '○ ') + esc(t(h ? 'handT' : 'tradT')) + (trBest(it, h) != null ? ' · ' + trBest(it, h) : '') + '</span>').join('') + '</div>';
const trStars = (it) => { if (!trDone(it)) return (trBest(it, false) != null || trBest(it, true) != null) ? '<span class="gst half" aria-hidden="true">½</span>' : ''; const b = Math.min(trBest(it, false), trBest(it, true)); if (b == null) return ''; const n = b >= 90 ? 3 : b >= 75 ? 2 : b >= 55 ? 1 : 0; return '<span class="gst" aria-label="' + n + '/3">' + '★'.repeat(n) + '<i>' + '★'.repeat(3 - n) + '</i></span>'; };
function viewTrace(i, hand) {
  const GL = glyphList(), it = GL[i]; if (!it) return viewScript('cons');
  const guide = S.settings.trGuide !== false, done = trDone(it), nx = GL[i + 1];
  const tab = (h) => '<a href="#trace-' + i + (h ? '-h' : '') + '" class="' + (!!hand === h ? 'on' : '') + '">' + (trPass(it, h) ? '<i class="ck">✓</i> ' : '') + esc(t(h ? 'handT' : 'tradT')) + '</a>';
  let b = '<nav class="seg trseg">' + tab(false) + tab(true) + '</nav>';
  b += '<div class="trhead"><div><div class="ro">' + roColor(it.ro) + '</div><div class="mn">' + meanHTML(it) + '</div></div>' + spkBtn(sayOf(it)) + '</div>';
  b += '<p class="note">' + esc(t(hand ? 'trHelpArrows' : 'trHelp')) + '</p>';
  b += '<div class="trpad"><canvas id="trc" aria-label="' + esc(t('writeT')) + ' ' + esc(glyphText(it)) + '"></canvas><span id="trtime" class="trtime">0.0 s</span></div>';
  b += '<div class="trbtns' + (hand ? ' three' : '') + '"><button class="btn line" data-act="trClear">' + esc(t('clear')) + '</button>' + (hand ? '<button class="btn line" data-act="trDemo">▶ ' + esc(t('showMe')) + '</button>' : '') + '<button class="btn tea" data-act="trDone">' + esc(t('done')) + '</button></div>';
  b += '<div id="trres"></div>';
  b += '<div class="trnext">' + (nx ? (done ? '<a class="btn tea wide" href="#trace-' + (i + 1) + '">' + esc(t('nextLetter')) + ' <span lang="th">' + esc(nx.th) + '</span> ›</a>' : '<span class="btn line wide locked" aria-disabled="true">' + ic('lock') + esc(t('nextLetter')) + ' <span lang="th">' + esc(nx.th) + '</span></span><p class="note">' + esc(t('trNeedBoth')) + '</p>') : '') + trProg(it) + '</div>';
  b += '<label class="toggle small" style="margin-top:14px"><input type="checkbox" data-chk="trGuide" data-rerender="1"' + (guide ? ' checked' : '') + '> ' + esc(t('guide')) + '</label>';
  if (i > 0) b += '<p style="margin-top:14px"><a class="link" href="#trace-' + (i - 1) + '">‹ ' + esc(t('prevLetter')) + ' <span lang="th">' + esc(GL[i - 1].th) + '</span></a></p>';
  return shell(t('writeT') + ': ' + it.th, b, { back:'script-' + (it.x ? 'cons' : 'vowels') });
}
const TR_FONT = (px) => '400 ' + px + 'px "Noto Sans Thai Looped","Noto Sans Thai","Thonburi","Leelawadee UI",Tahoma,sans-serif';
function initTrace(i, hand) {
  const cv = document.getElementById('trc'); if (!cv || cv.dataset.ready) return; cv.dataset.ready = '1';
  const txt0 = glyphText(glyphList()[i]);
  // wait for the looped Thai font so the guide matches the letters on screen
  if (document.fonts && document.fonts.load) document.fonts.load(TR_FONT(64), txt0).then(() => setupTrace(cv, i, hand), () => setupTrace(cv, i, hand)); else setupTrace(cv, i, hand);
}
function setupTrace(cv, i, hand) {
  if (!document.body.contains(cv)) return;
  const it = glyphList()[i], txt = glyphText(it), size = Math.min(cv.parentElement.clientWidth || 340, 440), dpr = window.devicePixelRatio || 1, N = 110;
  cv.style.width = cv.style.height = size + 'px'; cv.width = cv.height = Math.round(size * dpr); cv.style.touchAction = 'none';
  const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const css = getComputedStyle(document.documentElement), col = (v, d) => (css.getPropertyValue(v) || d).trim() || d;
  // fit the letter inside the pad
  const fit = (c, sz) => { let px = sz * 0.7; c.font = TR_FONT(px); let m = c.measureText(txt); const w = (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) || m.width, h = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) || px; const k = Math.min(sz * 0.74 / w, sz * 0.74 / h); px *= k; c.font = TR_FONT(px); m = c.measureText(txt); const x = (sz - ((m.actualBoundingBoxRight || m.width) - (m.actualBoundingBoxLeft || 0))) / 2 + (m.actualBoundingBoxLeft || 0), y = (sz - ((m.actualBoundingBoxAscent || px * 0.7) + (m.actualBoundingBoxDescent || 0))) / 2 + (m.actualBoundingBoxAscent || px * 0.7); return { px, x, y }; };
  const SK = hand ? (window.THAI_STROKES || {})[txt] : null, GW = 5.5, HR = 7, sc = size / 100;
  const L = SK ? { px:GW / 0.09 * sc } : fit(ctx, size), pen = SK ? GW * sc : Math.max(7, L.px * 0.085);
  // stroke guides: sampled points (box units) for arrows and the demo
  let SP = null;
  if (SK) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden'); document.body.appendChild(svg);
    SP = SK.map((st) => { const pe = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pe.setAttribute('d', st.d); svg.appendChild(pe); const len = pe.getTotalLength(), pts = []; for (let l = 0; l <= len; l += 1) { const q = pe.getPointAtLength(l); pts.push({ x:q.x, y:q.y, l }); } return { d:st.d, h:st.h, len, pts, path:new Path2D(st.d) }; });
    svg.remove();
  }
  // letter mask on a small grid
  const oc = document.createElement('canvas'); oc.width = oc.height = N; const ox = oc.getContext('2d');
  if (SP) { ox.setTransform(N / 100, 0, 0, N / 100, 0, 0); ox.lineCap = ox.lineJoin = 'round'; ox.lineWidth = GW; ox.strokeStyle = '#000'; SP.forEach((st) => ox.stroke(st.path)); ox.setTransform(1, 0, 0, 1, 0, 0); }
  else { ox.fillStyle = '#000'; ox.font = TR_FONT(L.px * N / size); ox.textBaseline = 'alphabetic'; ox.fillText(txt, L.x * N / size, L.y * N / size); }
  const grid = (c) => { const d = c.getContext('2d').getImageData(0, 0, N, N).data, g = new Uint8Array(N * N); for (let k = 0; k < N * N; k++) g[k] = d[k * 4 + 3] > 60 ? 1 : 0; return g; };
  const dil = (g, r) => { const o = new Uint8Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (g[y * N + x]) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < N && Y < N) o[Y * N + X] = 1; } return o; };
  const M = grid(oc), Mok = dil(M, 3), Mtight = dil(M, 1), mCount = M.reduce((a, v) => a + v, 0);
  TRS = { i, hand:!!hand, strokes:[], t0:0, t1:0, done:false, size, pen, L, N, M, Mok, Mtight, mCount, txt, raf:0, SP, demo:null };
  const arrow = (x, y, a, r) => { ctx.beginPath(); ctx.moveTo(x - Math.cos(a - 0.6) * r, y - Math.sin(a - 0.6) * r); ctx.lineTo(x, y); ctx.lineTo(x - Math.cos(a + 0.6) * r, y - Math.sin(a + 0.6) * r); ctx.stroke(); };
  const drawGuide = () => {
    if (!SP) { ctx.font = TR_FONT(L.px); ctx.textBaseline = 'alphabetic'; ctx.fillText(txt, L.x, L.y); return; }
    ctx.save(); ctx.scale(sc, sc); ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = GW; ctx.strokeStyle = ctx.fillStyle; SP.forEach((st) => ctx.stroke(st.path)); ctx.restore();
  };
  const drawArrows = () => {
    const tea = col('--tea', '#1f7fc4'), okc = col('--ok', '#1d8a5f');
    SP.forEach((st, si) => {
      ctx.strokeStyle = tea; ctx.lineWidth = Math.max(1.6, sc * 0.75); ctx.lineCap = ctx.lineJoin = 'round';
      for (let l = st.h ? Math.round(2 * Math.PI * HR) + 4 : 8; l < st.len - 5; l += 13) { const a = st.pts[Math.max(0, l - 2)], b = st.pts[Math.min(st.pts.length - 1, l + 2)]; arrow(st.pts[l].x * sc, st.pts[l].y * sc, Math.atan2(b.y - a.y, b.x - a.x), 2.6 * sc); }
      const p0 = st.pts[0], hx = st.h ? st.pts[Math.round(Math.PI * HR)] : p0, cx = st.h ? (p0.x + hx.x) / 2 : p0.x, cy = st.h ? (p0.y + hx.y) / 2 : p0.y, many = SP.length > 1;
      ctx.fillStyle = okc; ctx.beginPath(); ctx.arc(cx * sc, cy * sc, (many ? 4.2 : 2.3) * sc, 0, 7); ctx.fill();
      if (many) { ctx.fillStyle = '#fff'; ctx.font = '700 ' + Math.round(5.2 * sc) + 'px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(si + 1), cx * sc, cy * sc + 0.5); ctx.textAlign = 'start'; }
    });
  };
  const drawDemo = () => {
    const D = TRS.demo; if (!D) return; let left = (performance.now() - D.t0) / 1000 * 70;
    ctx.save(); ctx.scale(sc, sc); ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = GW; ctx.strokeStyle = col('--tea', '#1f7fc4'); ctx.globalAlpha = 0.55;
    let tip = null;
    for (const st of SP) { const n = Math.min(st.pts.length, Math.floor(left)); if (n > 1) { ctx.beginPath(); st.pts.slice(0, n).forEach((q, k) => (k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.stroke(); tip = st.pts[n - 1]; } left -= st.pts.length + 25; if (left <= 0) break; }
    ctx.globalAlpha = 1; if (tip) { ctx.fillStyle = col('--tea', '#1f7fc4'); ctx.beginPath(); ctx.arc(tip.x, tip.y, GW * 0.75, 0, 7); ctx.fill(); }
    ctx.restore();
    if (left > 0) { TRS.demo = null; setTimeout(draw, 500); } else requestAnimationFrame(draw);
  };
  const draw = () => {
    ctx.clearRect(0, 0, size, size);
    ctx.strokeStyle = col('--line', '#e6e3ea'); ctx.lineWidth = 1; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(size / 2, 0); ctx.lineTo(size / 2, size); ctx.moveTo(0, size / 2); ctx.lineTo(size, size / 2); ctx.stroke(); ctx.setLineDash([]);
    if (S.settings.trGuide !== false || TRS.done) { ctx.globalAlpha = TRS.done ? 0.22 : 0.16; ctx.fillStyle = col('--ink', '#1c2031'); drawGuide(); ctx.globalAlpha = 1; if (SP && !TRS.done) drawArrows(); }
    if (SP && TRS.demo) drawDemo();
    ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = pen;
    const ok = col('--ok', '#1d8a5f'), bad = col('--bad', '#cf3a3a'), ink = col('--tea', '#1f7fc4');
    TRS.strokes.forEach((st) => { for (let k = 1; k < st.length; k++) { const a = st[k - 1], c = st[k]; let sc = ink; if (TRS.done) { const gx = Math.min(N - 1, Math.max(0, Math.round((a.x + c.x) / 2 * N / size))), gy = Math.min(N - 1, Math.max(0, Math.round((a.y + c.y) / 2 * N / size))); sc = Mok[gy * N + gx] ? ok : bad; } ctx.strokeStyle = sc; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); ctx.stroke(); } if (st.length === 1) { ctx.fillStyle = TRS.done ? ok : ink; ctx.beginPath(); ctx.arc(st[0].x, st[0].y, pen / 2, 0, 7); ctx.fill(); } });
  };
  TRS.draw = draw; draw();
  TRS.startDemo = () => { if (!SP || TRS.done) return; TRS.demo = { t0:performance.now() }; draw(); };
  const pos = (e) => { const r = cv.getBoundingClientRect(); return { x:(e.clientX - r.left) * size / r.width, y:(e.clientY - r.top) * size / r.height }; };
  const tick = () => { const el = document.getElementById('trtime'); if (!el || !TRS || TRS.done) return; el.textContent = ((performance.now() - TRS.t0) / 1000).toFixed(1) + ' s'; TRS.raf = requestAnimationFrame(tick); };
  let cur = null;
  cv.addEventListener('pointerdown', (e) => { if (TRS.done) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); if (!TRS.t0) { TRS.t0 = performance.now(); tick(); } cur = [pos(e)]; TRS.strokes.push(cur); draw(); });
  cv.addEventListener('pointermove', (e) => { if (!cur) return; e.preventDefault(); const p = pos(e), l = cur[cur.length - 1]; if (Math.hypot(p.x - l.x, p.y - l.y) > 1.5) { cur.push(p); draw(); } });
  const up = () => { if (cur) { cur = null; TRS.t1 = performance.now(); } };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', up);
}
function trNextBtns(it, i, hand, stars) {
  const GL = glyphList(), nx = GL[i + 1], other = !trPass(it, !hand);
  let h = '<button class="btn line" data-act="trClear">' + esc(t('tryAgain')) + '</button>';
  if (stars >= 1 && other) h += '<a class="btn tea" href="#trace-' + i + (hand ? '' : '-h') + '">' + esc(t('trNow', { m:t(hand ? 'tradT' : 'handT') })) + ' ›</a>';
  else if (trDone(it) && nx) h += '<a class="btn tea" href="#trace-' + (i + 1) + '">' + esc(t('nextLetter')) + ' <span lang="th">' + esc(nx.th) + '</span> ›</a>';
  else if (trDone(it)) h += '<a class="btn tea" href="#script-' + (it.x ? 'cons' : 'vowels') + '">' + esc(t('next')) + '</a>';
  return h + (trDone(it) ? '' : '<p class="note">' + esc(t('trNeedBoth')) + '</p>');
}
function traceScore() {
  if (!TRS || TRS.done) return;
  const R = document.getElementById('trres');
  if (!TRS.strokes.length) { if (R) R.innerHTML = '<p class="note badc">' + esc(t('trMore')) + '</p>'; return; }
  const { N, size, pen, M, Mok, mCount } = TRS;
  const uc = document.createElement('canvas'); uc.width = uc.height = N; const u = uc.getContext('2d');
  u.lineCap = u.lineJoin = 'round'; u.lineWidth = pen * N / size; u.strokeStyle = u.fillStyle = '#000';
  TRS.strokes.forEach((st) => { u.beginPath(); st.forEach((p, k) => (k ? u.lineTo(p.x * N / size, p.y * N / size) : u.moveTo(p.x * N / size, p.y * N / size))); if (st.length === 1) u.arc(st[0].x * N / size, st[0].y * N / size, u.lineWidth / 2, 0, 7); st.length === 1 ? u.fill() : u.stroke(); });
  const d = u.getImageData(0, 0, N, N).data, U = new Uint8Array(N * N); for (let k = 0; k < N * N; k++) U[k] = d[k * 4 + 3] > 60 ? 1 : 0;
  const Ud = new Uint8Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (U[y * N + x]) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < N && Y < N) Ud[Y * N + X] = 1; }
  // coverage: how much of the letter was traced; precision: how much ink stayed on the letter (tight margin);
  // excess: scribbling or shading puts down far more ink than the letter has; order (handwriting): follows the guide from start to end
  let cov = 0, uIn = 0, uAll = 0; for (let k = 0; k < N * N; k++) { if (M[k] && Ud[k]) cov++; if (U[k]) { uAll++; if (TRS.Mtight[k]) uIn++; } }
  const coverage = cov / Math.max(1, mCount), precision = uIn / Math.max(1, uAll);
  const inkRatio = uAll / Math.max(1, mCount * 1.25), excessF = inkRatio > 1 ? Math.pow(1 / inkRatio, 1.6) : 1;
  const userLen = TRS.strokes.reduce((a, st) => a + st.reduce((b2, p, k) => b2 + (k ? Math.hypot(p.x - st[k - 1].x, p.y - st[k - 1].y) : 0), 0), 0) * 100 / size;
  let order = 1, lenF = 1;
  if (TRS.SP) {
    const guideLen = TRS.SP.reduce((a, st) => a + st.len, 0); lenF = userLen > guideLen * 1.5 ? Math.pow(guideLen * 1.5 / userLen, 1.4) : 1;
    const up = []; TRS.strokes.forEach((st) => st.forEach((p) => up.push({ x:p.x * 100 / size, y:p.y * 100 / size })));
    const gp = []; TRS.SP.forEach((st) => { for (let l = 0; l < st.pts.length; l += 4) gp.push(st.pts[l]); });
    let prev = -1, good = 0, seen = 0;
    gp.forEach((g) => { let bi = -1, bd = 1e9; for (let k = 0; k < up.length; k++) { const dd = (up[k].x - g.x) ** 2 + (up[k].y - g.y) ** 2; if (dd < bd) { bd = dd; bi = k; } } if (bd > 100) return; seen++; if (bi >= prev - 3) good++; prev = Math.max(prev, bi); });
    order = seen ? good / seen : 0;
    const s0 = TRS.SP[0].pts[0], u0 = up[0]; if (Math.hypot(s0.x - u0.x, s0.y - u0.y) > 16) order *= 0.75;
  }
  const base = TRS.SP ? 0.4 * coverage + 0.3 * precision + 0.3 * order : 0.55 * coverage + 0.45 * precision;
  const acc = Math.max(0, Math.min(1, base * excessF * lenF));
  const secs = Math.max(0.3, ((TRS.t1 || performance.now()) - TRS.t0) / 1000);
  const thick = Math.max(1, TRS.L.px * 0.09 * N / size), pathPx = mCount / thick * size / N, ref = pathPx / 260 + 1;
  const speed = Math.max(0, Math.min(1, (1.6 * ref - secs) / ref));
  const score = Math.round(acc * 80 + (acc >= 0.7 ? speed * 20 : 0)), stars = starsOf(score);
  TRS.done = true; cancelAnimationFrame(TRS.raf); TRS.draw();
  const it = glyphList()[TRS.i]; S.trace = S.trace || {}; const bk = (TRS.hand ? 'h:' : '') + it.th, prevBest = S.trace[bk]; const isBest = prevBest == null || score > prevBest; if (isBest) S.trace[bk] = score; tally(stars >= 2); save();
  sfx(stars >= 2); try { if (navigator.vibrate) navigator.vibrate(stars >= 2 ? 15 : [30, 40, 30]); } catch (e) { /* ignore */ }
  const msg = coverage < 0.5 ? t('trMore') : (excessF < 0.8 || lenF < 0.8) ? t('trMessy') : (TRS.SP && order < 0.7) ? t('trOrder') : stars === 3 ? t('trGreat') : stars >= 1 ? t('trGood') : t('trKeep');
  const tm = document.getElementById('trtime'); if (tm) tm.textContent = secs.toFixed(1) + ' s';
  if (R) R.innerHTML = '<div class="trscore"><div class="stars">' + [0, 1, 2].map((k) => '<span class="' + (k < stars ? 'on' : '') + '" style="animation-delay:' + (0.1 + k * 0.15) + 's">★</span>').join('') + '</div>' +
    '<div class="trnum">' + score + '<small>/100</small></div><p>' + esc(msg) + (isBest && prevBest != null ? ' <b class="newbest">' + esc(t('newBest')) + '</b>' : '') + '</p>' +
    '<dl><div><dt>' + esc(t('accuracyL')) + '</dt><dd>' + Math.round(acc * 100) + '%</dd></div><div><dt>' + esc(t('timeL')) + '</dt><dd>' + secs.toFixed(1) + ' s</dd></div><div><dt>' + esc(t('bestL')) + '</dt><dd>' + Math.max(score, prevBest || 0) + '</dd></div></dl>' +
    '<div class="trnextbtns">' + trNextBtns(it, TRS.i, TRS.hand, stars) + '</div></div>';
  const nb = document.querySelector('.trnext'); if (nb) nb.outerHTML = '';
  const tabs = document.querySelectorAll('.trseg a'); tabs.forEach((a, k) => { if (trPass(it, k === 1) && !a.querySelector('.ck')) a.insertAdjacentHTML('afterbegin', '<i class="ck">✓</i> '); });
  const box = R && R.firstChild; if (box && box.scrollIntoView) setTimeout(() => box.scrollIntoView({ behavior:'smooth', block:'nearest' }), 60);
}

// ---------- words ----------
let DQ = '', DICT = null, WMODE = 'words', PTOPIC = '';
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ʉ/g, 'ue').replace(/ɛ/g, 'ae').replace(/ɔ/g, 'aw').replace(/ə/g, 'oe');
const srch = (it) => norm(it.th + ' ' + it.ro + ' ' + it.ro.replace(/[\s-]/g, '') + ' ' + it.en + ' ' + it.tl + ' ' + (it.zh || '') + ' ' + toTrad(it.zh || '') + ' ' + (it.ja || ''));
function dictIndex() {
  if (DICT) return DICT; const seen = new Set(); DICT = { words:[], phrases:[] };
  ORDER.forEach((u) => u.items.concat(u.sents).forEach((it) => { const k = it.th + '|' + it.en; if (seen.has(k)) return; seen.add(k); DICT.words.push({ it, u, s:srch(it) }); }));
  PHRASES.forEach((it) => DICT.phrases.push({ it, s:srch(it) }));
  return DICT;
}
const viewWords = () => {
  const idx = dictIndex();
  const seg = '<div class="wseg" role="tablist">' + [['words', t('vocabTab'), idx.words.length], ['phrases', t('phrases'), idx.phrases.length]].map((x) => '<button role="tab" aria-selected="' + (WMODE === x[0]) + '" class="' + (WMODE === x[0] ? 'on' : '') + '" data-act="wmode" data-v="' + x[0] + '">' + esc(x[1]) + '<span>' + x[2] + '</span></button>').join('') + '</div>';
  return shell(t('words'), seg + '<input id="dq" class="search" type="search" placeholder="' + esc(t('searchPh')) + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + esc(t('searchPh')) + '"><div id="dres"></div>');
};
const phraseRow = (it) => '<div class="row sent" data-act="say" data-say="' + esc(it.th) + '"><div class="meta"><div class="th" lang="th">' + esc(it.tok.join(' ')) + '</div><span class="ro">' + roColor(it.ro) + '</span><div class="mn">' + meanHTML(it) + '</div></div><span class="spk">' + ic('spk') + '</span></div>';
function wordSearch() {
  const el = document.getElementById('dres'); if (!el) return;
  const q = norm(DQ.trim()), idx = dictIndex();
  if (WMODE === 'phrases') {
    const chips = '<div class="ptopics">' + [['', t('allTopics')]].concat(PTOPICS.map((tp) => [tp.id, t('pt_' + tp.id)])).map((x) => '<button class="pill' + (PTOPIC === x[0] ? ' on' : '') + '" data-act="ptopic" data-v="' + x[0] + '">' + esc(x[1]) + '</button>').join('') + '</div>';
    const res = idx.phrases.filter((d) => (!PTOPIC || d.it.topic === PTOPIC) && (!q || d.s.includes(q)));
    let h = chips + '<p class="note">' + (q ? res.length + ' ' + esc(t('results')) : esc(t('phrasesSub'))) + '</p>';
    PTOPICS.forEach((tp) => { const g = res.filter((d) => d.it.topic === tp.id); if (g.length) h += '<h2 class="sec">' + esc(t('pt_' + tp.id)) + ' <span class="pth2" lang="th">' + esc(tp.th) + '</span></h2><div class="rows">' + g.map((d) => phraseRow(d.it)).join('') + '</div>'; });
    el.innerHTML = h; return;
  }
  const res = q ? idx.words.filter((d) => d.s.includes(q)) : idx.words.filter((d, i) => i % 23 === 0);
  el.innerHTML = '<p class="note">' + (q ? res.length + ' ' + esc(t('results')) : idx.words.length + ' ' + esc(t('wordsN'))) + '</p><div class="rows">' + res.slice(0, 120).map((d) => '<div class="row" data-act="say" data-say="' + esc(d.it.tok ? d.it.th : sayOf(d.it)) + '"><div class="meta"><div class="th" lang="th" style="font-size:22px">' + esc(d.it.tok ? d.it.tok.join(' ') : d.it.th) + '</div><span class="ro">' + roColor(d.it.ro) + '</span><div class="mn">' + meanHTML(d.it) + '</div><a class="from" href="#unit-' + d.u.id + '">' + esc(t('level')) + ' ' + d.u.level + ': ' + esc(tx(d.u.t)) + '</a></div><span class="spk">' + ic('spk') + '</span></div>').join('') + '</div>';
}

// ---------- progress ----------
function viewProgress() {
  const deck = Object.keys(S.srs).filter((k) => KEY[k]), acc = S.stats.n ? Math.round(100 * S.stats.ok / S.stats.n) : 0;
  let b = '<div class="figs"><div><b>' + streak() + '</b><span>' + esc(t('streak')) + '</span></div><div><b>' + deck.length + '</b><span>' + esc(t('wordsLearned')) + '</span></div><div><b>' + acc + '%</b><span>' + esc(t('accuracy')) + '</span></div></div>';
  const cells = [], d = new Date(); d.setDate(d.getDate() - 27);
  for (let i = 0; i < 28; i++) { const n = S.stats.days[dkey(d)] || 0; cells.push('<i class="h' + (n === 0 ? 0 : n < 15 ? 1 : n < 40 ? 2 : 3) + '" title="' + dkey(d) + ': ' + n + '"></i>'); d.setDate(d.getDate() + 1); }
  b += '<h2 class="sec">' + esc(t('last28')) + '</h2><div class="heat">' + cells.join('') + '</div><h2 class="sec">' + esc(t('unitsDone')) + ': ' + ORDER.filter(unitDone).length + '/' + ORDER.length + '</h2>';
  LEVELS.forEach((lv) => { const n = lv.units.filter(unitDone).length; b += '<div class="lvrow"><div class="top2"><span>' + esc(t('level')) + ' ' + lv.id + ': ' + esc(tx(lv.t)) + '</span><span style="color:var(--soft)">' + n + '/' + lv.units.length + '</span></div><div class="bar" style="margin-top:8px"><i style="width:' + Math.round(100 * n / lv.units.length) + '%"></i></div></div>'; });
  return shell(t('progress'), b, { back:'' });
}

// ---------- prefs ----------
let RESET_ARM = false;
function viewPrefs() {
  const opt = (k, v, label) => '<button class="pill' + (String(S.settings[k]) === String(v) ? ' on' : '') + '" data-act="set" data-k="' + k + '" data-v="' + v + '">' + esc(label) + '</button>';
  let b = '<section class="pref"><h2>' + esc(t('accent')) + '</h2><div class="swatches" role="radiogroup" aria-label="' + esc(t('accent')) + '">' + ACCENTS.map((a) => '<button class="sw' + ((S.settings.accent || 'elephant') === a[0] ? ' on' : '') + '" role="radio" aria-checked="' + ((S.settings.accent || 'elephant') === a[0]) + '" data-act="accent" data-v="' + a[0] + '" aria-label="' + esc(t('ac_' + a[0])) + '" title="' + esc(t('ac_' + a[0])) + '"><i style="background:' + a[1] + ';color:' + a[2] + '">' + ic('check') + '</i></button>').join('') + '</div></section>';
  b += '<section class="pref"><h2>' + esc(t('teachLang')) + '</h2><div class="pills">' + opt('lang', 'en', t('langEn')) + opt('lang', 'tl', t('langTl')) + opt('lang', 'zh', t('langZh')) + opt('lang', 'zht', t('langZht')) + opt('lang', 'ja', t('langJa')) + '</div></section>';
  b += '<section class="pref"><h2>' + esc(t('roman')) + '</h2><div class="pills col">' + opt('roman', 'auto', t('roman_auto')) + opt('roman', 'always', t('roman_always')) + opt('roman', 'hidden', t('roman_hidden')) + '</div><p class="note">' + esc(t('toneKey')) + '</p>' + toneLegend() + '</section>';
  b += '<section class="pref"><h2>' + esc(t('speed')) + ': <span id="rv">' + S.settings.rate + '</span>×</h2><input type="range" min="0.5" max="1.2" step="0.05" value="' + S.settings.rate + '" data-in="rate" aria-label="' + esc(t('speed')) + '"><button class="btn line" data-act="say" data-say="สวัสดีค่ะ ยินดีที่ได้รู้จัก">' + ic('spk') + esc(t('testVoice')) + '</button>' +
    '<p class="note ' + (hasTTS() ? 'okc' : 'badc') + '">' + (hasTTS() ? esc(t('voiceOk')) + ' ' + esc(thVoice ? thVoice.name : 'device') : esc(t('voiceNone'))) + '</p>' + (hasTTS() ? '' : '<p class="note">' + esc(t('voiceHelp')) + '</p>') + '</section>';
  b += '<section class="pref"><h2>' + esc(t('aiSec')) + '</h2>' + (viaServer() ? '<p class="note okc">' + esc(t('aiServer')) + '</p>' : inClaude() ? '<p class="note ' + (AI.sample ? 'okc' : '') + '">' + esc(AI.sample ? t('aiVia') : AI.state === 'pending' ? t('connecting') : t('aiNoView')) + '</p>' : '<p class="note">' + esc(t('inClaudeP')) + '</p><a class="btn line" href="' + claudeLink(null) + '" target="_blank" rel="noopener">' + esc(t('openClaude')) + '</a>') + '</section>';
    (AI.sample ? '' : '<label class="note" for="aik">' + esc(t('aiKey')) + '</label><input id="aik" class="txt" type="password" autocomplete="off" value="' + esc(S.settings.aiKey) + '" placeholder="sk-ant-…"><p class="note">' + esc(t('aiKeyHelp')) + '</p><button class="btn line" data-act="saveKey">' + esc(t('save')) + '</button>') + '</section>';
  b += '<section class="pref"><label class="toggle"><input type="checkbox" data-chk="sfx"' + (S.settings.sfx !== false ? ' checked' : '') + '> ' + esc(t('sfx')) + '</label><label class="toggle" style="margin-top:14px"><input type="checkbox" data-chk="unlockAll"' + (S.settings.unlockAll ? ' checked' : '') + '> ' + esc(t('unlockAll')) + '</label></section>';
  b += backupSection();
  b += '<section class="pref"><a class="aboutrow" href="#about">' + ELE('mini', true) + '<span><b>' + esc(t('aboutApp')) + '</b><small>' + esc(t('version')) + ' ' + esc(APP_VER) + '</small></span><span class="chev">' + ic('chev') + '</span></a></section>';
  b += '<section class="pref"><button class="btn bad wide" data-act="reset">' + esc(RESET_ARM ? t('resetConfirm') : t('reset')) + '</button></section>';
  return shell(t('prefs'), b, { back:'' });
}

// ---------- about ----------
const APP_VER = window.THAIPATH_VERSION || 'dev', APP_BUILD = window.THAIPATH_BUILD || '';
function viewAbout() {
  const row = (k, v) => '<div><dt>' + esc(k) + '</dt><dd>' + v + '</dd></div>';
  let b = '<div class="about">' + ELE('logo', true) + '<h1>ThaiPath</h1><p class="tag">' + esc(t('welcome')) + '</p>';
  b += '<dl class="aboutlist">' +
    row(t('version'), esc(APP_VER) + (APP_BUILD ? ' <small>(' + esc(t('build')) + ' ' + esc(APP_BUILD.slice(0, 7)) + ')</small>' : '')) +
    row(t('creator'), '<b>macgon</b>') +
    row(t('course'), esc(t('courseStat', { l:LEVELS.length, u:ORDER.length, w:ALL.length.toLocaleString(), p:PHRASES.length }))) +
    row(t('langsLbl'), 'English, Filipino, 简体中文, 繁體中文, 日本語') +
    row(t('platforms'), 'Android, iPhone, iPad') + '</dl>';
  b += '<p class="note">' + esc(t('offlineNote')) + '</p><p><a class="link" href="privacy.html">' + esc(t('privacyL')) + '</a></p><p class="copy">© ' + new Date().getFullYear() + ' macgon. ' + esc(t('rights')) + '</p></div>';
  return shell(t('about'), b, { back:'prefs' });
}

let BK_CONFIRM = null, BK_ALL = false;
function backupSection() {
  const snaps = lsGet(BKEY, []), log = lsGet(LKEY, []), lastFile = lsGet('thaipath.lastfile', 0);
  let b = '<section class="pref" id="backup"><h2>' + esc(t('bkTitle')) + '</h2>';
  b += '<dl class="bkstat"><div><dt>' + esc(t('bkLast')) + '</dt><dd>' + (snaps[0] ? esc(when(snaps[0].t)) + '<span>' + esc(t('r_' + snaps[0].reason)) + '</span>' : esc(t('bkNever'))) + '</dd></div>' +
    '<div><dt>' + esc(t('bkFileLast')) + '</dt><dd' + (lastFile ? '' : ' class="warn"') + '>' + (lastFile ? esc(when(lastFile)) : esc(t('bkFileNever'))) + '</dd></div></dl>';
  b += '<div class="bkbtns"><button class="btn tea" data-act="bkNow">' + esc(t('bkNow')) + '</button><button class="btn line" data-act="bkFile">' + esc(t('bkFile')) + '</button>' +
    '<label class="btn line" for="bkin">' + esc(t('bkOpen')) + '</label><input id="bkin" type="file" accept=".json,application/json" hidden></div>';
  b += '<label class="toggle" style="margin-top:14px"><input type="checkbox" data-chk="autoBackup"' + (S.settings.autoBackup !== false ? ' checked' : '') + '> ' + esc(t('bkAuto')) + '</label>';
  b += '<h3 class="bkh">' + esc(t('bkSnaps')) + '</h3><p class="note" style="margin-top:0">' + esc(t('bkSnapsNote')) + '</p>';
  if (!snaps.length) b += '<p class="note">' + esc(t('bkNever')) + '</p>';
  else {
    b += '<ul class="snaps">' + (BK_ALL ? snaps : snaps.slice(0, 5)).map((x) => '<li><div class="sm"><b>' + esc(when(x.t)) + '</b><span>' + esc(t('r_' + x.reason)) + '</span><span>' + esc(sumText(x.sum)) + '</span></div>' +
      (BK_CONFIRM === x.id ? '<div class="sure"><p>' + esc(t('bkSure')) + '</p><button class="btn tea" data-act="bkYes" data-id="' + x.id + '">' + esc(t('bkYes')) + '</button><button class="btn line" data-act="bkNo">' + esc(t('bkCancel')) + '</button></div>' : '<button class="btn line sm2" data-act="bkAsk" data-id="' + x.id + '">' + esc(t('bkRestore')) + '</button>') + '</li>').join('') + '</ul>';
    if (!BK_ALL && snaps.length > 5) b += '<button class="link" data-act="bkAll">' + esc(t('bkMore', { n:snaps.length })) + '</button>';
  }
  const ev = (x) => {
    const m = x.type === 'backup' ? t('r_' + x.reason) : x.type === 'fail' ? t('e_fail') : x.type === 'restore' ? t('e_restore', { d:when(x.from) }) : x.type === 'file' ? t('e_file', { f:x.f }) : x.type === 'filefail' ? t('e_filefail') : x.type === 'importfile' ? t('e_importfile', { f:x.f }) : x.type === 'importcode' ? t('e_importcode') : x.type === 'reset' ? t('e_reset') : x.type;
    return '<li class="' + (x.type === 'fail' || x.type === 'filefail' ? 'bad' : '') + '"><time>' + esc(when(x.t)) + '</time><span>' + esc(m) + (x.sum ? ' <em>' + esc(sumText(x.sum)) + '</em>' : '') + '</span></li>';
  };
  b += '<details class="bklog"><summary>' + esc(t('bkLog')) + ' (' + log.length + ')</summary>' + (log.length ? '<ol>' + log.map(ev).join('') + '</ol>' : '<p class="note">' + esc(t('bkLogEmpty')) + '</p>') + '</details>';
  b += '<details class="bklog"><summary>' + esc(t('bkCode')) + '</summary><p class="note">' + esc(t('bkCodeHelp')) + '</p><button class="btn line" data-act="export">' + esc(t('exportBtn')) + '</button><textarea id="imp" class="txt" style="margin:10px 0" placeholder="' + esc(t('importPh')) + '"></textarea><button class="btn line" data-act="import">' + esc(t('importBtn')) + '</button></details>';
  return b + '</section>';
}

// ---------- AI conversation ----------
const AI = { sample:null, dict:null, downloads:null };
const CLAUDE_URL = 'https://claude.ai/artifact/EYHiAQrKuKrkx8Sd4stqF4';
// ThaiPath Talk server (Cloudflare Worker + Google Gemini). Empty = not set up yet.
const TALK_SERVER = (window.THAIPATH_TALK_SERVER || '').replace(/\/+$/, '');
const viaServer = () => !!TALK_SERVER && !inClaude();
const capBrowser = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Browser;
const inClaude = () => !!(window.claude && typeof window.claude.use === 'function');
const claudeLink = (sc) => CLAUDE_URL + '#talk' + (sc ? '-' + sc.id + '-' + curLevel() : '');
try { if (window.claude && typeof window.claude.use === 'function') window.claude.use('downloads').then((d) => { AI.downloads = d || null; }).catch(() => {}); } catch (e) { /* not in Claude */ }
AI.state = 'pending';
const aiDone = (st) => { if (AI.state === 'pending') { AI.state = st; if (['talk', 'prefs'].includes(route()[0])) render(); } };
try {
  if (window.claude && typeof window.claude.use === 'function') {
    window.claude.use('sample').then((s) => { AI.sample = s || null; aiDone(s ? 'ready' : 'none'); }, () => aiDone('none'));
    setTimeout(() => aiDone('none'), 12000);
  } else AI.state = 'none';
} catch (e) { AI.state = 'none'; }
const aiReady = () => !!AI.sample || viaServer();
const AI_ERR = { not_granted:'aiNotGranted', sampling_disabled:'aiDisabled', session_expired:'aiSignIn', capability_disabled:'aiNoView', not_declared:'aiNoView' };
function aiErrText(e) { const c = e && e.code; if (c === 'offline') return t('aiOffline'); if (c === 'update_app') return t('aiUpdate'); if (c === 'rate_limited') return t(e.reason === 'usage_limit' ? 'aiLimit' : e.reason === 'daily' ? 'aiDaily' : 'aiBusy'); if (AI_ERR[c]) { if (c !== 'session_expired') AI.blocked = c; return t(AI_ERR[c]); } return t('aiErr'); }
const TALK = { sc:null, msgs:[], busy:false, err:'' };
function curLevel() { if (TALK.lvl) return TALK.lvl; const nu = nextUnit(); return nu ? nu.level : 6; }
function knownWords() {
  const done = ORDER.filter((u) => unitDone(u) && u.kind !== 'glyph'); const src = (done.length ? done : ORDER.filter((u) => u.level === 1 && !u.kind)).flatMap((u) => u.items);
  return shuffle(src).slice(0, 60).map((i) => i.th).join(', ');
}
function buildPrompt(sc) {
  const lvl = curLevel(), LN = { en:'English', tl:'Filipino', zh:'Simplified Chinese', zht:'Traditional Chinese (Taiwan style)', ja:'Japanese' }, lang = LN[L()] || 'English', xk = ['zh', 'zht', 'ja'].includes(L()) ? L() : '';
  const lines = TALK.msgs.map((m) => (m.who === 'ai' ? 'Ploy: ' + m.th : 'Learner: ' + m.text)).join('\n');
  return 'You are Ploy (พลอย), a warm, patient Thai woman from Bangkok chatting with a Thai learner inside the ThaiPath app.\n' +
    'Situation: ' + sc.brief + '\n' +
    'Learner level: ' + lvl + ' of 6 (1 = beginner who knows greetings and numbers, 3 = daily-life basics, 6 = near fluent). Words they have studied include: ' + knownWords() + '.\n' +
    'Rules:\n- Reply ONLY in Thai, 1 or 2 short spoken sentences, as a female speaker (ค่ะ/คะ). Levels 1-2: very simple, mostly words from the list. Levels 5-6: natural and idiomatic.\n' +
    '- Stay in the situation and end with a question or prompt so the learner can answer.\n' +
    '- Romanize in this exact style: hyphens between syllables of one word, spaces between words, tone marks on the vowel (mid: none, low: à, falling: â, high: á, rising: ǎ), long vowels doubled, special vowels ʉ ɛ ɔ ə, bp for ป, dt for ต, g for ก, k for ข/ค, p for พ/ผ, t for ท/ถ. Example: สวัสดีค่ะ = sà-wàt-dii kâ; ไปไหนมาคะ = bpai nǎi maa ká.\n' +
    '- Look at the learner’s LAST message. If it has a mistake, sounds unnatural, or is not in Thai, set ok=false and give a natural Thai version they could have said, its romanization, and one short friendly sentence in ' + lang + ' explaining why. If it was good Thai, set ok=true and leave the other fields empty.\n' +
    '- Give 3 short replies the learner could say next, at their level.\n' +
    '- Translations: "en" in English, "tl" in Filipino (Tagalog-based, natural everyday Filipino)' + (xk ? ', "' + xk + '" in natural ' + lang : '') + '.\n' +
    'Return ONLY this JSON, nothing else:\n{"reply":{"th":"","ro":"","en":"","tl":""' + (xk ? ',"' + xk + '":""' : '') + '},"check":{"ok":true,"th":"","ro":"","note":""},"next":[{"th":"","ro":"","en":"","tl":""}]}\n\n' +
    (lines ? 'Conversation so far:\n' + lines + '\n\nWrite Ploy’s next turn.' : 'Start the conversation now with a short greeting that fits the situation. Set "check" to null.');
}
// A random ID for this install, so the server can apply a fair daily limit per device. It identifies nothing else.
function deviceId() {
  try { let id = localStorage.getItem('thaipath.dev'); if (!id || !/^[a-zA-Z0-9-]{16,64}$/.test(id)) { id = (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)); localStorage.setItem('thaipath.dev', id); } return id; } catch (e) { return 'tmp-' + Date.now().toString(36) + '-000000000000'; }
}
// What the server needs to write Ploy's turn: the situation, level, language and the chat. Ploy's instructions live on the server.
function talkPayload(sc) {
  return { scene:sc.id, level:curLevel(), lang:L(), known:knownWords().split(', ').filter(Boolean), msgs:TALK.msgs.map((m) => ({ who:m.who === 'ai' ? 'ai' : 'me', text:String(m.who === 'ai' ? m.th : m.text || '').slice(0, 280) })), device:deviceId() };
}
async function askAI(prompt, payload) {
  if (AI.sample) { const r = await AI.sample(prompt, { cache:false, modelTier:'default' }); return r.text; }
  if (viaServer()) {
    if (navigator.onLine === false) throw { code:'offline' };
    let res;
    try { res = await fetch(TALK_SERVER + '/chat', { method:'POST', headers:{ 'content-type':'application/json', 'x-thaipath':'v3' }, body:JSON.stringify(payload) }); }
    catch (e) { throw { code:'offline' }; }
    if (res.status === 429) { let d = {}; try { d = await res.json(); } catch (e) { /* no body */ } throw { code:'rate_limited', reason:d.scope === 'burst' ? 'busy' : 'daily' }; }
    if (res.status === 410) throw { code:'update_app' };
    if (!res.ok) throw { code:'upstream_error' };
    const d = await res.json(); if (!d.text) throw { code:'upstream_error' };
    return d.text;
  }
  throw { code:'sampling_disabled' };
}
function parseAI(txt) { const a = txt.indexOf('{'), b = txt.lastIndexOf('}'); if (a < 0 || b < a) throw { code:'parse' }; return JSON.parse(txt.slice(a, b + 1)); }
// ---------- voice input (speech to text) ----------
const STT = { state:'idle', partial:'', final:'', rec:null, mode:null };
const capSTT = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SpeechRecognition;
const webRec = () => (window.top === window.self ? window.SpeechRecognition || window.webkitSpeechRecognition : null);
try { if (window.claude && typeof window.claude.use === 'function') window.claude.use('dictation').then((d) => { AI.dict = d || null; if (route()[0] === 'talk') render(); }).catch(() => {}); } catch (e) { /* not in Claude */ }
const sttOK = () => !!(capSTT() || webRec() || AI.dict);
const sttLang = () => (S.settings.voiceLang === 'en' ? 'en-US' : 'th-TH');
function setPartial(txt) { STT.partial = txt; const el = document.getElementById('vpartial'); if (el) el.textContent = txt; const ta = document.getElementById('msgin'); if (ta && STT.mode === 'dictate') ta.value = (TALK.draft ? TALK.draft + ' ' : '') + txt; }
function sttFinish() {
  const text = (STT.final + ' ' + (STT.final ? '' : STT.partial)).trim(); const mode = STT.mode;
  STT.state = 'idle'; STT.rec = null; STT.partial = ''; STT.final = ''; STT.mode = null;
  if (!text) { if (mode === 'voice') TALK.err = t('notHeard'); render(); return; }
  if (mode === 'dictate') { TALK.draft = (TALK.draft ? TALK.draft + ' ' : '') + text; render(); return; }
  sendMsg(text);
}
function sttStart(mode) {
  stopSpeak(); TALK.err = ''; STT.mode = mode; STT.partial = ''; STT.final = ''; STT.state = 'listening';
  const fail = (e) => { STT.state = 'idle'; STT.mode = null; TALK.err = e && /denied|not_granted|not-allowed|permission/i.test(String(e.code || e.error || e.message || e)) ? t('micDenied') : t('notHeard'); render(); };
  const cap = capSTT();
  if (cap) {
    render();
    Promise.resolve(cap.requestPermissions ? cap.requestPermissions() : null).then(() => cap.start({ language:sttLang(), maxResults:1, partialResults:false, popup:false }))
      .then((r) => { STT.final = (r && r.matches && r.matches[0]) || ''; sttFinish(); }, fail);
    return;
  }
  const R = webRec();
  if (R) {
    try {
      const rec = new R(); rec.lang = sttLang(); rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
      rec.onresult = (ev) => { let fin = '', mid = ''; for (const r of ev.results) (r.isFinal ? (fin += r[0].transcript) : (mid += r[0].transcript)); STT.final = fin; setPartial(fin + mid); };
      rec.onerror = (ev) => { if (ev.error !== 'no-speech' && ev.error !== 'aborted') { STT.rec = null; fail(ev); } };
      rec.onend = () => { if (STT.rec === rec) sttFinish(); };
      STT.rec = rec; rec.start(); render();
    } catch (e) { fail(e); }
    return;
  }
  if (AI.dict) {
    const d = AI.dict;
    if (!STT.dictBound) { STT.dictBound = true; d.onPartial(({ text }) => setPartial((STT.final ? STT.final + ' ' : '') + text)); d.onFinal(({ text }) => { STT.final = (STT.final ? STT.final + ' ' : '') + text; setPartial(STT.final); }); d.onState(({ state }) => { if (state === 'idle' && STT.state === 'listening' && STT.mode) sttFinish(); }); }
    d.start().catch(fail); render();
    return;
  }
  STT.state = 'idle'; STT.mode = null; TALK.err = t('noMic'); render();
}
function sttStop() {
  if (STT.rec) { try { STT.rec.stop(); } catch (e) { sttFinish(); } return; }
  if (capSTT()) { try { capSTT().stop(); } catch (e) { /* ignore */ } return; }
  if (AI.dict) { AI.dict.stop().then(() => { if (STT.mode) sttFinish(); }, () => { if (STT.mode) sttFinish(); }); }
}
function micTap(mode) {
  if (STT.state === 'listening') { sttStop(); return; }
  if (TALK.speaking) { TALK.speaking = false; stopSpeak(); }
  if (TALK.busy) return;
  sttStart(mode);
}
function afterReply(text) {
  const voice = S.settings.talkMode === 'voice';
  if (!voice) { speak(text); return; }
  TALK.speaking = true; render();
  speak(text, () => {
    if (!TALK.speaking) return; TALK.speaking = false;
    if (S.settings.handsFree !== false && route()[0] === 'talk' && route()[1] && (capSTT() || webRec())) sttStart('voice'); else render();
  });
}

async function aiTurn() {
  if (TALK.busy || !TALK.sc) return;
  TALK.busy = true; TALK.err = ''; render();
  try {
    const out = parseAI(await askAI(buildPrompt(TALK.sc), talkPayload(TALK.sc)));
    const last = TALK.msgs[TALK.msgs.length - 1];
    if (last && last.who === 'me' && out.check) last.check = out.check;
    const r = out.reply || {};
    TALK.msgs.push({ who:'ai', th:String(r.th || ''), ro:String(r.ro || ''), en:String(r.en || ''), tl:String(r.tl || ''), zh:String(r.zh || ''), zht:String(r.zht || ''), ja:String(r.ja || ''), next:Array.isArray(out.next) ? out.next.slice(0, 3) : [] });
    tally(true); save();
    TALK.reply = String(r.th || '');
  } catch (e) { TALK.err = aiErrText(e); }
  TALK.busy = false; render();
  if (TALK.reply) { const x = TALK.reply; TALK.reply = ''; afterReply(x); }
}
function sendMsg(text) {
  text = (text || '').trim(); if (!text || TALK.busy) return;
  TALK.msgs.push({ who:'me', text }); aiTurn();
}
function claudeCard() {
  return '<div class="offline"><h3>' + esc(t(capBrowser() ? 'panelT' : 'inClaudeT')) + '</h3><p class="note">' + esc(t(capBrowser() ? 'panelP' : 'inClaudeP')) + '</p><a class="btn tea" href="' + claudeLink(null) + '" target="_blank" rel="noopener">' + esc(t('openClaude')) + '</a></div>';
}
function viewTalk() {
  const here = inClaude() || viaServer();
  let b = '<section class="ploy"><div class="face" lang="th">พ</div><div><b>' + esc(t('talkTitle')) + '</b><p>' + esc(t('talkSub')) + '</p></div></section>';
  if (!here) b += claudeCard();
  // Talk sends messages to an AI service: say so plainly, and ask once before the first chat (the AI's terms require adult users).
  if (viaServer() && !AI.sample && !S.settings.talkOk) return shell(t('talk'), b + '<section class="talknote" role="note"><h3>' + esc(t('talkNoteT')) + '</h3><p>' + esc(t('talkNote')) + '</p><a class="link" href="privacy.html">' + esc(t('privacyL')) + '</a><button class="btn tea wide" data-act="talkOk">' + esc(t('talkOk')) + '</button></section>');
  b += '<h2 class="sec">' + esc(t('pickScene')) + '</h2><div class="scen">' + SCENES.map((s) => '<a href="' + (here ? '#talk-' + s.id : claudeLink(s)) + '"' + (here ? '' : ' target="_blank" rel="noopener"') + '><span class="ico" lang="th">' + esc(s.th) + '</span><div><div class="t">' + esc(tx(s.t)) + '</div><div class="d">' + esc(tx(s.d)) + '</div></div><span class="chev">' + ic('chev') + '</span></a>').join('') + '</div>';
  if (viaServer() && !AI.sample) b += '<p class="note talkfoot">' + esc(t('talkFoot')) + ' <a class="link" href="privacy.html">' + esc(t('privacyL')) + '</a></p>';
  return shell(t('talk'), b);
}
function msgHTML(m, i) {
  if (m.who === 'me') {
    let h = '<div class="msg me"><div class="bub"><span class="thw">' + esc(m.text) + '</span></div>';
    if (m.check) h += m.check.ok ? '<div><span class="fix good">' + ic('check') + ' ' + esc(t('looksGood')) + '</span></div>' : '<div><div class="fix">' + esc(t('tryThis')) + '<span class="thw" lang="th" data-act="say" data-say="' + esc(m.check.th) + '">' + esc(m.check.th) + '</span><span class="ro">' + roColor(m.check.ro) + '</span>' + (m.check.note ? '<span style="display:block;margin-top:4px;color:var(--soft)">' + esc(m.check.note) + '</span>' : '') + '</div></div>';
    return h + '</div>';
  }
  const lvl = curLevel();
  return '<div class="msg ai"><div class="bub"><span class="thw" lang="th">' + esc(m.th) + '</span>' + (lvl <= 2 || S.settings.roman === 'always' || m.showRo ? '<span class="ro">' + roColor(m.ro) + '</span>' : '') +
    (m.open ? '<span class="tr">' + meanHTML(m) + '</span>' : '') +
    '<span class="acts"><button data-act="say" data-say="' + esc(m.th) + '">' + ic('spk') + esc(t('listen')) + '</button><button data-act="aiMean" data-i="' + i + '">' + ic('eye') + esc(t('showMeaning')) + '</button>' + (lvl > 2 && S.settings.roman !== 'always' && !m.showRo ? '<button data-act="aiRo" data-i="' + i + '">Aa</button>' : '') + '</span></div></div>';
}
function viewChat(id) {
  if (viaServer() && !AI.sample && !S.settings.talkOk) return viewTalk();
  const parts = String(id).split('-'); const sc = SCENES.find((s) => s.id === parts[0]); if (!sc) return viewTalk();
  if (+parts[1] >= 1 && +parts[1] <= 6) TALK.lvl = +parts[1];
  if (!inClaude() && !viaServer()) return shell(tx(sc.t), claudeCard().replace(claudeLink(null), claudeLink(sc)), { back:'talk' });
  if (TALK.sc !== sc) { TALK.sc = sc; TALK.msgs = []; TALK.err = ''; TALK.busy = false; }
  if (!aiReady() || AI.blocked) {
    const pending = AI.state === 'pending' && !AI.blocked;
    return shell(tx(sc.t), '<div class="offline" role="status"><h3>' + esc(pending ? t('connecting') : AI.blocked ? t(AI_ERR[AI.blocked]) : t('aiNoView')) + '</h3><p class="note">' + esc(pending ? t('connectingP') : t('aiHowTo')) + '</p></div>', { back:'talk' });
  }
  if (!TALK.msgs.length && !TALK.busy && !TALK.err) setTimeout(aiTurn, 0);
  const voice = S.settings.talkMode === 'voice', lis = STT.state === 'listening';
  const langSeg = '<span class="vlang" role="group" aria-label="' + esc(t('speakIn')) + '"><button data-act="vlang" data-v="th" class="' + (S.settings.voiceLang !== 'en' ? 'on' : '') + '" lang="th" aria-label="' + esc(t('speakIn')) + ' ไทย">ไทย</button><button data-act="vlang" data-v="en" class="' + (S.settings.voiceLang === 'en' ? 'on' : '') + '" aria-label="' + esc(t('speakIn')) + ' English">EN</button></span>';
  let b = '<div class="chatbar"><nav class="seg"><a href="#talk-' + sc.id + '" data-act="tmode" data-v="chat" class="' + (voice ? '' : 'on') + '">' + esc(t('chatMode')) + '</a><a href="#talk-' + sc.id + '" data-act="tmode" data-v="voice" class="' + (voice ? 'on' : '') + '">' + esc(t('voiceMode')) + '</a></nav>' + (sttOK() ? langSeg : '') + '</div>';
  b += '<div class="chat" id="chatpane" aria-live="polite"><p class="lvl">' + esc(t('levelNow', { n:curLevel() })) + ' · <a class="link" href="#talk">' + esc(t('newTopic')) + '</a></p>' + TALK.msgs.map(msgHTML).join('');
  if (TALK.busy) b += '<div class="typing">' + esc(t('thinking')) + ' <i></i><i></i><i></i></div>';
  if (TALK.err) b += '<p class="err" role="alert">' + esc(TALK.err) + (TALK.msgs.length && TALK.msgs[TALK.msgs.length - 1].who === 'me' && !TALK.busy ? ' <button class="link" data-act="aiRetry">' + esc(t('tryAgain')) + '</button>' : '') + '</p>';
  b += '<span id="chatend"></span></div>';
  if (voice) {
    const st = lis ? 'listening' : TALK.speaking ? 'speaking' : TALK.busy ? 'thinking' : 'idle';
    const label = { listening:t('listening'), speaking:t('speaking'), thinking:t('thinking'), idle:t('tapSpeak') }[st];
    b += '<div class="dock2 voice2">' + (sttOK() ? '<div id="vpartial" class="vpartial thw" aria-live="polite">' + esc(STT.partial || label) + '</div>' : '<p class="note">' + esc(t('noMic')) + '</p>') +
      '<div class="vrow"><span></span><button class="micbig ' + st + '" data-act="mic" data-m="voice" aria-label="' + esc(label) + '"' + (st === 'thinking' || !sttOK() ? ' disabled' : '') + '>' + ic('mic') + '</button>' +
      '<label class="toggle small hf"><input type="checkbox" data-chk="handsFree"' + (S.settings.handsFree !== false ? ' checked' : '') + '> ' + esc(t('handsFreeShort')) + '</label></div></div>';
  } else {
    b += '<div class="dock2"><div class="inrow">' +
      (sttOK() ? '<button class="micsm' + (lis ? ' listening' : '') + '" data-act="mic" data-m="dictate" aria-label="' + esc(t('dictate')) + '">' + ic('mic') + '</button>' : '') +
      '<textarea id="msgin" rows="1" placeholder="' + esc(lis ? t('listening') : t('typeHere')) + '" aria-label="' + esc(t('typeHere')) + '">' + esc(TALK.draft || '') + '</textarea><button class="send" data-act="send" aria-label="' + esc(t('send')) + '"' + (TALK.busy ? ' disabled' : '') + '>' + ic('send') + '</button></div></div>';
  }
  return shell(tx(sc.t), b, { back:'talk', mainClass:'chatpage' });
}

// Talk: fixed frame between the header and the tab bar; the conversation scrolls and shows the latest reply.
function fitChat() {
  const pane = document.getElementById('chatpane'); if (!pane) return;
  const top = document.querySelector('.top'), nav = document.querySelector('.nav'), root = document.documentElement.style;
  if (top) root.setProperty('--toph', top.offsetHeight + 'px'); if (nav) root.setProperty('--navh', nav.offsetHeight + 'px');
  pane.scrollTop = pane.scrollHeight;
}
window.addEventListener('resize', fitChat);
if (window.visualViewport) window.visualViewport.addEventListener('resize', fitChat);
function toast(msg) { const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = msg; document.body.appendChild(el); setTimeout(() => el.remove(), 1900); }

// ---------- events ----------
document.addEventListener('click', (e) => {
  const lk = e.target.closest('a[href^="https://claude.ai/"]');
  if (lk && capBrowser()) { e.preventDefault(); capBrowser().open({ url:lk.href, toolbarColor:'#e0702a', presentationStyle:'popover' }).catch(() => toast(t('aiErr'))); return; }
  const el = e.target.closest('[data-act]'); if (!el) return;
  const a = el.dataset.act;
  if (a === 'reveal') { e.stopPropagation(); el.outerHTML = '<span class="ro">' + roColor(el.dataset.ro) + '</span>'; return; }
  if (a === 'say') { e.stopPropagation(); speak(el.dataset.say); return; }
  if (a === 'onboard') { S.settings.lang = el.dataset.v; S.settings.onboarded = true; save(); render(); return; }
  if (a === 'romanCycle') { const o = ['auto', 'always', 'hidden']; S.settings.roman = o[(o.indexOf(S.settings.roman) + 1) % 3]; save(); toast(t('roman') + ': ' + t('roman_' + S.settings.roman)); render(); return; }
  if (a === 'noteAlt') { NOTE_ALT = !NOTE_ALT; render(); return; }
  if (a === 'wmode') { WMODE = el.dataset.v; PTOPIC = ''; render(); return; }
  if (a === 'ptopic') { PTOPIC = el.dataset.v; wordSearch(); return; }
  if (a === 'set') { S.settings[el.dataset.k] = el.dataset.v; save(); DICT = null; render(); return; }
  if (a === 'flip') { REV.show = true; render(); return; }
  if (a === 'rg') { revGrade(+el.dataset.g); return; }
  if (a === 'gpop') { GPOP = +el.dataset.g; render(); const it = glyphList()[GPOP]; if (it) speak(sayOf(it)); return; }
  if (a === 'gclose') { GPOP = null; render(); return; }
  if (a === 'trDone') { traceScore(); return; }
  if (a === 'trDemo') { if (TRS && TRS.startDemo) TRS.startDemo(); return; }
  if (a === 'trClear') { if (TRS) cancelAnimationFrame(TRS.raf); TRS = null; render(); return; }
  if (a === 'talkOk') { S.settings.talkOk = true; save(); render(); return; }
  if (a === 'revTip') { S.settings.revTip = true; save(); render(); return; }
  if (a === 'retry') { SES = startSes(SES.mode, SES.id); render(); window.scrollTo(0, 0); return; }
  if (a === 'next') { SES.i++; SES.state = 'ask'; SES.played = false; SES.chosen = null; render(); window.scrollTo(0, 0); return; }
  // talk
  if (a === 'send') { const inp = document.getElementById('msgin'); TALK.draft = ''; sendMsg(inp && inp.value); return; }
  if (a === 'sugg') { const last = [...TALK.msgs].reverse().find((m) => m.who === 'ai'); const s = last && last.next[+el.dataset.i]; if (s) { TALK.draft = s.th; render(); const inp = document.getElementById('msgin'); if (inp) inp.focus(); } return; }
  if (a === 'aiMean') { const m = TALK.msgs[+el.dataset.i]; if (m) { m.open = !m.open; render(); } return; }
  if (a === 'aiRo') { const m = TALK.msgs[+el.dataset.i]; if (m) { m.showRo = true; render(); } return; }
  if (a === 'aiRetry') { TALK.err = ''; aiTurn(); return; }
  if (a === 'mic') { e.preventDefault(); micTap(el.dataset.m); return; }
  if (a === 'tmode') { e.preventDefault(); if (STT.state === 'listening') sttStop(); S.settings.talkMode = el.dataset.v; save(); render(); return; }
  if (a === 'vlang') { S.settings.voiceLang = el.dataset.v; save(); render(); return; }
  if (a === 'saveKey') { const v = (document.getElementById('aik') || {}).value || ''; S.settings.aiKey = v.trim(); save(); toast(t('saved')); render(); return; }
  if (a === 'accent') { S.settings.accent = el.dataset.v; S.settings.accentSet = true; save(); applyAccent(); render(); return; }
  if (a === 'bkNow') { toast(snapshot('manual') ? t('bkDone') : t('bkFull')); render(); return; }
  if (a === 'bkFile') { saveFile(); return; }
  if (a === 'bkAsk') { BK_CONFIRM = el.dataset.id; render(); return; }
  if (a === 'bkNo') { BK_CONFIRM = null; render(); return; }
  if (a === 'bkAll') { BK_ALL = true; render(); return; }
  if (a === 'bkYes') { const x = lsGet(BKEY, []).find((y) => y.id === el.dataset.id); BK_CONFIRM = null; if (x) { snapshot('before_restore'); applyBackup(x.data); logEvent('restore', { from:x.t, sum:x.sum }); toast(t('bkRestored')); } render(); return; }
  if (a === 'export') { const code = btoa(unescape(encodeURIComponent(JSON.stringify(Object.assign({}, S, { settings:Object.assign({}, S.settings, { aiKey:'' }) }))))); const ta = document.getElementById('imp'); ta.value = code; ta.select(); try { navigator.clipboard.writeText(code).then(() => toast(t('copied')), () => {}); } catch (err) { /* select is enough */ } return; }
  if (a === 'import') { try { const o = JSON.parse(decodeURIComponent(escape(atob(document.getElementById('imp').value.trim())))); if (!validState(o)) throw 0; snapshot('before_import'); applyBackup(o); logEvent('importcode', { sum:sumOf(o) }); toast(t('imported')); render(); } catch (err) { toast(t('badCode')); } return; }
  if (a === 'reset') { if (!RESET_ARM) { RESET_ARM = true; render(); setTimeout(() => { RESET_ARM = false; }, 6000); return; } RESET_ARM = false; snapshot('before_reset'); logEvent('reset'); const lang = S.settings.lang, key = S.settings.aiKey; S = DEF(); S.settings.lang = lang; S.settings.aiKey = key; S.settings.onboarded = true; save(); go(''); render(); return; }
  if (a === 'sfx') { S.settings.sfx = S.settings.sfx === false; save(); if (S.settings.sfx) sfx(true); render(); return; }
  if (!SES) return;
  const q = SES.qs[SES.i]; if (!q || SES.state === 'fb') return;
  if (a === 'ans') { const i = +el.dataset.i; if (i === q.gone) return; SES.chosen = i; feedback(q.opts[i].ok, q); render(); return; }
  if (a === 'hint') {
    q.hinted = true;
    if (q.opts) { const w = shuffle(q.opts.map((o, i) => i).filter((i) => !q.opts[i].ok)); q.gone = w[0]; }
    else if (q.bank) { const tg = q.it.tok; let k = 0; while (k < q.built.length && q.bank[q.built[k]].w === tg[k]) k++; q.built = q.built.slice(0, k); const bi = q.bank.findIndex((x, i) => x.w === tg[k] && !q.built.includes(i)); if (bi >= 0) { q.built.push(bi); speak(tg[k]); } }
    render(); return;
  }
  if (a === 'tile') { q.built.push(+el.dataset.i); speak(q.bank[+el.dataset.i].w); render(); return; }
  if (a === 'untile') { q.built.splice(+el.dataset.k, 1); render(); return; }
  if (a === 'checkOrder') { feedback(q.built.map((i) => q.bank[i].w).join('') === q.it.th, q); render(); return; }
  if (a === 'mL' || a === 'mR') {
    const side = a === 'mL' ? 'L' : 'R', i = +el.dataset.i, it = side === 'L' ? q.left[i] : q.right[i];
    if (side === 'L') speak(sayOf(it));
    if (!q.sel || q.sel.s === side) { q.sel = { s:side, i }; render(); return; }
    const other = q.sel.s === 'L' ? q.left[q.sel.i] : q.right[q.sel.i];
    if (other.key === it.key) { q.got.push(it.key); q.sel = null; if (q.got.length === q.items.length) { q.it = null; feedback(q.miss <= 1, q); } render(); }
    else { q.miss++; q.sel = null; el.classList.add('shake'); setTimeout(render, 350); }
  }
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'dq') { DQ = e.target.value; wordSearch(); }
  if (e.target.id === 'msgin') TALK.draft = e.target.value;
  if (e.target.dataset.in === 'rate') { S.settings.rate = +e.target.value; const rv = document.getElementById('rv'); if (rv) rv.textContent = S.settings.rate; save(); }
});
document.addEventListener('keydown', (e) => {
  if (GPOP != null && e.key === 'Escape') { GPOP = null; render(); return; }
  if (e.key === 'Enter' && e.target.dataset && e.target.dataset.act === 'gpop') { e.target.click(); return; }
  if (REV && route()[0] === 'rev' && !/INPUT|TEXTAREA/.test(e.target.tagName)) {
    if (!REV.show && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); REV.show = true; render(); return; }
    if (REV.show && /^[1-4]$/.test(e.key)) { revGrade(+e.key - 1); return; }
  }
  if (SES && route()[0] === 'run' && !/INPUT|TEXTAREA/.test(e.target.tagName)) {
    if (SES.state === 'fb' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const n = document.querySelector('[data-act=next]'); if (n) n.click(); return; }
    if (SES.state === 'ask' && /^[1-6]$/.test(e.key)) { const o = document.querySelectorAll('.opt')[+e.key - 1]; if (o && !o.disabled) o.click(); return; }
  } if (e.target.id === 'msgin' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); TALK.draft = ''; sendMsg(e.target.value); } });
document.addEventListener('change', (e) => { if (e.target.id === 'bkin') { openFile(e.target.files && e.target.files[0]); e.target.value = ''; return; } if (e.target.dataset.chk) { S.settings[e.target.dataset.chk] = e.target.checked; save(); if (e.target.dataset.rerender && TRS) { TRS.draw(); } } });
window.addEventListener('hashchange', () => { if (route()[0] !== 'talk' || !route()[1]) { if (STT.state === 'listening') sttStop(); TALK.speaking = false; } });

try { const CA = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App; if (CA) CA.addListener('backButton', () => { if (location.hash && location.hash !== '#home') history.back(); else CA.exitApp(); }); } catch (e) { /* ignore */ }
if ('serviceWorker' in navigator && /^https?:/.test(location.protocol) && !window.Capacitor && window.top === window.self) {
  const hadSW = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js', { updateViaCache:'none' }).then((reg) => { reg.update().catch(() => {}); }).catch(() => {});
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadSW && !reloaded) { reloaded = true; location.reload(); } });
}

window.__TP = { glyphList, get ses() { return SES; }, get trs() { return TRS; }, T, toTrad, PHRASES, PTOPICS, snapshot, autoBackup, applyBackup, lsGet, sumOf, ORDER, ALL, toneOf, toneRule, buildQs, availTypes, startSes, buildPrompt:() => buildPrompt(SCENES[1]), parseAI, roColor };
applyAccent();
autoBackup('daily');
render();
}
