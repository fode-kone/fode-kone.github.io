"""Generate accessible static pages. Run with python build.py."""
from hashlib import sha256
from views import src, section, tr, title, copy, link, home, story, contact, hero_footer, training

def read(file):
    return (src/file).read_text(encoding="utf-8")
version=sha256(''.join(map(read,['style.css','theme.css','play.js','gallery.js','interface.js','sculpture.js'])).encode()).hexdigest()[:10]
shell=read('template.html')
clip,lab,grid=read('components.html').split('<!-- cut -->')
nav=[('index','Accueil','Home'),('histoire','Mon histoire','My story'),('projets','Projets','Work'),('laboratoire','Labo','Lab')]
def page(key,name,desc,content,active=None):
    menu=''.join('<a href="'+k+'.html" '+('aria-current="page"' if k==(active or key) else '')+'>'+tr(fr,en)+'</a>' for k,fr,en in nav)
    parts={'TITLE':name,'PAGE':key,'VERSION':version,'DESC':desc,'CONTENT':content,'CLIP':clip,'NAV':menu,
           'CTA':link('contact.html','Me contacter','Contact me','primary'),
           'FOOTER':hero_footer() if key!='contact' else ''}
    html=shell
    for k,v in parts.items():html=html.replace('@@'+k+'@@',v)
    assert '@@' not in html,key
    (src/(key+'.html')).write_text(html,encoding='utf-8',newline='\n')
    print(key,len(html))

page('index','Data, IA et développement à Toulouse','Du clavier aux bases de données. Étudiant en BUT Informatique à Toulouse, je cherche un stage de 12 semaines en avril 2027.',home())
page('histoire','Mon histoire','Mon parcours entre le BUT Informatique, IT World, mon job étudiant au drive et la musculation.',story())
page('contact','Me contacter','Proposer un stage en avril 2027 ou une alternance dès septembre à Fodé Koné.',contact())
page('projets','Six applications à essayer','Six projets personnels autour des données, du développement, des réseaux et de l’intelligence artificielle.','<div class="wrap workpage">'+section('Six projets personnels · Données de démonstration','Six personal projects · Demo data')+grid+'<button class="under" id="match">'+tr('Comparer mon offre à ces projets','Match a role to these projects')+' ↗</button></div>')
page('laboratoire','Laboratoire','Trois expériences à manipuler. Un carnet de musculation, un atelier SQL et un studio de particules en 3D.',
    '<div class="wrap labpage">'+title('Mon labo.','My lab.')+training()+
    '<section class="workshop">'+section('02 / Bases de données','02 / Databases')+tr('Huit commandes, trois requêtes.','Eight orders, three queries.','h2','sub')+copy('À l’IUT, je travaille sur des bases de données. Voici trois exercices pour tester des filtres, un tri et un regroupement sur des ventes fictives. Cet atelier interprète un sous-ensemble SQL.','I study databases at university. Try filtering, sorting and grouping fictional orders using a small subset of SQL.')+
    '<button class="primary" data-app="6">'+tr('Ouvrir l’atelier SQL','Open SQL lab')+' ↗</button></section>'+
    '<section class="hero" id="studio3d"><div>'+section('03 / Graphisme génératif','03 / Generative art')+tr('16 320 points en mouvement.','16,320 points in motion.','h2','sub')+
    copy('J’ai utilisé des fonctions trigonométriques pour donner trois formes au même nuage de points. Faites-le pivoter, choisissez une couleur dans le studio et exportez votre composition.','I used trigonometry to map the same particles into three shapes. Rotate them, choose a color in the studio and export your image.')+'</div>'+lab+'</section></div>')
cases=[
('AeroPredict','Quand faut-il donner l’alerte ?','When should an alert fire?',
'Un moteur peut être proche de la fin de sa durée de vie simulée sans déclencher d’alerte. En avancer le déclenchement permet de repérer davantage de cas, mais augmente aussi le nombre de fausses alertes.',
'A simulated engine may be close to the end of its useful life without an alert. An earlier warning can catch more cases but also raises more false alarms.',
'J’ai séparé le seuil d’alerte de la définition des cas à détecter. Sur la validation, passez de 30 à 40 cycles. Quatre moteurs supplémentaires sont repérés et cinq fausses alertes apparaissent. La mesure d’erreur ci-dessous vient du lot de test distinct.',
'I separated the warning threshold from the definition of a positive case. Moving from 30 to 40 cycles in validation catches four more engines and adds five false alarms. The error below is measured on a separate test set.'),
('TicketLens','Qui doit lire ce ticket ?','Who should read this ticket?',
'Une demande comme « Pouvez-vous m’aider demain ? » ne donne aucun indice sur l’équipe à prévenir. Je voulais qu’un modèle puisse aussi dire qu’il manque une information.',
'A request like “Can you help me tomorrow?” says nothing about who can help. I wanted the model to acknowledge missing information.',
'J’ai entraîné un modèle bayésien sur des messages fictifs en français. Essayez « Inconnu », puis ajoutez « paiement en double ». Le modèle montre les mots qui distinguent les deux premières équipes. Vous pouvez aussi le corriger.',
'I trained a Bayesian classifier on fictional French messages. Try “Inconnu”, then add “paiement en double”. The model highlights words that distinguish the top two teams. You can also correct it.'),
('DataFlow','La même commande deux fois ?','The same order twice?',
'Au drive, deux clients peuvent acheter les mêmes produits. Le montant ne suffit donc pas à repérer un doublon. Dans ce projet personnel, je pars d’un fichier fictif et je contrôle l’identifiant de chaque commande.',
'Two customers can buy identical items. The total is not enough to spot a duplicate. In this personal project, I check the order ID in a synthetic file.',
'J’ai séparé ce qui peut être normalisé, comme un espace de trop, de ce qui nécessite une vérification. Cliquez sur les rejets et cherchez « Doublon ». La ligne source et le motif restent accessibles.',
'I separated safe cleanup, such as trimming spaces, from cases needing review. Open rejected rows and search for “Doublon” to find both the source row and the reason.'),
('NetGuard','Quelle partie du réseau est touchée ?','Which part of the network is affected?',
'Une seule coupure peut faire remonter plusieurs alertes. Je voulais permettre à quelqu’un de situer les machines concernées avant de lire les relevés en détail.',
'One outage can trigger several alerts. I wanted the operator to locate affected machines before inspecting measurements.',
'J’ai relié une carte à une chronologie de mesures simulées. Rejouez l’incident et acquittez une alerte. On distingue ainsi la prise en charge par une personne du retour du service.',
'I linked a map to a simulated timeline. Replay an incident and acknowledge an alert. Acknowledgment and actual recovery are deliberately separate.'),
('TalentMatch','À quelle offre répondre ce soir ?','Which opening should I apply for tonight?',
'Entre les cours et mon job du week-end, j’ai besoin de retrouver rapidement les offres qui correspondent à mes compétences et de savoir où j’en suis dans mes démarches.',
'Between classes and my weekend job, I need a quick way to find relevant openings and see how far I have got with each application.',
'J’ai choisi une règle que je peux vérifier. Une compétence commune compte pour le score, quel que soit le niveau attendu. Changez une compétence et observez le classement. Le score sert à trier mes recherches, il ne prédit pas un recrutement.',
'I chose a rule I could inspect. Each shared skill counts regardless of the level required. Change a skill and watch the ranking. It helps organize a search and cannot predict hiring outcomes.'),
('Commerce360','Que remettre en rayon cette semaine ?','What needs restocking this week?',
'J’ai travaillé en entrepôt et au drive. Pour cette simulation, je me suis placé du côté de la personne qui doit décider quoi commander pour chaque magasin.',
'Having worked in a warehouse and in grocery pickup, I built a simulation from the point of view of someone deciding what to order for each shop.',
'Je compare chaque jour aux quatre mêmes jours de la semaine précédents. Pour le réassort, je projette la demande sur la couverture choisie puis je retire le stock local. Changez de magasin et faites varier le nombre de jours. Les délais de livraison restent hors du modèle.',
'I compare weekdays with their four previous occurrences. For restocking I project demand over the chosen coverage and subtract local stock. Change stores and coverage days. Delivery times are not modeled.')]
for i,(name,fr,en,a,b,c,d) in enumerate(cases):
    nextcase=cases[(i+1)%6][0]
    preview=(f'<button data-app="1" class="sample"><small>TicketLens · {tr("Exemple","Sample")}</small>'+tr('« Mon compte est bloqué depuis hier. »','“My account has been locked since yesterday.”','strong')+tr('Tester le classement ↗','Try classification ↗')+'</button>') if i==1 else f'<video aria-label="{name} · FR" controls playsinline preload="none" poster="media/{name}.jpg" src="media/{name}.mp4"></video>'
    page(name.lower(),name,fr,'<div class="wrap casestudy" data-case="'+str(i)+'">'+link('projets.html','Tous les projets','All work','under','↖')+
    '<div class="caselead"><div>'+section('Projet personnel / '+name,'Personal project / '+name)+title(fr,en)+copy(a,b)+
    '<div class="actions"><button class="primary" data-app="'+str(i)+'">'+tr('Essayer '+name,'Try '+name)+' ↗</button><span id="repo"></span></div></div><div class="c'+str(i)+'"><button class="art" data-art="'+str(i)+'" data-app="'+str(i)+'" aria-label="'+name+'"></button></div></div>'+
    '<div class="projection">'+preview+'</div><div class="reason"><div>'+section('Mon choix','My approach')+copy(c,d)+'</div><div id="metric"></div></div><div class="spread"><span id="watch"></span>'+link(nextcase.lower()+'.html',nextcase,nextcase,'under','→')+'</div></div>','projets')
