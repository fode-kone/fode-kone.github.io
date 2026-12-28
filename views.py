"""Content and layouts shared by the five sections of the site."""
from html import escape
from pathlib import Path
src=Path(__file__).parent
def tr(fr,en,tag='span',cls=''):
    return f'<{tag} class="{cls}" data-en="{escape(en,quote=True)}">{escape(fr)}</{tag}>'
def link(href,fr,en,cls='primary',arrow='↗'):
    return f'<a class="{cls}" href="{href}">{tr(fr,en)}<span aria-hidden="true">{arrow}</span></a>'
def section(fr,en):
    return tr(fr,en,'div','eyebrow')
def title(fr,en):
    return tr(fr,en,'h1','headline')
def copy(fr,en):
    return tr(fr,en,'p','copy')
def status():
    return tr('Stage de 12 semaines · Avril 2027','12-week internship · April 2027','span','available')
def resume():
    return '<a class="cv under" download="CV_Fode_Kone.pdf" href="CV_Fode_Kone.pdf">'+tr('Mon CV','Résumé (FR)')+' ↓</a>'

def portrait():
    return '''<svg class="portrait" viewBox="0 0 540 500" role="img" aria-label="Fodé Koné">
<defs>
@@CLIP@@
<pattern id="screen" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="#151412"/></pattern>
<clipPath id="crop"><path d="M22 495V10H516V495Z"/></clipPath>
</defs>
<circle fill="#ff542d" cx="269" cy="273" r="220"/>
<circle fill="none" stroke="#262622" stroke-width="1" stroke-dasharray="1 6" cx="269" cy="273" r="234"/>
<g clip-path="url(#crop)"><g transform="translate(-13 1) scale(1.3)">
<image class="paperface" href="portrait.jpg" width="450" height="380" clip-path="url(#person)" />
<rect width="450" height="380" fill="url(#screen)" clip-path="url(#person)" opacity=".32"/></g></g>
<g class="star" transform="translate(443 93)" stroke="#191915" stroke-width="8">'''+''.join(f'<path d="M-39 0H39" transform="rotate({a})"/>' for a in range(0,180,30))+'''</g></svg>'''

def receipt():
    lines=[('DF-001','12,50'),('DF-002','08,90'),('DF-002','08,90'),('DF-003','24,00')]
    return '''<div class="paper"><div class="receipt"><b>FK / DATAFLOW</b><div>TOULOUSE &nbsp; — &nbsp; CSV</div><hr>'''+''.join(f'<div class="line"><span>{a}</span><span>{b}</span></div>' for a,b in lines)+'''<hr><div class="line"><b>TOTAL</b><b>45,40 €</b></div><div class="barcode"></div>0 0 4   0 0 1   0 0 3</div></div>'''

def pixels():
    return """<div class="gamepad" id="declic">
    <div class="readout"><span>INPUT / OUTPUT</span><output id="xy" aria-live="polite">x = 5 · y = 3</output></div>
    <div class="field" tabindex="0" role="group" aria-label="Déplacez le vaisseau avec les flèches / Use the arrow keys">
    <svg viewBox="0 0 15 13" aria-hidden="true" shape-rendering="crispEdges">
    <path fill="#f9f4e3" d="M7 0h1v2h1v2h1v3h2v-2h1v3h2v4h-3v-1h-2v-1H5v1H3v1H0V8h2V5h1v2h2V4h1V2h1z"/>
    <path fill="#fc5a32" d="M7 4h1v2h1v2H6V6h1zM4 11h2v2H4zM9 11h2v2H9z"/>
    </svg></div>
    <div class="keys"><button data-dir="Left" aria-label="Gauche / Left">←</button><button data-dir="Up" aria-label="Haut / Up">↑</button><button data-dir="Down" aria-label="Bas / Down">↓</button><button data-dir="Right" aria-label="Droite / Right">→</button></div>
    <code id="step">x = 5; y = 3;</code></div>"""

def home():
    states=[
    ('Data, IA & développement','Data, AI & software','Petit, je me demandais comment une touche du clavier pouvait faire bouger un personnage à l’écran. Je voulais le programmer moi-même. Aujourd’hui, je suis en troisième année de BUT Informatique à Toulouse.','As a kid, I wondered how pressing a key could make a character move on screen. I wanted to program it myself. Today, I’m a third-year computer science student in Toulouse.',portrait(),'Portrait','Portrait','histoire.html','Mon histoire','My story'),
    ('Du clavier à l’écran','From keyboard to screen','Dans un jeu, qu’est-ce qui se passe entre le moment où j’appuie sur une flèche et celui où l’image bouge ? Essayez avec les flèches. Chaque pression modifie une coordonnée du vaisseau, puis le navigateur le redessine.','In a game, what happens between pressing an arrow key and seeing the image move? Try the arrows. Each press changes one coordinate of the ship, then the browser draws it again.',pixels(),'Le déclic','The spark','laboratoire.html#studio3d','Explorer le labo','Visit the lab'),
    ('Des données utiles','Working with data','Chez IT World, j’ai automatisé la création de fiches produits. Depuis, je m’intéresse à ce qui se passe quand les données arrivent en mauvais état. Dans DataFlow, j’ai créé un contrôle pour repérer les commandes en double.','At IT World I automated product page creation. Since then I’ve been curious about what happens when messy data comes in. In DataFlow, I built a check to catch duplicate orders.',receipt(),'Aujourd’hui','Today','dataflow.html','Voir DataFlow','See DataFlow')]
    return '<div class="wrap"><section class="cover">'+''.join(f'''<article class="scene scene{i}" {'hidden' if i else ''}><div class="covertext">{status()}
<h1>Fodé <i>Koné</i><em>.</em></h1>
{tr(role,role_en,'h2','role')}
{copy(fr,en)}
<div class="actions">{link(url,label,label_en)}{link('projets.html','Mes 6 projets','My 6 projects','under','→')}{resume()}</div>
</div><div class="visualpaper">{art}</div></article>''' for i,(role,role_en,fr,en,art,cap,cap_en,url,label,label_en) in enumerate(states))+'''
<div class="selector"><span class="coordinates">TOULOUSE, FR &nbsp; / &nbsp; <time id="clock"></time></span><div class="tabs">'''+''.join(f'<button data-scene="{i}" aria-pressed="{str(i==0).lower()}"><small>0{i+1}</small>{tr(a[5],a[6])}</button>' for i,a in enumerate(states))+'''</div></div></section>
<section class="selection"><div class="spread">'''+tr('Projets choisis','Selected work','h2','sub')+link('projets.html','Tous les projets (6)','All projects (6)','under','→')+'''</div>
<div class="picks">'''+''.join(f'<a href="{slug}.html" class="pick c{i}"><span class="art" data-art="{i}"></span><h3>{name}<span>↗</span></h3>{tr(f,e)}</a>' for i,name,slug,f,e in [(2,'DataFlow','dataflow','Contrôler les commandes avant l’import','Validate orders before import'),(0,'AeroPredict','aeropredict','Anticiper la fin de vie d’un moteur simulé','Estimate the useful life of a simulated engine'),(1,'TicketLens','ticketlens','Orienter les demandes de support','Route support requests')])+'''</div></section>'''+'<aside class="stage">'+section('Stage · Colomiers, 2026','Internship · Colomiers, 2026')+tr('Dix semaines pour mettre une boutique en ligne.','Ten weeks to launch an online shop.','h2','sub')+copy('Chez IT World, j’ai relié un catalogue PHP et MySQL à deux API. Icecat fournit les caractéristiques des produits et Groq génère leurs descriptions. J’ai ensuite déployé le site sur Linux avec Apache.','At IT World, I connected a PHP and MySQL catalog to two APIs. Icecat supplies the specifications and Groq generates descriptions. I then deployed the store on Linux with Apache.')+link('histoire.html#itworld','Lire mon parcours','Read my story','under','→')+'</aside></div>'

def story():
    blocks=[
    ('01 / Les débuts','01 / Beginnings','Je voulais le faire moi-même.','I wanted to build it myself.',
    'Quand j’étais petit, je me demandais comment un logiciel pouvait afficher des images et suivre les instructions que je donnais à mon PC. Dans les jeux, ça m’intriguait encore plus. J’appuyais sur une touche et le personnage bougeait. J’avais envie de comprendre ce qui se passait entre les deux et de le programmer moi-même.',
    'As a child I wondered how software could draw images and follow instructions on my PC. Games made me even more curious. I pressed a key and the character moved. I wanted to understand what happened in between and code it myself.'),
    ('02 / IUT de Toulouse · Depuis 2023','02 / Toulouse IUT · Since 2023','Pourquoi les données ?','Why data?',
    'Je suis en troisième année de BUT Informatique, parcours gestion et exploitation des données. À l’IUT, j’ai modélisé des bases sous Oracle et créé des tableaux de bord Power BI à partir d’Open Food Facts. J’aime pouvoir remonter d’un chiffre affiché à l’écran jusqu’aux lignes qui ont servi à le calculer. J’ai obtenu mon DUT en 2026.',
    'I am in the third year of a computer science degree specializing in data management. My coursework includes Oracle database design and Power BI dashboards based on Open Food Facts. I enjoy tracing a number on a dashboard back to the rows behind it. I earned my DUT in 2026.'),
    ('03 / Rentrée Discount · Étés 2025 et 2026','03 / Rentrée Discount · Summers 2025 and 2026','Côté entrepôt.','In the warehouse.',
    'J’ai réceptionné les marchandises, rangé les articles puis préparé et emballé les commandes. Quand on cherche la dernière boîte dans un rayon, on comprend vite pourquoi il faut pouvoir se fier à la colonne « stock ».',
    'I received and shelved products, then picked and packed orders. I know what a stock column means when you actually have to find an item on a shelf.'),
    ('04 / IT World · Avril à juin 2026','04 / IT World · April–June 2026','Côté boutique.','Building the shop.',
    'Pendant dix semaines à Colomiers, j’ai développé le catalogue, le panier, les comptes clients et les confirmations de commande par e-mail. Pour alimenter les fiches produits, j’ai connecté Icecat et Groq à la boutique PHP et MySQL, avant le déploiement sous Linux et Apache.',
    'During ten weeks in Colomiers I built the catalog, shopping cart, customer accounts and order confirmation emails. I connected Icecat and Groq to the PHP and MySQL shop for product pages before deploying on Linux and Apache.'),
    ('05 / Job étudiant · Le week-end','05 / Weekend student job','Mon job au drive.','My weekend job.',
    'À côté de mes études, je travaille au drive le week-end. Je prépare les commandes des clients et je m’occupe aussi de la livraison selon les besoins.',
    'Alongside my studies I work weekends in grocery pickup. I prepare customer orders and also handle deliveries when needed.'),
    ('06 / Après les cours','06 / After class','Mon sport, la musculation.','My sport is strength training.',
    'En dehors des cours et du travail, j’aime le sport. Je fais de la musculation, souvent le soir.',
    'Outside of classes and work I enjoy sports. I lift weights, usually in the evening.')]
    return '<div class="wrap narrative"><div class="side">'+section('Fodé Koné / Mon histoire','Fodé Koné / My story')+title('Du clavier à l’écran.','From keyboard to screen.')+portrait()+'</div><div>'+''.join(
    '<article class="chapter" id="'+anchor+'">'+section(a,b)+tr(c,d,'h2','sub')+copy(e,f)+extra+'</article>' for (a,b,c,d,e,f),anchor,extra in zip(blocks,['enfance','iut','entrepot','itworld','drive','sport'],[link('index.html#declic','Essayer au clavier','Try it with your keyboard','under'),'','',resume(),'',link('laboratoire.html#series','Ouvrir mon carnet interactif','Open my interactive log','under')]))+'</div></div>'

def contact():
    return '<div class="wrap contactpage"><section>'+status()+title('On se rencontre ?','Let’s meet.')+copy('Je cherche une équipe où je pourrai travailler sur des données, de l’IA ou du développement logiciel pendant douze semaines. J’aimerais ensuite poursuivre en master MIAGE en alternance dès septembre 2027.','I am looking for a team where I can work on data, AI or software for twelve weeks. I plan to pursue a MIAGE master’s degree through an apprenticeship from September 2027.')+'<div class="actions">'+resume()+link('https://github.com/fode-kone','Mon GitHub','My GitHub','under')+'</div></section><section class="note">'+section('Écrire à Fodé','Write to Fodé')+'''
<a class="address" href="mailto:fodek673@gmail.com">fodek673@gmail.com</a>
<button id="copy" class="under">'''+tr('Copier l’adresse','Copy address')+'''</button><span id="feedback" role="status"></span>
<div class="subjects">'''+tr('Je souhaite proposer…','I’d like to discuss…','b')+''.join(f'<a href="mailto:fodek673@gmail.com?subject={sub}">{tr(fr,en)} ↗</a>' for fr,en,sub in [('Un stage en avril','An internship in April','Stage%20-%20avril%202027'),('Une alternance en septembre','An apprenticeship in September','Alternance%20-%20septembre%202027'),('Un échange autour d’un projet','One of your projects','Discussion%20projet')])+'''</div></section></div>'''

def training():
    return '''<article class="training" id="series"><div>'''+section('01 / Musculation','01 / Strength training')+tr('Une répétition de plus.','One more rep.','h2','sub')+copy('J’aime la musculation. Pour comparer deux séances sur un même exercice, j’ai codé ce carnet. Modifiez le poids et les répétitions de chaque série pour voir le volume total soulevé.','I love strength training. I built this log to compare two sessions of the same exercise. Change the load and reps for each set to see total lifting volume.')+tr('Exemple fictif, sans sauvegarde. Le volume se calcule en multipliant le poids par les répétitions de chaque série, puis en additionnant les trois résultats.','Fictional example. Values are not saved. Volume is the sum of weight times repetitions across all three sets.','small')+'''</div><div class="log"><div class="logline">'''+tr('Série','Set')+'<span>Kg</span>'+tr('Répétitions','Reps')+'</div>'+''.join(f'<div class="logline"><b>0{i+1}</b><input type="number" min="0" max="500" step="any" value="60" aria-label="Kg {i+1}"><input type="number" min="0" max="150" step="1" value="{10-i}" aria-label="Reps {i+1}"></div>' for i in range(3))+'''<div class="compare"><label>'''+tr('Séance précédente','Previous session')+'''<span>1 560 kg</span></label><div><i></i></div><label>'''+tr('Aujourd’hui','Today')+'''<output id="volume"></output></label><div><i></i></div></div><div class="spread"><strong role="status" id="change"></strong><button class="under" id="clear">'''+tr('Réinitialiser','Reset')+'''</button></div></div></article>'''

def hero_footer():
    return '''<footer><div class="wrap"><div>'''+section('Toulouse · Avril 2027','Toulouse · April 2027')+tr('Une place dans votre équipe ?','Room on your team?','h2','sub')+'''</div><div class="actions">'''+link('contact.html','Me contacter','Contact me')+'''<a href="mailto:fodek673@gmail.com">fodek673@gmail.com ↗</a></div></div></footer>'''
