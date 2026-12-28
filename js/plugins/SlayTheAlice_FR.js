//=============================================================================
// SlayTheAlice_FR.js - Traduction française non officielle de Slay the Alice
//=============================================================================
/*:
 * @target MZ
 * @plugindesc Traduction française non officielle (fan) v1.0.1
 * @author Tryno
 *
 * @help
 * Ajoute le français aux langues du jeu, sans modifier ses fichiers.
 * Ce plugin doit être le dernier de la liste dans js/plugins.js.
 */
(() => {
    'use strict';

    // Clé du texte -> traduction
    const TEXTS = {
        "ニューゲーム": "Nouvelle partie",
        "コンティニュー": "Continuer",
        "オプション": "Options",
        "タイトルへ": "Ecran Titre",
        "やめる": "Retour",
        "シャットダウン": "Quitter le jeu",
        "ウインドウ": "Fenêtré",
        "フルスクリーン": "Plein écran",
        "ゲーム終了": "Quitter le jeu ?",
        "エンド": "Fin",
        "案内": "Guide",
        "マップのスクロール": "Dérouler la carte",
        "ホイール": "Molette",
        "ドラッグ": "Glisser",
        "スキップする": "Passer l'introduction",
        "スキップしない": "Voir l'introduction",
        "１周目": "Boucle 1",
        "２周目": "Boucle 2",
        "ストーリーリスト": "Chapitres",
        "注意内容": "Cette histoire est une fiction.<br>Tous les personnages et incidents présentés sont imaginaires.<br>Elle contient des scènes de violence et de suicide.<br>Si ces contenus vous mettent mal à l'aise, merci de ne pas y jouer.",
        "オートセーブ説明": "Ce jeu utilise la \\C[14]sauvegarde automatique\\C[0].",
        "レビューお願い": "Le jeu vous a plu ?<br>N'hésitez pas à laisser une évaluation !",
        "マーマレード": "Marmelade d'orange",
        "eve_1_1": "Une voix m'a fait ouvrir les yeux.<br>Je tombais dans un trou très, très profond.<br>Les murs étaient couverts d'étagères<br>et de tableaux de plantes.<br><br>En tombant, j'ai tendu la main et pris un pot.<br>C'était un pot de marmelade bleue.",
        "棚に戻す": "Le reposer",
        "eve_1_2": "Quelle marmelade inquiétante.<br>J'ai reposé le pot sur l'étagère.",
        "味見する": "Goûter",
        "eve_1_3": "Miam.<br>C'était bon à ne pas y croire.<br>De surprise, j'ai lâché le pot.<br><br>J'espère qu'il n'y a personne en bas...",
        "cut me！": "Coupe-moi !",
        "eve_2_1": "« Tu passes par ici ? Par ici ? »<br>Une étrange plante qui parle barrait la route.<br>\\C[16]« C'est un raccourci, pourtant...<br>\\C[16]On fait le grand tour, Alice ? »<br>À ces mots du pépin, la plante a crié :<br><br>« Coupe-moi ! Coupe-moi !<br>Si tu veux passer, coupe-moi ! »",
        "eve_2_2": "\\C[16]« Tu vois ? Heureusement qu'on a les ciseaux ! »<br>Le pépin avait l'air très fier de lui.<br>\\C[16]« Si tu la coupes, elle nous laisse passer.<br>\\C[16]Alors, on fait quoi ? »",
        "ハサミで切る": "Couper avec les ciseaux",
        "eve_2_3": "« Ça fait mal ! Ça fait mal ! Ahahahaha !<br>Ça y est ! Je suis libre !<br>Jolie petite Alice ! Partons ensemble !! »<br><br>Les branches coupées se sont débattues<br>et se sont plantées dans ma peau et ma robe.",
        "eve_2_4": "Dans mon ventre, le pépin a hurlé aussi.<br>\\C[16]« Aïe !?<br>\\C[16]Hein !? Pourquoi j'ai mal, moi aussi !?<br>\\C[16]Alice !!! Fais gaffe !!!<br>\\C[16]Quand t'as mal, j'ai mal aussi !!! »",
        "eve_2_5": "J'ai taillé dans la plante pour passer.<br>Ma peau saignait.<br>\\C[16]« Déjà en sang ? On vient à peine de commencer.<br>\\C[16]Ça promet... »<br><br>La fleur qui se débattait dans ma main<br>a fini par ne plus bouger.",
        "eve_2_6": "\\C[16]« Tu ferais mieux de la garder.<br>\\C[16]Une tête de fleur, ça a de la valeur.<br>\\C[16]Comme à la surface, non ? Ça servira.<br>\\C[16]T'en veux pas ? Mais dis donc,<br>\\C[16]tu t'es blessée pour l'avoir,<br>\\C[16]ce serait bête de la jeter, non ?<br>\\C[16]Moi, je prends tout, sauf les maladies !<br>\\C[16]Ahahaha !!! »",
        "切らない": "Ne pas couper",
        "eve_2_7": "Mieux valait ne pas se mêler de cette plante.<br>J'ai décidé de faire le grand tour.<br><br>\\C[16]« Jolie tête, cette fleur.<br>\\C[16]Dommage qu'il y ait une bouche dessus. »<br>J'ai failli lui dire que lui aussi était bruyant.<br>Alors les fleurs, ce sont des têtes...",
        "花束を女王に": "Un bouquet pour la Reine",
        "eve_3_1": "Des fleurs étaient éparpillées sur le chemin.<br>Je les ramassais sans trop y penser<br>quand une chenille en colère m'a interpellée.<br><br>« Hé, ces fleurs sont à moi. Rends-les. »",
        "eve_3_2": "J'ai rendu les fleurs à la chenille.<br>\\C[16]« De rien, surtout. On te les a ramassées.<br>\\C[16]Les chenilles, ça mange des feuilles.<br>\\C[16]Qu'est-ce que tu fais avec des fleurs ? »<br>La chenille a répondu, tout aussi fâchée :<br>« Une couronne pour la Reine de Cœur.<br>Elle fera de moi un papillon. »",
        "eve_3_5": "\\C[16]« Oh !! On peut lui demander ça, à la Reine ?! »<br>« Arrête de crier à tout bout de champ.<br>Tiens, je te donne une fleur,<br>alors va-t'en.<br>Tu me casses les oreilles. »<br><br>La chenille m'a donné 1 \\I[2].",
        "eve_3_3": "\\C[16]« Mais oui ! La Reine va nous aider aussi !<br>\\C[16]Elle raffole des fleurs et des têtes.<br>\\C[16]On va lui faire une couronne, Alice ! »<br><br>Mais je n'ai jamais fait de couronne de fleurs.<br>Comment on fait ?<br>\\C[16]« Pfff ! Alors un \\C[14]bouquet\\C[16].<br>\\C[16]Un \\C[14]bouquet\\C[16], tu sais faire, non ? »",
        "eve_3_4": "Le pépin voulait sortir à tout prix.<br>\\C[16]« J'ai pas de mains, à toi de faire le \\C[14]bouquet\\C[16].<br>\\C[16]Voyons... Pour un \\C[14]bouquet\\C[16],<br>\\C[16]il faut au moins 5 \\I[2].<br>\\C[16]Toi aussi, tu veux vite rentrer, non ? »<br>C'est vrai. Ce n'est plus le moment<br>de courir après un lapin.<br>La Reine connaît peut-être le chemin du retour.",
        "ハートのお城": "Château de Cœur",
        "eve_4_1": "Il y avait plein de boîtes près du château.<br>Le pépin a parlé plus bas que d'habitude.<br>\\C[16]« T'occupe pas des boîtes, ça vaut mieux. »",
        "開ける": "Ouvrir",
        "eve_4_2": "Vraiment ?",
        "eve_4_3": "Clac.",
        "eve_4_4": "Dans la boîte, quelque chose m'a regardée...<br>Une drôle d'odeur. J'ai vite refermé,<br>mais j'avais la nausée et la tête qui tournait.<br><br>\\C[16]« Je t'avais prévenue. La Reine aime<br>\\C[16]les fleurs et les têtes, je te l'ai dit, non ? »",
        "やめとく": "Laisser tomber",
        "eve_4_5": "\\C[16]« ...Voilà le château de la Reine de Cœur.<br>\\C[16]Préparons le bouquet. »<br>On y était enfin, mais le pépin semblait abattu.<br>J'espère que le bouquet plaira à la Reine.",
        "eve_4_6": "Il s'est passé quelque chose d'étrange.<br>Comme si le temps était revenu en arrière...<br><br>\\C[16]« On est... au Château de Cœur ?<br>\\C[16]Mais on y était déjà tout à l'heure...<br>\\C[16]Qu'est-ce qui se passe !? »<br>Même le pépin ne sait pas ?",
        "eve_4_7": "Le Château de Cœur, fait de cartes à jouer.<br>Je le connais, je n'ai pas rêvé.<br>On est déjà venus ici, on a fait un bouquet,<br>et puis... et puis...<br>\\C[16]« Alice, t'entends pas quelque chose ? »<br>J'ai tendu l'oreille. Une voix sortait d'une boîte.<br><br>\\C[18]« Ouvre-moi. »",
        "eve_4_10": "\\C[18]« Le bouquet ne sert à rien.<br>\\C[18]Rien n'a jamais eu de sens.<br>\\C[18]Même les têtes que coupe la Reine,<br>\\C[18]ça n'a aucun sens. »",
        "eve_4_8": "La chose dans la boîte n'a plus rien dit.<br>\\C[16]« Aucun... sens... »<br>Je sens encore le froid des ciseaux sur mon cou.<br>Mes jambes se dérobent.<br>Qu'est-ce que je dois faire, maintenant ?",
        "eve_4_9": "\\FS[30]« HÉ !<br>\\FS[30]Qu'est-ce que tu fais là ?! »<br><br>Des soldats-cartes furieux m'ont encerclée.<br>Ils me tirent par le bras.<br>Non, je ne veux pas aller là-bas...",
        "首をはねろ！": "Coupez-lui la tête !",
        "eve_5_1": "La Reine de Cœur était furieuse.<br>« Entrer par la grande porte sans permission !<br>\\C[18]Qu'on coupe la tête d'Alice !\\C[0] »",
        "eve_5_2": "C'est vraiment elle qui va nous aider ?",
        "花束を差し出す": "Offrir le bouquet",
        "花所持数条件": "Avoir \\I[2]5+",
        "eve_5_3": "La Reine a serré tendrement le bouquet.<br><br>\\C[16]« Alice est perdue. Elle cherche à rentrer.<br>\\C[16]Et moi, je veux sortir de son corps.<br>\\C[16]Une reine, ça doit pouvoir arranger ça, non ?<br>\\C[16]Aidez-nous !! »",
        "eve_5_4": "Ces mots ont mis la Reine de bonne humeur.<br><br>« Sortir ? Mais quelle charmante idée.<br>Il te suffira de passer<br>\\C[18]par son cou tranché\\C[0] ! »",
        "eve_5_5": "Le pépin n'a rien dit.<br>Pourquoi tu te tais ?<br>C'est toi qui l'as dit.<br>C'est toi qui voulais faire un bouquet.",
        "eve_5_6": "La Reine contemplait le bouquet, en extase.<br><br>« Très bien.<br>Je lui coupe la tête et je sauve le pépin.<br>Après tout, il n'y a qu'\\C[18]un seul bouquet\\C[0].<br>Je n'exauce donc qu'\\C[18]un seul vœu\\C[0].<br>La petite n'avait qu'à en apporter deux ! »",
        "花束を渡さない": "Ne pas donner le bouquet",
        "eve_5_7": "\\C[16]« Alice !? Pourquoi...<br>\\C[16]Avec le bouquet, on avait peut-être<br>\\C[16]une chance de s'en sortir ! »",
        "eve_5_8": "La colère de la Reine a atteint son comble.<br><br>« Quelle insolence ! Cette tête-là,<br>\\C[18]je m'en charge personnellement !\\C[0] »",
        "eve_5_9": "Le bouquet ne sert à rien.<br><br>\\C[16]\\FS[30]« Lance-le, Alice ! »<br><br>Le pépin a crié de toutes ses forces.",
        "eve_5_10": "J'ai lancé le bouquet au loin.<br>La Reine et les soldats-cartes<br>n'avaient d'yeux que pour lui.<br><br>J'ai couru de toutes mes forces<br>et je me suis enfuie du château.",
        "迷路の庭": "Le jardin labyrinthe",
        "eve_6_1": "J'ai fui le château et atteint le jardin.<br>On dirait un labyrinthe.<br>Toujours un labyrinthe.<br>C'est comme ça depuis que je suis tombée<br>dans le terrier du lapin.<br><br>Je ne connais pas le chemin du retour.",
        "eve_6_2": "À la sortie du labyrinthe,<br>j'étais revenue devant la Reine.<br>Le pépin ne disait toujours rien.",
        "eve_6_6": "Un frisson.<br><br>C'est froid.<br>Les ciseaux de la Reine touchent mon cou.",
        "eve_6_3": "\\C[18]\\FS[40]Clac.",
        "eve_6_4": "Le pépin m'a sauvée.<br>Alors que tout à l'heure, il n'avait rien dit.<br>\\C[16]« Bah... J'ai voulu essayer d'écouter<br>\\C[16]autre chose que mon instinct. »<br>De quoi tu parles ?<br>\\C[16]« T'as pas besoin de comprendre ! »",
        "eve_6_5": "\\C[16]« On n'a plus de bouquet.<br>\\C[16]Je vais trouver une solution. »<br>Mais on est dans un labyrinthe.<br>\\C[16]« Alors y a une sortie, non ?<br>\\C[16]Puisque c'est un labyrinthe ! »<br><br>Cette voix si bruyante me rassure, maintenant.",
        "赤と白": "Rouge et blanc",
        "eve_7_1": "Un labyrinthe de roses rouges.<br>De quel côté aller ?",
        "左へ": "À gauche",
        "eve_7_4": "Un cul-de-sac.<br>Ce n'était pas par là.<br><br>J'ai fait demi-tour.",
        "右へ": "À droite",
        "eve_7_2": "Le pépin a crié :<br>\\C[16]« Regarde ! Là-bas, les fleurs sont blanches ! »",
        "eve_7_3": "J'ai suivi le chemin des roses blanches.<br>Peu à peu, les roses passaient<br>du rouge au blanc.<br><br>C'est peut-être la sortie !",
        "タイム": "Le Temps",
        "eve_8_1": "\\C[16]« Dis, le Temps.<br>\\C[16]On te donne nos ciseaux !<br>\\C[16]Alors lève la malédiction d'Alice. »",
        "eve_8_2": "\\C[16]« De toute façon, je serai bientôt digéré.<br>\\C[16]Alors au moins, qu'Alice... ! »<br>Le pépin, dire une chose pareille...<br>Si je donne les ciseaux au Temps<br>et qu'il lève la malédiction,<br>je pourrai peut-être rentrer chez moi...<br><br>Mais alors... que deviendra le pépin ?",
        "ハサミを渡す": "Donner les ciseaux",
        "eve_8_3": "Sans la malédiction, le pépin aussi<br>sera peut-être sauvé.<br>Et sinon... on cherchera ensemble<br>un moyen de le sauver.<br><br>Les ciseaux sont devenus les aiguilles<br>de l'horloge, et le temps s'est remis en marche.",
        "渡さない": "Ne pas les donner",
        "eve_8_4": "Le pépin veut se sacrifier pour me sauver.<br>Parce qu'il sera bientôt digéré.<br>Parce qu'il est tombé dans ma bouche.<br>Sur la terre, il aurait pu fleurir.<br><br>Si seulement je n'étais pas tombée<br>dans le terrier du lapin.",
        "eve_8_8": "Pourquoi j'ai suivi le lapin, déjà ?<br>Pourquoi je voulais rentrer, déjà ?<br>Et quand on m'a coupé la tête,<br>qu'est-ce qu'elle disait, la Reine ?<br><br>Mais oui.<br>Je sais comment sauver le pépin.",
        "eve_8_7": "Ici, c'est le pays des plantes.<br>Le pays des pépins.<br>C'est à lui de réaliser son rêve.<br><br>J'ai serré les ciseaux très fort.<br>Alors, ils ont grandi.<br><br>Oui, comme ça, c'est parfait.",
        "eve_8_5": "En voyant les ciseaux sur mon cou,<br>le pépin a sursauté.<br>\\C[16]« Qu'est-ce que tu fais, Alice ? »<br><br>Tout ira bien.<br>Toi, tu vas sortir<br>et faire de jolies fleurs, d'accord ?",
        "安全なお庭": "Jardin paisible",
        "eve_9_1": "Un service à thé.<br>On va pouvoir souffler un peu.",
        "紅茶を飲む": "Boire le thé",
        "eve_9_2": "J'ai eu bien chaud au ventre.",
        "花を探す": "Chercher des fleurs",
        "eve_9_3": "J'ai trouvé une petite fleur.",
        "ウサギの家": "La maison du lapin",
        "ran_1_1": "« Mary Ann !<br>Je vais être en retard !<br>Apporte-moi mes ciseaux ! »<br><br>J'ai rattrapé le lapin, mais il m'a prise pour<br>une autre et m'a poussée dans une maison.<br>Sur le bureau, il y a une bouteille d'encre.<br>Il est écrit : « Bois-moi ».",
        "飲む": "Boire",
        "大きくなる": "Grandir",
        "ran_1_2": "J'ai eu un goût tout suuucré dans la bouche.<br>Mon corps a grandi, grandi,<br>et je me suis cogné la tête au plafond.",
        "飲まない": "Ne pas boire",
        "ran_1_3": "J'ai donné les ciseaux au lapin.<br>« Hein ? Tu t'appelles Alice ?<br>Pardon, je t'ai confondue avec une autre...<br>Tu me pardonnes ? »<br>Il m'a donné 1 \\I[2] pour s'excuser.<br><br>\\C[16]« L'usurpation d'identité, ça paie. »<br>Le pépin a ri grassement.",
        "トカゲのビル": "Bill le Lézard",
        "ran_2_1": "Que faire ?<br>Je ne peux plus sortir de la pièce.<br>« Il y a un \\C[18]monstre\\C[0] dans ma maison !<br>Bill ! Chasse-le ! »<br>J'entends le lapin crier.<br><br>« Chasser un monstre ? J'ai pas envie... »<br>Bill le lézard est entré par la cheminée.",
        "ビルをけとばす": "Donner un coup de pied",
        "ran_2_2": "Du bout du pied, j'ai envoyé Bill valser.<br>Par terre, il y avait des biscuits<br>et la queue fleurie de Bill.<br>J'ai mangé les biscuits et j'ai rétréci.<br><br>J'ai attrapé la queue de Bill<br>et filé en douce par la porte de derrière.",
        "けとばさない": "Le laisser tranquille",
        "ran_2_3": "« Kyah ! Euh... tenez, c'est pour vous. »<br>Bill m'a donné de jolis biscuits.<br>Je les ai mangés et j'ai rétréci.<br><br>« Euh, vous voulez bien ma queue aussi ?<br>Le lapin va râler, alors je voudrais<br>faire croire que j'ai perdu... »<br>J'ai reçu la queue de Bill.",
        "ran_2_4": "\\C[16]« Dis, Bill, la démission, ça te parle ? »<br>L'idée du pépin a laissé Bill songeur.<br>« Je vais y réfléchir... »<br><br>On a filé ensemble par la porte de derrière,<br>et Bill est parti à l'opposé du lapin.",
        "チェシャ猫": "Jouet pour Cheshire",
        "ran_3_1": "« Tu es perdue, miaou ? »<br>Un chat plein de piquants m'a parlé.<br>« Plus loin, il y a deux chemins.<br>Le Chapelier ou le Lièvre de Mars,<br>lequel préfères-tu ? »",
        "帽子屋": "Le Chapelier",
        "三月ウサギ": "Le Lièvre de Mars",
        "ran_3_2": "« Hihihi.<br>En fait, les deux mènent au même endroit.<br>Ils prennent le thé ensemble, sans arrêt.<br>Tiens, cadeau, alors ne te fâche pas, miaou ! »<br><br>Le chat souriait, la gueule fendue<br>jusqu'aux oreilles. Il est plutôt mignon.",
        "狂ったお茶会": "Un thé chez les fous",
        "ran_4_1": "Un thé de fous qui ne finit jamais.<br><br>« Tu t'es disputé avec le Temps,<br>et maintenant le thé ne finit plus !<br>C'est ta faute, Chapelier ! »<br>« Quoi ?! Tu veux te battre ?! »<br><br>Le Lièvre et le Chapelier se sont battus.",
        "とめる": "Les arrêter",
        "ran_4_2": "J'ai arrêté la bagarre.<br><br>« Enfin du calme. Merci. »<br>Le Loir, qui tombait de sommeil,<br>m'a remerciée.<br><br>Mais au fait, se disputer avec le Temps,<br>ça veut dire quoi ?",
        "とめない": "Laisser faire",
        "ran_4_3": "\\C[16]« Parfait.<br>\\C[16]On prend des gâteaux et on file. »<br><br>Le pépin est toujours pressé.<br>On a pris un paquet de gâteaux<br>et on a quitté la table.<br><br>Dans le paquet, il y avait des \\I[1].",
        "松ぼっくリス": "Écureuil pomme de pin",
        "ran_5_1": "Un ivrogne m'est tombé dessus.<br>« Tu refuses de manger mes glands ?! »",
        "食べる": "Manger",
        "ran_5_2": "L'écureuil était tout sourire.<br>« C'est la fête du gland ! »",
        "食べない": "Ne pas manger",
        "ran_5_3": "J'ai pris les \\I[1] et je me suis enfuie.<br>Au loin, j'entends l'écureuil hurler.",
        "女王の畑": "Le champ de la Reine",
        "ran_6_1": "Des soldats-cartes<br>sortaient quelque chose des boîtes<br>et le plantaient dans la terre.",
        "畑に入る": "Entrer dans le champ",
        "ran_6_2": "« Hé !!!<br>C'est le \\C[18]champ privé de Sa Majesté\\C[0] !<br>Donc interdiction absolue d'entrer !<br>C'est compris ?! »<br><br>Je me suis fait gronder.",
        "何の苗": "Demander ce que c'est",
        "ran_6_3": "Ce sont des plants spéciaux,<br>préparés par la Reine de Cœur.<br>Qu'est-ce qu'ils ont de spécial ?<br>J'aimerais bien regarder dans les boîtes.",
        "ran_6_4": "\\C[16]« Parle pas avec ces cartes.<br>\\C[16]On y va. »<br>Sa voix faisait plus peur que d'habitude.<br><br>Soudain, j'ai eu l'impression<br>d'avoir vu quelque chose d'horrible,<br>et je suis partie.",
        "花売りの花": "La fleur fleuriste",
        "ran_7_1": "« 3 fleurs pour 10 glands !<br>Ça vous dit ? »<br>La fleur vend ses propres têtes.",
        "買う": "Acheter",
        "ran_7_2": "« Je vais pouvoir élever un petit gland ! »<br>La fleur était ravie, et le pépin lui a dit :<br>\\C[16]« Tu feras un bon papa. »",
        "買わない": "Ne pas acheter",
        "ran_7_3": "Lui acheter ses propres têtes,<br>ça me fait un peu de peine.<br>\\C[16]« Mais non, ça va.<br>\\C[16]Elles finiront bien par repousser. »<br><br>Il a dit ça d'une façon si dégoûtante<br>que j'en ai eu la nausée.",
        "次へ": "Suivant",
        "おわり": "Fin",
        "わぁっ！？": "Waah !?",
        "飲み込むな！": "N'avale pas !",
        "やめろ！": "Arrête !",
        "あああ": "Aaaahhh...",
        "おいあんた！": "Hé, toi !<br>Réveille-toi, ou tu vas mourir !",
        "生きてるか？": "Hé ! T'es vivante ?",
        "あんたが死んだら": "Si tu meurs, je deviens quoi, moi !?",
        "ヒヤヒヤさせやがって": "Tu m'as fichu une de ces trouilles...",
        "なんてこった！": "C'est pas vrai !",
        "急いでるのに！": "Je suis pressée, moi !",
        "待てコラ！": "Attends un peu !!!",
        "ウサギを追う前に": "Avant de courir après le lapin,<br>t'as rien à me dire, à moi ?!",
        "はじめまして": "Enchantée. Je m'appelle Alice.",
        "アリスって言うのか": "Hmm...<br>Alors comme ça, tu t'appelles Alice.",
        "俺は種": "Moi, je suis un pépin.",
        "木から落されて": "Je suis tombé d'un arbre, j'ai roulé,<br>et j'ai fini dans ta bouche...",
        "じゃなくて！": "Mais c'est pas la question !",
        "俺を飲み込んだだろ！": "Tu m'as AVALÉ !!!",
        "謝れ！": "Excuse-toi !!!",
        "吐き出せ！": "Ou alors recrache-moi !!<br>Tout de suite !!",
        "ダメか・・・": "Ça marche pas, hein...",
        "くっそ～！": "Raaaaaah !!!<br>Comment tu vas réparer ça ?!",
        "俺は立派な木になって": "Mon rêve, c'était de devenir un bel arbre<br>et d'avoir plein de fleurs !!",
        "ごめんなさい": "Je suis désolée.",
        "素直じゃねえか": "Oh... Et polie, avec ça.<br>Allez, je te pardonne de m'avoir gobé.",
        "口の中に落ちてきたのが": "Tu n'avais qu'à pas tomber dans ma bouche.",
        "俺が悪いってのか？": "Ah bah oui, pardon, c'est ma faute.<br>J'ai toujours rêvé de finir dans un estomac !",
        "・・・いいかよくきけ": "...Bon, écoute-moi bien.",
        "あんたに何かあったら": "S'il t'arrive quelque chose,<br>c'est embêtant pour moi aussi.",
        "協力してやる": "Je vais t'aider.<br>Enfin, tant que je suis dans ton ventre.",
        "胃酸": "C'est pas l'acide gastrique qui m'aura !",
        "死なねえようにしろ": "Toi aussi, accroche-toi !<br>Et tâche de pas mourir.",
        "あれを拾っとけ": "Mais avant ça, ramasse-moi ça.",
        "こいつはあると便利だ": "C'est toujours utile, ces trucs-là.<br>Prends-les.",
        "ウサギを追うんだろ": "Qu'est-ce qu'il y a ?<br>Tu poursuis pas le lapin, Alice ?",
        "あれ！？": "Hein !?",
        "女王の所まで行ったよな": "A-Alice !? T'es vivante ?<br>C'était quoi, ça...",
        "行き止まり": "Un cul-de-sac...<br>Il n'y a qu'une vieille horloge.",
        "私はタイム": "Je suis le Temps.<br>Que me veux-tu, à moi qui n'ai plus d'aiguilles ?",
        "針はどうしたんだ": "Elles sont passées où, tes aiguilles ?",
        "女王に取られた": "La Reine me les a prises.<br>Parfaites pour couper des têtes, disait-elle.",
        "実に腹立たしい": "C'est vraiment exaspérant.",
        "首をはねたら時が戻る": "Je l'ai maudite : si elle coupe une tête, le temps<br>recule. Finies, ses nouvelles boîtes à têtes.",
        "いい仕返しだ": "Belle vengeance.<br>Ça me plaît !",
        "・・・ん？待てよ": "...Hein ?<br>Attends voir.",
        "呪われてるのに": "Vous êtes bien calmes, pour des maudits.",
        "あ～！": "Aaah !",
        "お前たちはもう時の輪": "Vous êtes déjà pris<br>dans la boucle du temps.",
        "お前のせいだったのか！": "Le Temps ! Alors c'était ta faute !<br>Fais quelque chose !",
        "針がないと言ったろう": "Je n'ai plus d'aiguilles, je te l'ai dit.<br>C'est impossible.",
        "針なんて": "Et on les trouve où, nous, tes aiguilles ?!",
        "針の代わりに": "On peut peut-être les remplacer ?",
        "そうか・・・！": "Mais oui... !",
        "目を覚ますと": "À mon réveil, la voix dans mon ventre s'était tue.",
        "今までのは全部夢": "Ouf, tout ça n'était qu'un rêve.",
        "種を飲んだのも": "Le pépin avalé, l'affreux pays des plantes,",
        "首をはねられたのも": "et même ma tête coupée...",
        "あいつが植物を持ち込んだんだ！": "\\C[18]« C'est elle ! Elle a apporté les plantes ! »",
        "アリスを逃がすな！": "\\C[18]« Ne la laissez pas s'enfuir ! »",
        "アリスを殺せ": "\\C[18]« Tuez Alice ! »",
        "どうして？": "Pourquoi ?",
        "あれは夢だったんじゃ": "Ce n'était pas un rêve ?",
        "どうして夢の中の植物が": "Pourquoi les plantes de mon rêve sont partout ?",
        "こんな世界、知らない": "Ce monde, je ne le connais pas.",
        "ここはどこなの？": "Où est-ce que... je suis ?",
        "ed名1": "Alice au pays des plantes",
        "そうか。": "Je vois.",
        "こうすれば外に": "C'était donc comme ça qu'on sortait.",
        "はじめからこうすれば": "J'aurais dû faire ça dès le début.",
        "これで夢が叶う。": "Mon rêve va enfin se réaliser.",
        "悪いなアリス。": "Ne m'en veux pas, Alice.",
        "立派な木になって花を咲かせるのは": "Devenir un arbre et fleurir, c'est mon instinct.",
        "アリスが生きて帰りたいのも": "Toi aussi, vouloir rentrer, c'était ton instinct.",
        "アリスは生きて家に": "Tu as pu rentrer chez toi, vivante.",
        "これからは俺が本能に": "Alors maintenant, c'est mon tour.",
        "それでいいだろ？": "Ça te va, pas vrai ?",
        "どうして・・・": "Hein... ?",
        "どうして涙なんか": "Pourquoi... ces larmes...",
        "アリスはもういないのに。": "Alors qu'Alice n'est plus.",
        "アリスじゃないなら・・・": "Si ce n'est pas Alice, alors...",
        "泣いてるのは・・・": "Celui qui pleure, c'est...",
        "ed名2": "Instinct",
        "遠くで種が何か": "Au loin, le pépin dit quelque chose.",
        "よく聞こえないよ": "Je ne t'entends pas bien.<br>Parle fort, comme d'habitude...",
        "ウサギの穴は消えていた。": "Le terrier du lapin avait disparu.",
        "何もかもはじめから": "Comme si rien de tout ça n'avait existé.",
        "かすかに種の声がする。": "J'entends faiblement la voix du pépin.",
        "おかしいね。": "C'est drôle. Un pépin, ça ne parle pas.",
        "でも確かにこう言ったの。": "Et pourtant, il a bien dit...",
        "ed名3": "Bon retour, Alice",
        "あなたは立派な木になって": "« Tu deviendras un bel arbre, couvert de fleurs. »",
        "何の花が咲いたのか": "« Si on se revoit, dis-moi quelles fleurs c'était. »",
        "ダメだアリス": "Fais pas ça, Alice !",
        "アリスが家に帰らなきゃ": "C'est à toi de rentrer, Alice...",
        "これはアリスの体？": "C'est... le corps d'Alice... ?",
        "アリスは俺が外に": "J'ai refusé de sortir par le cou d'Alice...",
        "こんなことに": "C'est pour ça qu'on en est là ?",
        "アリスはどうして俺を": "Pourquoi Alice a voulu me sauver ?",
        "一度はアリスを裏切った": "Moi qui l'avais trahie. Pourquoi ?",
        "アリスはもう答えない。": "Alice ne répondra plus.",
        "アリスが何をしたかったのか": "Je ne saurai jamais ce qu'elle voulait vraiment.",
        "それでも。": "Mais quand même.",
        "ここは恐ろしい植物の国": "Ce pays des plantes est terrifiant.",
        "この体だとそれがよく分かる": "Dans ce corps, je le comprends bien.",
        "アリスはこんな所にいちゃ": "Alice ne doit pas rester ici.",
        "俺の夢はもう叶った": "Mon rêve s'est déjà réalisé.",
        "アリスが叶えてくれた": "C'est Alice qui l'a réalisé.",
        "だから・・・": "Alors...",
        "待ってろアリス。": "Attends-moi, Alice.",
        "この植物だらけの世界から": "Je vais quitter ce monde envahi de plantes",
        "アリスの体を家に帰してやる": "et te ramener chez toi.",
        "ed名4": "Slay the Alice",
        "ed名5": "Félicitations !",
        "フルコンプ": "Toutes les fins débloquées !",
        "やべぇ！隠れろ！": "Mince ! Cache-toi !",
        "行ったみたいだな": "...On dirait qu'ils sont partis.",
        "隠れる": "Se cacher",
        "成功率": "Chances de réussite :",
        "成功すると": "En cas de réussite :",
        "隠れるのをやめる": "Chercher ailleurs",
        "植物は花を落としていった": "La plante a laissé tomber 1 \\I[2].",
        "花の中でドングリを見つけた": "Dans la fleur, il y avait<br>10 \\I[1] et 1 \\I[2].",
        "隠れて！": "Cache-toi avant l'arrivée de l'ennemi !",
        "敵が来るまで何ターン": "Endroits à fouiller : \\C[14]\\V[82]",
        "植物の横を走り抜けた": "J'ai filé juste à côté de la plante.<br>Ses épines m'ont blessée, mais j'ai couru.",
        "花を投げる": "Lancer 1 \\I[2]",
        "投げない": "Ne pas lancer",
        "花で気をそらして逃げた": "J'ai distrait la plante avec 1 \\I[2] et j'ai fui.",
        "メインストーリー": "Histoire principale",
        "ランダムストーリー": "Histoire aléatoire",
        "危険な草原": "Plaine dangereuse",
        "スタート": "Départ",
        "サンスベリア": "Sansevieria",
        "バジル": "Basilic",
        "ツキトジ": "Kalanchoe",
        "オレンジ": "Fleur d'oranger",
        "ウサギ…": "Lapin... lapin...",
        "癖になる味": "Mmh, on devient accro à cette confiture...",
        "動かない…": "Il ne bouge plus...",
        "ハサミ": "Ciseaux",
        "ドア": "Porte",
        "どこにしよう？": "Où me cacher ?",
        "クローゼット": "Placard",
        "何かの殻": "Coquille vide",
        "変な花": "Fleur bizarre",
        "先へ進まなきゃ": "Je dois avancer",
        "どうなってるの？": "Que se passe-t-il ?",
        "家に帰りたい…": "Je veux rentrer chez moi...",
        "トランプ": "Cartes éparpillées",
        "青インク": "Encre bleue",
        "ジャム": "Confiture",
        "ティーセット": "Service à thé",
        "ハサミとお家": "Ciseaux et maison",
        "木箱": "Caisse en bois",
        "クッキー": "Biscuit à la framboise",
        "瓶たち": "Bouteilles de liquide",
        "床の本": "Livre sur les planètes",
        "プロデュース": "Production",
        "サポート": "Soutien",
        "翻訳": "Localisation",
        "テストプレイ": "Testeurs",
        "プラグイン": "Plugins",
        "サウンド": "Audio",
        "フォント": "Polices",
        "リザルト": "Résultat",
        "プレイありがとう": "Merci d'avoir joué !",
        "エラー1": "Une erreur est survenue, désolé !",
        "エラー2": "Essayez de recharger !"
    };

    const LOCALE = 'French';
    const LABEL = 'Français';
    const FONT = 'ENG';     // police latine déjà fournie avec le jeu
    const LOCALES = ['Japanese', 'English', 'Chinese(Simplified)', 'Korean', LOCALE];

    // Fichiers du jeu déjà modifiés à la main : ne rien ajouter en double
    if (Window_Options.prototype.buttonAreaRect5) {
        console.warn('SlayTheAlice_FR : français déjà présent, plugin ignoré.');
        return;
    }

    //--- Textes ---------------------------------------------------------------
    const core = VisuMZ.MessageCore;
    const _parse = core.ParseLocalizationCsv;
    core.ParseLocalizationCsv = function() {
        const table = _parse.apply(this, arguments);
        for (const key of Object.keys(table)) {
            // Texte inconnu (ajouté par une mise à jour) : anglais par défaut
            table[key][LOCALE] = TEXTS[key] || table[key]['English'];
        }
        return table;
    };

    //--- Options enregistrées -------------------------------------------------
    // Le fichier d'options ne contient jamais « French » : le jeu y lit
    // « English », et le choix du français est noté à part. Sans le mod,
    // le jeu repasse donc tout seul en anglais.
    const _makeData = ConfigManager.makeData;
    ConfigManager.makeData = function() {
        const config = _makeData.apply(this, arguments);
        if (config.textLocale === LOCALE) {
            config.textLocale = 'English';
            config.slayTheAliceFr = true;
        }
        return config;
    };

    const _applyData = ConfigManager.applyData;
    ConfigManager.applyData = function(config) {
        _applyData.apply(this, arguments);
        if (config.slayTheAliceFr) {
            this.textLocale = LOCALE;
        } else if (config.textLocale === LOCALE) {
            this.save();    // ancien format (v1.0.0) : on le remplace
        }
    };

    //--- Police ---------------------------------------------------------------
    const _mainFontFace = Game_System.prototype.mainFontFace;
    Game_System.prototype.mainFontFace = function() {
        if (ConfigManager.textLocale === LOCALE) {
            return FONT + ', ' + $dataSystem.advanced.fallbackFonts;
        }
        return _mainFontFace.apply(this, arguments);
    };

    //--- Choix du premier lancement et vidéo du retour dans le temps ----------
    const _onLoad = DataManager.onLoad;
    DataManager.onLoad = function(object) {
        _onLoad.apply(this, arguments);
        if (object && this.isMapObject(object)) patchMap(object);
    };

    const EN_TEST = 'ConfigManager.textLocale === "English"';

    function patchMap(map) {
        for (const event of map.events) {
            if (!event) continue;
            for (const page of event.pages) patchList(page.list);
        }
    }

    function patchList(list) {
        for (let i = 0; i < list.length; i++) {
            const { code, indent, parameters: p } = list[i];
            if (code === 111 && p[0] === 12 && p[1] === EN_TEST) {
                // La vidéo n'existe pas en français : on prend l'anglaise
                p[1] = EN_TEST + ' || ConfigManager.textLocale === "' + LOCALE + '"';
            } else if (code === 102 && p[0].some(c => c.includes('한국어'))) {
                const end = list.findIndex((c, n) => n > i && c.code === 404 && c.indent === indent);
                if (end < 0) continue;
                const text = '[' + FONT + ']' + LABEL;
                p[0].push(text);
                list.splice(end, 0,
                    { code: 402, indent, parameters: [p[0].length - 1, text] },
                    { code: 355, indent: indent + 1, parameters: ['ConfigManager.textLocale = "' + LOCALE + '";'] },
                    { code: 0, indent: indent + 1, parameters: [] });
            }
        }
    }

    //--- Menu des options -----------------------------------------------------
    const proto = Window_Options.prototype;
    const isLocale = symbol => !!symbol && symbol.includes('textLocale');

    // Cinq boutons au lieu de quatre sur la ligne des langues
    const _rect1 = proto.buttonAreaRect1;
    proto.buttonAreaRect1 = function(index) {
        const rect = _rect1.apply(this, arguments);
        if (isLocale(this.commandSymbol(index))) rect.width = rect.width * 4 / 5;
        return rect;
    };

    proto.buttonAreaRect5 = function(index) {
        const rect = this.buttonAreaRect1(index);
        rect.x += rect.width * 4;
        return rect;
    };

    proto.isHitButtonArea5 = function(index) {
        if (!isLocale(this.commandSymbol(index))) return false;
        const rect = this.buttonAreaRect5(index);
        rect.x += 12;
        rect.y += 12;
        return rect.contains(this.canvasToLocalX(TouchInput.x), this.canvasToLocalY(TouchInput.y));
    };

    const _drawItem = proto.drawItem;
    proto.drawItem = function(index, hovered) {
        _drawItem.apply(this, arguments);
        const symbol = this.commandSymbol(index);
        if (!isLocale(symbol)) return;
        const area = this.buttonAreaRect5(index);
        const selected = ConfigManager.textLocale === LOCALE;
        this.buttonAreaBlt(area, selected);
        this.buttonAreaDrawText(symbol, LABEL, area, selected || (!!hovered && this.isHitButtonArea5(index)), FONT);
        this.contents.fontFace = $gameSystem.mainFontFace();
    };

    const _checkHoverArea = proto.checkHoverArea;
    proto.checkHoverArea = function(hitIndex) {
        if (!this.isHitButtonArea5(hitIndex)) return _checkHoverArea.apply(this, arguments);
        if (this._hoveredIndex !== hitIndex || this._lastHoveredArea !== 5) {
            this.outHover();
            this.hoveredDrawItem(hitIndex, 5);
        }
    };

    const _processOk = proto.processOk;
    proto.processOk = function() {
        const index = this.index();
        const symbol = index >= 0 ? this.commandSymbol(index) : '';
        if (!isLocale(symbol)) return _processOk.apply(this, arguments);
        const area = [1, 2, 3, 4, 5].find(n => this['isHitButtonArea' + n](index));
        if (!area || LOCALES[area - 1] === ConfigManager.textLocale) return;
        this.changeValue(symbol, LOCALES[area - 1]);
        SoundManager.playCursor();
    };
})();
