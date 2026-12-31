const S_EDO=`Nihonbashi|日本橋|Départ au matin sur le pont
Shinagawa|品川|Lever du jour sur la baie
Kawasaki|川崎|Le bac de Rokugo
Kanagawa|神奈川|Les auberges sur la colline
Hodogaya|保土ヶ谷|Le pont de Shinmachi
Totsuka|戸塚|Halte au salon de thé
Fujisawa|藤沢|Le temple au-dessus du pont
Hiratsuka|平塚|Le chemin entre les rizières
Ōiso|大磯|La pluie de Tora
Odawara|小田原|Le passage à gué de la Sakawa
Hakone|箱根|La montagne et le lac
Mishima|三島|Brume du matin
Numazu|沼津|Pleine lune sur la rivière
Hara|原|Le Fuji à l'aube
Yoshiwara|吉原|L'allée de pins
Kanbara|蒲原|Neige à la tombée du soir
Yui|由比|Le col de Satta
Okitsu|興津|La traversée de la rivière
Ejiri|江尻|Les voiliers devant Miho
Fuchū|府中|La rivière Abe
Mariko|鞠子|La maison de thé
Okabe|岡部|Le défilé du mont Utsu
Fujieda|藤枝|Le relais des chevaux
Shimada|島田|Le gué de la rivière Ōi
Kanaya|金谷|L'autre rive de la Ōi
Nissaka|日坂|La pierre du col
Kakegawa|掛川|Vue du mont Akiha
Fukuroi|袋井|Thé sous le grand arbre
Mitsuke|見附|Les barques de la Tenryū
Hamamatsu|浜松|Feu de camp en hiver
Maisaka|舞坂|Le cap d'Imagiri
Arai|荒井|Le bac du seigneur
Shirasuka|白須賀|La mer depuis le col
Futagawa|二川|La plaine aux petits pins
Yoshida|吉田|Le pont de la Toyokawa
Goyu|御油|Les aubergistes insistantes
Akasaka|赤坂|Un soir à l'auberge
Fujikawa|藤川|Le cortège à l'entrée du village
Okazaki|岡崎|Le grand pont
Chiryū|池鯉鮒|La foire aux chevaux
Narumi|鳴海|Les étoffes teintes
Miya|宮|La fête du sanctuaire Atsuta
Kuwana|桑名|Les bateaux de la baie
Yokkaichi|四日市|Coup de vent sur la rivière
Ishiyakushi|石薬師|Le temple au pied des monts
Shōno|庄野|L'averse
Kameyama|亀山|Ciel clair après la neige
Seki|関|Départ avant l'aube
Sakashita|坂下|Les rochers du mont Fudesute
Tsuchiyama|土山|Pluie de printemps
Minakuchi|水口|Les femmes au travail
Ishibe|石部|Danse devant l'auberge
Kusatsu|草津|Les porteurs pressés
Ōtsu|大津|La maison de thé de la source
Kyoto|京都|Le grand pont de Sanjō`.split(`
`).map((a,e)=>{const[s,i,r]=a.split("|");return{n:e+1,o:e+1,f:s,j:i,s:r}}),NUITS=`Le grand pont, entre les entrepôts et le château d'Edo
Les auberges sur pilotis au bord de la baie
Le bac de la rivière Tama
Les maisons de thé de la côte, face à la mer
Le pont et ses auberges à toit de chaume
La lanterne de pierre et la route de Kamakura
Le torii d'Enoshima et le temple sur la colline
La route qui zigzague vers le mont Kōrai
La pluie sur les pins du rivage
Le château, la rivière et le marchand de lanternes
Le poste de contrôle au bord du lac
Le grand sanctuaire et ses lanternes
Le pèlerin au masque de tengu, le long de l'eau
Le Fuji au-dessus des rizières
L'allée de pins, avec le Fuji à gauche
Le village au pied de la montagne
Le sentier de falaise de Satta
Le passage à gué, sous le temple
Le port et la langue de sable de Miho
Les mochis de la rivière Abe
L'auberge à la soupe d'igname
Le défilé d'Utsu et son ruisseau
Le bureau où l'on change de chevaux
La traversée de la rivière Ōi, à dos de porteurs
La montée pavée, au-dessus de l'Ōi
Le col et la pierre qui pleure la nuit
Le pont, le château et les cerfs-volants
La bouilloire sous l'auvent, au bord des champs
Les barques de la rivière Tenryū
Le feu des porteurs sous le grand cèdre
L'embarcadère et les pieux du chenal
La grande barque de cérémonie et le poste de contrôle
La descente vers l'océan
La lande et ses trois musiciennes
Le château en travaux et le long pont
La rue des auberges, à l'heure des clients
La cour de l'auberge et son jardin
L'entrée du bourg et ses trois chiens
Le pont de Yahagi et le château
La foire aux chevaux sous le grand pin
La rue des tissus teints d'Arimatsu
La tour-lanterne et le départ des bateaux
Le château posé sur l'eau
Le coup de vent, et le chapeau qui s'envole
Le temple dans son bosquet, au bout du chemin
L'averse sur la pente
Le cortège qui monte au château
Le départ d'un seigneur devant son auberge
La maison de thé face au mont Fudesute
Le pont sous la pluie, près du sanctuaire
Les lanières de calebasse qui sèchent
Les danseurs devant l'auberge aux brochettes
La boutique de mochis et les palanquins pressés
Le puits jaillissant et les chars à bœufs
Le pont de Sanjō et les collines de l'Est`.split(`
`).map((a,e)=>({...S_EDO[e],s:a,nuit:1,n:55-e,i:e==48?"sakanoshita":S_EDO[e].f.normalize("NFD").replace(/[^a-z]/gi,"").toLowerCase()})).reverse(),VO={edo:{n:"Tōkaidō",t:"D'Edo à Kyoto",e:"55 estampes",ok:1,im:"e/18.jpg",sc:18,d:"L'estampe s'imprime couleur par couleur, une à chaque quart du chemin."},nuit:{n:"Tōkaidō de nuit",t:"Le retour, de Kyoto à Edo",e:"55 estampes",c:"Arrive à Kyoto pour l'ouvrir.",o:"S'ouvre à Kyoto",im:"e/nuite.jpg",po:"34% 50%",sc:1,d:"Tu rentres à Edo à la lanterne, par les mêmes relais dans l'autre sens, et le paysage suit la saison."},nikko:{n:"Nikkō Kaidō",t:"D'Edo à Nikkō",e:"21 relais",c:"Termine le voyage de nuit pour l'ouvrir.",o:"S'ouvre après le voyage de nuit",im:"w/nikko.jpg",po:"50% 12%",g:["nikko"],d:"D'Edo vers les montagnes, par 21 relais. À l'arrivée, neuf vues de Nikkō se découvrent : son pont rouge, ses cascades, ses sanctuaires."},naka:{n:"Nakasendō",t:"D'Edo à Kyoto",e:"69 relais",c:"Termine le Nikkō Kaidō pour l'ouvrir.",o:"S'ouvre après le Nikkō Kaidō",im:"e/n21.jpg",sc:"n21",d:"D'Edo à Kyoto par les montagnes et leurs cols, en 69 relais. Les estampes sont de Hiroshige et de Keisai Eisen."}};for(const[a,e,s,i,r]of[["osaka","Extension Osaka","De Kyoto à Osaka","5 étapes","osaka"],["bateau","Voyage en bateau","D'Osaka à Nagasaki","23 étapes","nagasaki"],["oshu","Ōshū Kaidō","De Yanaizu à Hakodate","8 étapes","matsushima"],["shikoku","Shikoku","Le tour de l'île","88 temples","naruto"],["hokkoku","Hokkoku Kaidō","D'Oiwake à Takada","25 étapes","zenkoji"],["nagasaki","Nagasaki Kaidō","De Kokura à Nagasaki","25 étapes","nagasaki"],["saigoku","Saigoku","Pèlerinage de Kannon","33 temples","saigoku33"],["koshu","Kōshū Kaidō","De Shinjuku au lac Suwa","11 étapes","koshu"],["saigokukaido","Saigoku Kaidō","De Yamazaki à Shimonoseki","14 étapes","saigokukaido"],["kumano","Kumano Kodō","D'Inami à Nigishima","15 vues","kumano"],["maquereau","Saba Kaidō","De la mer de Wakasa à Kyoto","9 étapes","maquereau"],["sel","Route du sel","D'Oyashirazu à Kikyōgahara","12 étapes","sel"],["ise","Route d'Ise","De Yokkaichi à Ise","11 étapes","ise"],["oku","Oku no Hosomichi","D'Edo à Ōgaki, avec Bashō","24 étapes","matsushima"]])VO[a]={n:e,t:s,e:i,im:`w/${r}.jpg`};Object.assign(VO.osaka,{c:"Termine le Nakasendō pour l’ouvrir.",o:"S'ouvre après le Nakasendō",im:"osaka/6.jpg",d:"De Kyoto à Osaka le long du Yodo, en 5 étapes. Estampes de Hiroshige, de Sadanobu et de Hiroshige II."}),Object.assign(VO.ise,{c:"Termine le voyage en bateau pour l’ouvrir.",o:"S'ouvre après le voyage en bateau",d:"De Yokkaichi au grand sanctuaire d'Ise, en 11 étapes. Estampes de Hiroshige et de Hiroshige II, et gravures d'un guide de 1797 mises en couleur."}),Object.assign(VO.saigoku,{o:"S'ouvre après le Kumano Kodō",c:"Termine le Kumano Kodō pour l'ouvrir.",d:"Le pèlerinage de Kannon, de la cascade de Nachi à Tanigumi, par Nara et Kyoto. Chaque temple a son estampe et sa légende."}),Object.assign(VO.maquereau,{c:"Termine le pèlerinage des 33 temples pour l'ouvrir.",o:"S'ouvre après les 33 temples",d:"La route du maquereau, de la mer de Wakasa à Kyoto par le lac Biwa. Dix estampes de Hiroshige, de Hiroshige II et de Sadanobu."}),Object.assign(VO.kumano,{c:"Termine la route d'Ise pour l'ouvrir.",o:"S'ouvre après la route d'Ise",d:"Par la côte de Kumano, puis vers ses sanctuaires, en 15 vues d'un rouleau peint : rochers percés, baie des baleines, cascade de Nachi."}),Object.assign(VO.saigokukaido,{o:"S'ouvre après la route du maquereau",im:"saigokukaido/13.jpg",po:"50% 60%",c:"Termine la route du maquereau pour l'ouvrir.",d:"La route de l'ouest, de Yamazaki au détroit de Shimonoseki, en version courte. La vraie comptait une cinquantaine de relais : le voyage s'arrête dans 15 lieux qui ont leur estampe."}),Object.assign(VO.koshu,{o:"S'ouvre après le Saigoku Kaidō",c:"Termine le Saigoku Kaidō pour l'ouvrir.",d:"D'Edo au lac Suwa par les montagnes, avec le mont Fuji en chemin, en version courte. La vraie route comptait 45 relais : le voyage s'arrête dans 12 lieux qui ont leur estampe."}),Object.assign(VO.oshu,{o:"S'ouvre après la route du sel",im:"oshu/7.jpg",po:"50% 45%",c:"Termine la route du sel pour l'ouvrir.",d:"Les routes du nord, d'Aizu à la mer du bout de Honshū, puis de l'autre côté du détroit, en version courte. La route officielle finissait à Shirakawa : le voyage va plus loin et s'arrête dans 9 lieux qui ont leur estampe."}),Object.assign(VO.oku,{c:"Termine l’Ōshū Kaidō pour l’ouvrir.",o:"S'ouvre après l'Ōshū Kaidō",im:"oku/9.jpg",d:"Le voyage du poète Bashō en 1689, d'Edo à Ōgaki par le nord et la mer du Japon, en 24 étapes. Estampes de Hiroshige, de Yoshitoshi et d'autres, et une peinture de Buson."}),Object.assign(VO.sel,{c:"Termine le Kōshū Kaidō pour l’ouvrir.",o:"S'ouvre après le Kōshū Kaidō",im:"sel/3.jpg",d:"De la mer du Japon aux montagnes, en 12 étapes. Estampes de Hiroshige et de Hiroshige II, et gravures d'un guide de 1849 mises en couleur."}),Object.assign(VO.bateau,{c:"Termine le voyage d'Osaka pour l'ouvrir.",o:"S'ouvre après le voyage d'Osaka",im:"bateau/15.jpg",po:"50% 27%",d:"D'Osaka à Nagasaki par la mer Intérieure, de port en port, dans la barque d'un passeur. 24 estampes de Hiroshige et de Hiroshige II."});const LIEUX=`pont village
port village
riviere village
mer village
pont village
village chevaux
village temple
plaine foret
pluie
riviere village
montagne
foret chevaux
riviere foret
plaine tobi
foret chevaux
neige
mer tobi
riviere village
port tobi
riviere village
salle plaine
torrent montagne
chevaux village
riviere village
riviere
montagne
pont vent
feu plaine
riviere
feu vent
mer tobi
port mer
mer foret
foret plaine
marteau riviere
village salle
salle
village chevaux
pont riviere
chevaux plaine
village
tambour village
port mer
vent riviere
temple foret
pluie vent
neige
village coq
montagne
pluie riviere
plaine coq
tambour village
village chevaux
torrent village
pont riviere`.split(`
`).map(a=>a.split(" ")),SONS_NUIT={p:[{village:.75,grenouilles:.5},{grenouilles:.55,riviere:.35}],e:[{village:.75,higurashi:.6,furin:.4},{higurashi:.5,vent:.45}],a:[{village:.75,grillons:.45},{grillons:.55,vent:.45}],h:[{village:.75,hyoshigi:.6},{vent:.5,neige:.35}]},FOND={jardin:{jardin:1.2},auberge:{auberge:1.1},temple:{temple:1.2},nappes:{nappes:.65,nappes2:.65},neige:{nappes:.55,nappes2:.55,neige:.35},koto:{koto:.58,riviere:.28},pins:{koto:.58,foret:.32},flute:{flute:.75,foret:.32},large:{flute:.75,mer:.26}},CALME="koto flute jardin nappes koto auberge temple flute auberge koto temple nappes pins flute pins neige large jardin nappes koto jardin flute pins koto nappes temple flute jardin koto flute nappes large pins flute koto jardin auberge temple koto pins jardin temple large nappes temple auberge neige pins flute auberge jardin temple nappes jardin koto".split(" ");
