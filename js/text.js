// DATO DEMO — reemplazar: dirección, redes, precios MXN, límites y todo el contenido comercial.
const config={
 address:'Av. Miguel Ángel de Quevedo 742, Local HOM, Coyoacán, CDMX, México',
 social:{Instagram:'https://www.instagram.com/babyshowershom/',Facebook:'https://www.facebook.com/babyshowershom/'},
 prices:[3900,7900,13900], limits:[30,70], 
 // Google Analytics 4 (G-...) y Meta Pixel (ID numérico). En blanco permanecen inactivos.
 ga:'', pixel:''
};
// Cada línea es una clave con sus versiones ES | EN | FR.
const dict={es:{},en:{},fr:{}};
const copy=`
kidOne|¡Que empiece|Let’s get|Que la fête
kidTwo|la fiesta!|the party going!|commence !
kidTop|Fiestas infantiles en CDMX|Kids’ parties in Mexico City|Fêtes d’enfants à Mexico
kidBody|Juegos por edades, música y piñata. Cuéntanos cuántos años cumple y te proponemos un plan.|Games, music and a piñata. Tell us your child’s age and we’ll suggest a party plan.|Jeux, musique et piñata. Indique-nous l’âge de ton enfant pour un programme sur mesure.
kidInfo|Pedir informes por WhatsApp|Ask us on WhatsApp|Infos sur WhatsApp
kidLink|Ver paquetes|See packages|Voir les formules
kidText|Hola, quiero informes para un cumpleaños infantil. ¿Qué juegos ofrecen según la edad, qué fechas tienen libres y cuánto cuesta la animación?|Hi! I’d like details for a child’s birthday. What games do you offer for different ages, what dates are available and how much does it cost?|Bonjour ! Pour un anniversaire enfant, quels jeux proposez-vous selon l’âge, quelles sont vos disponibilités et vos tarifs ?
kidShort|Informes|Ask us|Infos
kidParty|¿Cuándo cumple años?|When’s the birthday?|C’est quand, son anniversaire ?
djTop|Animación y juegos en CDMX|Games and hosts in Mexico City|Jeux et animation à Mexico
djIntro|Tú eliges la canción. Nosotros ponemos a bailar hasta a la abuela.|You pick the song. We’ll get everyone dancing, even Grandma.|Choisis la chanson. On fera danser même mamie.
djCTA|Cotizar mi fiesta|Get a party quote|Demander un devis
djText|Hola, quiero cotizar un baby shower con música y juegos. ¿Qué paquetes tienen?|Hi, I’d like a quote for a baby shower with music and games. What packages do you offer?|Bonjour, je voudrais un devis pour une baby shower avec musique et jeux. Quelles formules proposez-vous ?
pause|Pausar video|Pause video|Mettre en pause
play|Reproducir video|Play video|Lire la vidéo
bear|Tú pones el pretexto. Nosotros armamos la fiesta.|You bring the occasion. We bring the party.|À toi le prétexte. À nous la fête !
movie|Un secreto, una cuenta regresiva y todas las cámaras listas.|One secret, one countdown, every camera ready.|Un secret, un compte à rebours et des appareils prêts.
paper|Una historia que empieza con juegos y termina con una gran sorpresa.|A story that starts with games and ends with a big surprise.|Une histoire qui commence par des jeux et finit par une grande surprise.

ticker|Baby showers~Revelaciones~Animación~Cumpleaños~Bautizos~Despedidas|Baby showers~Gender reveals~Party hosts~Birthdays~Baptisms~Bachelorette parties|Baby showers~Révélations~Animation~Anniversaires~Baptêmes~Fêtes entre amies
second|o Mujer?|or girl?|ou garçon ?
first|¿Hombre|Boy|Fille
motto|¿Hombre o Mujer?|Boy or girl?|Fille ou garçon ?
agency|Animación de baby showers · CDMX|Baby shower hosts · Mexico City|Animation de baby showers · Mexico
home|Inicio|Home|Accueil
events|Eventos|Events|Événements
gallery|Galería|Gallery|Galerie
plans|Paquetes|Packages|Formules
faq|Preguntas frecuentes|Frequently asked questions|Questions fréquentes
contact|Contacto|Contact|Contact
where|¿Dónde estamos?|Where are we?|Où sommes-nous ?
place|Ubicación|Location|Adresse
city|CDMX y área metropolitana|Greater Mexico City|Mexico et sa métropole
slogan|Nosotros animamos la fiesta. Tú vive la sorpresa con los tuyos.|We host the games and the big reveal. You enjoy the surprise.|On anime la fête. Profite de la surprise avec tes proches.
quote|Cotizar por WhatsApp|Get a WhatsApp quote|Devis sur WhatsApp
short|Cotizar|Get a quote|Devis
dial|Llamar|Call|Appeler
services|Baby shower~Revelación de género~Cumpleaños infantil~Bautizo~Despedida de soltera|Baby shower~Gender reveal~Kids’ birthday~Baptism~Bachelorette party|Baby shower~Révélation du sexe de bébé~Anniversaire enfant~Baptême~Enterrement de vie de jeune fille
phrases|un baby shower~una revelación de género~un cumpleaños infantil~un bautizo~una despedida de soltera|a baby shower~a gender reveal~a kids’ birthday~a baptism~a bachelorette party|une baby shower~une fête de révélation du sexe de bébé~un anniversaire enfant~un baptême~un enterrement de vie de jeune fille
desc|Conducimos los juegos y abrimos los regalos contigo.~Guardamos el secreto y dirigimos la cuenta regresiva.~Retos por equipos, baile y la hora de la piñata.~Juegos para que convivan todas las generaciones.~Anécdotas, retos y un brindis por la novia.|Hosted games and a gift-opening celebration.~We keep the secret and lead the countdown.~Team games, dancing and piñata time.~Family games that bring generations together.~Stories, challenges and a toast to the bride.|Jeux animés et ouverture des cadeaux ensemble.~On garde le secret et on lance le compte à rebours.~Défis en équipe, danse et piñata.~Des jeux pour réunir les générations.~Anecdotes, défis et toast à la mariée.
want|Quiero este|I want this|Je choisis ça
basic|Básico|Basic|Essentiel
from|Desde|From|Dès
flip|Toca para ver qué incluye|Tap to see what’s included|Voir les prestations
back|Volver|Back|Retour
fav|El favorito|Top pick|Coup de cœur
book|Apartar este paquete|Book this package|Réserver cette formule
inc0|Hasta 30 invitados~90 minutos con animador y micrófono~4 juegos con materiales~Música y bocina|Up to 30 guests~90 minutes with a host and mic~4 games with supplies~Music and speaker|Jusqu’à 30 invités~90 min avec animateur et micro~4 jeux avec matériel~Musique et enceinte
inc1|Hasta 70 invitados~2 horas de conducción y sonido~6 juegos con premios~Revelación con confeti o piñata|Up to 70 guests~2 hours of hosting and sound~6 games with prizes~Confetti reveal or piñata|Jusqu’à 70 invités~2 h d’animation et sonorisation~6 jeux avec lots~Révélation avec confettis ou piñata
inc2|Hasta 200 invitados~3 horas con dos animadores y DJ~8 juegos y revelación a tu medida~Mesa de dulces y piñata|Up to 200 guests~3 hours with two hosts and a DJ~8 games and a custom reveal~Candy table and piñata|Jusqu’à 200 invités~3 h avec deux animateurs et un DJ~8 jeux et révélation sur mesure~Bar à bonbons et piñata
quick|Cotizador rápido|Quick quote|Devis express
type|Tipo de evento|Event type|Type de fête
guests|Invitados|Guests|Invités
suggest|Te recomendamos|We recommend|Notre conseil
how|Cómo funciona|How it works|Mode d’emploi
steps|Cotiza por WhatsApp~Apartas tu fecha~Nosotros animamos todo|Get a WhatsApp quote~Reserve your date~We host your party|Demande un devis sur WhatsApp~Réserve ta date~On anime la fête
party|¿Lista para la fiesta?|Ready to party?|Prête pour la fête ?
reviews|Así lo vivieron|Party stories|Leurs souvenirs
example|Testimonios ficticios para esta demo.|Fictional reviews for this demo.|Témoignages fictifs pour cette démo.
stories|Mi mamá terminó jugando más que todos. ¡Y eso que juró que solo iba por el pastel!~Les entregamos el sobre cerrado. Hasta nosotros nos enteramos con la cuenta regresiva.~La animadora se aprendió los nombres de los abuelos. Al final ellos ganaron el concurso de baile.|Mom played every game. She swore she was only coming for the cake!~We gave them a sealed envelope. Even we had to wait for the countdown!~Our host learned the grandparents’ names. They ended up winning the dance contest.|Ma mère a participé à tous les jeux. Elle qui venait juste pour le gâteau !~On leur a donné une enveloppe scellée. Même nous, on a attendu le compte à rebours !~L’animatrice a retenu les prénoms des grands-parents. Ils ont gagné le concours de danse !
questions|¿Con cuánta anticipación aparto?~¿Llevan todo el mobiliario?~¿Puedo personalizar los colores?~¿Cómo aparto mi fecha?~¿Qué zonas cubren?|How early should I book?~Do you bring all the furniture?~Can I pick my colours?~How do I reserve a date?~Which areas do you cover?|Quand faut-il réserver ?~Apportez-vous le mobilier ?~Puis-je choisir les couleurs ?~Comment réserver une date ?~Quelles zones desservez-vous ?
answers|Te sugerimos 3 semanas, o 6 para sábados y puentes. Si urge, escríbenos hoy.~Llevamos el sonido y los materiales de juego. Podemos cotizar mesas, sillas y mantelería aparte.~¡Sí! Mándanos una foto y armamos una paleta de hasta cuatro tonos a tu gusto.~Confirmamos disponibilidad por WhatsApp. Apartas con el 30 % por SPEI o tarjeta y liquidas 48 horas antes.~Toda la CDMX, incluyendo Coyoacán, Benito Juárez, Tlalpan e Iztapalapa. También Ecatepec y Naucalpan. El traslado se calcula según tu colonia.|Allow 3 weeks, or 6 for Saturdays and long weekends. In a hurry? Message us today.~We bring sound equipment and game supplies. Tables, chairs and linens are available at extra cost.~Yes! Send a photo and we’ll build a palette of up to four colours.~Check availability on WhatsApp. Pay a 30% deposit by SPEI transfer or card and the balance 48 hours before the event.~All of Mexico City including Coyoacán, Benito Juárez, Tlalpan and Iztapalapa, plus Ecatepec and Naucalpan. Travel costs depend on your neighbourhood.|Prévois 3 semaines, ou 6 pour les samedis et les week-ends prolongés. Une urgence ? Écris-nous !~On apporte le matériel de jeu et de sonorisation. Tables, chaises et nappes en supplément.~Oui ! Envoie une photo pour créer une palette de quatre couleurs maximum.~Vérifie la disponibilité sur WhatsApp. Verse 30 % par virement SPEI ou carte et règle le solde 48 h avant la fête.~Tout Mexico, dont Coyoacán, Benito Juárez, Tlalpan et Iztapalapa, ainsi qu’Ecatepec et Naucalpan. Le déplacement dépend du quartier.
stats|8 años y más de 460 fiestas en México.|8 years and over 460 parties in Mexico.|8 ans et plus de 460 fêtes au Mexique.
hours|Lunes a sábado de 10 a 19 h · Solo con cita.|Monday to Saturday, 10 am–7 pm · By appointment.|Du lundi au samedi de 10 h à 19 h · Sur rendez-vous.
name|Tu nombre|Your name|Ton prénom
date|Fecha del evento|Event date|Date de la fête
message|Cuéntanos tu idea (opcional)|Tell us your idea (optional)|Ton idée (facultatif)
hello|Hola, quiero cotizar {event}.|Hi, I’d like a quote for {event}.|Bonjour, je voudrais un devis pour {event}.
reserve|Hola, quiero apartar el paquete {plan}.|Hi, I’d like to book the {plan} package.|Bonjour, je voudrais réserver la formule {plan}.
request|Hola, soy {name}. Quiero cotizar {event} el {date} para {n} personas.|Hi, I’m {name}. I’d like a quote for {event} on {date} for {n} guests.|Bonjour, je m’appelle {name}. Je voudrais un devis pour {event} le {date} pour {n} personnes.
estimate|Hola, quiero cotizar {event} para {n} personas con el paquete {plan}.|Hi, I’d like a quote for {event} for {n} guests with the {plan} package.|Bonjour, je voudrais un devis pour {event} pour {n} personnes avec la formule {plan}.
rights|Todos los derechos reservados.|All rights reserved.|Tous droits réservés.
open|Abrir menú|Open menu|Ouvrir le menu
close|Cerrar|Close|Fermer
previous|Anterior|Previous|Précédent
next|Siguiente|Next|Suivant
top|Subir|Back to top|Haut de page
pics|Decoración de baby shower~Detalles de la fiesta~Celebración en familia~Fiesta de bienvenida|Baby shower decor~Party details~Family celebration~Welcome party|Décor de baby shower~Détails de la fête~Fête de famille~Fête de bienvenue
`;
for(const row of copy.trim().split('\n')){
 if(!row.trim())continue;const [key,...values]=row.split('|');
 Object.keys(dict).forEach((l,i)=>dict[l][key]=values[i].includes('~')?values[i].split('~'):values[i])
}
function pref(k,v){try{if(v)localStorage.setItem(k,v);return localStorage.getItem(k)}catch{return null}}
let lang=pref('hom-lang')||navigator.language.slice(0,2).toLowerCase()
if(!Object.hasOwn(dict,lang))lang='es'
const palettes={vibrante:'#ffdc39',neon:'#13081f',anime:'#fff8ee',kids:'#fff5db',cine:'#190f13',papel:'#fff2d7'}
let theme=pref('hom-theme-v3')
if(!Object.hasOwn(palettes,theme))theme='vibrante'
document.querySelector('meta[name=theme-color]').content=palettes[theme]
// El carrusel, sus indicadores y los dos selectores usan el mismo orden.
const order=[4,0,1,3,2]
for(const tr of Object.values(dict)){
 for(const k of ['services','desc','phrases'])tr[k]=order.map(i=>tr[k][i])
 tr.ticker=[...tr.services,tr.ticker[2]]
}
document.documentElement.dataset.theme=theme
document.documentElement.lang=lang
