/* Verset du jour : [sourate, verset, texte arabe, sens en français, sens en anglais]
   Les lignes fr/en sont des traductions du sens NON officielles. À relire avant publication. */
const SURAHS={1:["Al-Fatiha","الفاتحة"],2:["Al-Baqara","البقرة"],3:["Al-Imran","آل عمران"],7:["Al-A‘raf","الأعراف"],13:["Ar-Ra‘d","الرعد"],16:["An-Nahl","النحل"],29:["Al-‘Ankabut","العنكبوت"],49:["Al-Hujurat","الحجرات"],51:["Adh-Dhariyat","الذاريات"],55:["Ar-Rahman","الرحمن"],87:["Al-A‘la","الأعلى"],93:["Ad-Duha","الضحى"],94:["Ash-Sharh","الشرح"],99:["Az-Zalzala","الزلزلة"]};
const VERSES=[
[94,5,"فَإِنَّ مَعَ الْعُسْرِ يُسْرًا","Avec la difficulté vient certes une facilité.","So truly, with hardship comes ease."],
[2,152,"فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ","Souvenez-vous de Moi, Je me souviendrai de vous. Remerciez-Moi et ne soyez pas ingrats envers Moi.","Remember Me and I will remember you. Be thankful to Me and do not be ungrateful."],
[93,3,"مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ","Ton Seigneur ne t’a pas abandonné et ne t’a pas pris en aversion.","Your Lord has not forsaken you, nor does He hate you."],
[2,153,"يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ","Ô vous qui croyez, cherchez secours dans la patience et la prière. Allah est avec ceux qui patientent.","You who believe, seek help through patience and prayer. Allah is with those who are patient."],
[55,60,"هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ","La récompense du bien est-elle autre chose que le bien ?","Is the reward for good anything but good?"],
[13,28,"الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ","Ceux qui croient et dont les cœurs s’apaisent au rappel d’Allah. Oui, c’est au rappel d’Allah que les cœurs s’apaisent.","Those who believe and whose hearts find peace in the remembrance of Allah. Truly, in the remembrance of Allah hearts find peace."],
[3,139,"وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ","Ne faiblissez pas et ne vous attristez pas : vous aurez le dessus si vous êtes croyants.","Do not lose heart or grieve: you will have the upper hand if you are believers."],
[93,5,"وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ","Ton Seigneur te donnera certes, et tu seras satisfait.","Your Lord will surely give to you, and you will be content."],
[29,69,"وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ","Ceux qui s’efforcent pour Nous, Nous les guiderons sur Nos chemins. Allah est avec ceux qui font le bien.","Those who strive for Us, We will surely guide to Our ways. Allah is with those who do good."],
[99,7,"فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ","Quiconque fait un bien du poids d’un atome le verra.","Whoever does an atom’s weight of good will see it."],
[2,45,"وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى الْخَاشِعِينَ","Cherchez secours dans la patience et la prière. Elle est certes lourde, sauf pour les humbles.","Seek help through patience and prayer. It is indeed hard, except for the humble."],
[16,128,"إِنَّ اللَّهَ مَعَ الَّذِينَ اتَّقَوا وَّالَّذِينَ هُم مُّحْسِنُونَ","Allah est avec ceux qui Le craignent et ceux qui font le bien.","Allah is with those who are mindful of Him and those who do good."],
[93,11,"وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ","Et le bienfait de ton Seigneur, proclame-le.","And as for the blessing of your Lord, speak of it."],
[7,199,"خُذِ الْعَفْوَ وَأْمُرْ بِالْعُرْفِ وَأَعْرِضْ عَنِ الْجَاهِلِينَ","Pratique le pardon, ordonne le bien et détourne-toi des ignorants.","Be forgiving, enjoin what is right, and turn away from the ignorant."],
[49,10,"إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ ۚ وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُرْحَمُونَ","Les croyants sont des frères : réconciliez donc vos frères, et craignez Allah afin qu’il vous soit fait miséricorde.","The believers are brothers, so make peace between your brothers, and be mindful of Allah so that you may receive mercy."],
[94,6,"إِنَّ مَعَ الْعُسْرِ يُسْرًا","Oui, avec la difficulté vient une facilité.","Truly, with hardship comes ease."],
[1,5,"إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ","C’est Toi seul que nous adorons et Toi seul dont nous implorons le secours.","You alone we worship, and You alone we ask for help."],
[87,14,"قَدْ أَفْلَحَ مَن تَزَكَّىٰ","Il a réussi, celui qui se purifie.","Successful indeed is the one who purifies himself."],
[51,56,"وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ","Je n’ai créé les djinns et les hommes que pour qu’ils M’adorent.","I created jinn and humankind only to worship Me."],
[94,8,"وَإِلَىٰ رَبِّكَ فَارْغَب","Et vers ton Seigneur tourne tes espoirs.","And to your Lord turn with hope."],
[1,2,"الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ","Louange à Allah, Seigneur des mondes.","All praise is due to Allah, Lord of the worlds."]
];
