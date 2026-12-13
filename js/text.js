// DATO DEMO — reemplazar: dirección, redes, precios MXN, límites y todo el contenido comercial.
const config={
 address:'Av. Miguel Ángel de Quevedo 742, Local HOM, Coyoacán, CDMX, México',
 social:{Instagram:'https://www.instagram.com/babyshowershom/',Facebook:'https://www.facebook.com/babyshowershom/'},
 prices:[3900,7900,13900], limits:[30,70], ga:'', pixel:''
};
// Cada línea es una clave con sus versiones ES | EN | FR.
const dict={es:{},en:{},fr:{}};
const copy=`
home|Inicio|Home|Accueil
events|Eventos|Events|Événements
gallery|Galería|Gallery|Galerie
plans|Paquetes|Packages|Formules
faq|Preguntas frecuentes|Frequently asked questions|Questions fréquentes
contact|Contacto|Contact|Contact
where|¿Dónde estamos?|Where are we?|Où sommes-nous ?
place|Ubicación|Location|Adresse
city|CDMX y área metropolitana|Greater Mexico City|Mexico et sa métropole
slogan|Tú pones el pretexto. Nosotros armamos la fiesta.|You bring the occasion. We bring the party.|À toi le prétexte. À nous la fête !
quote|Cotizar por WhatsApp|Get a WhatsApp quote|Devis sur WhatsApp
short|Cotizar|Get a quote|Devis
dial|Llamar|Call|Appeler
services|Baby shower~Revelación de género~Cumpleaños infantil~Bautizo~Despedida de soltera|Baby shower~Gender reveal~Kids’ birthday~Baptism~Bachelorette party|Baby shower~Révélation du sexe de bébé~Anniversaire enfant~Baptême~Enterrement de vie de jeune fille
phrases|un baby shower~una revelación de género~un cumpleaños infantil~un bautizo~una despedida de soltera|a baby shower~a gender reveal~a kids’ birthday~a baptism~a bachelorette party|une baby shower~une fête de révélation du sexe de bébé~un anniversaire enfant~un baptême~un enterrement de vie de jeune fille
desc|Apapachos, juegos y una mesa de antojos.~Todo el color en un solo ¡pum!~Piñata, pastel y dulces hasta en los bolsillos.~Flores y detalles para celebrar en familia.~Un brindis con tus amigas antes del sí.|Hugs, games and a table full of treats.~A burst of colour for the big reveal!~Piñata, cake and pockets full of candy.~Flowers and thoughtful touches for the family.~A toast with friends before you say yes.|Câlins, jeux et table de gourmandises.~Une explosion de couleurs pour la surprise !~Piñata, gâteau et bonbons plein les poches.~Des fleurs pour une belle journée en famille.~Un toast entre amies avant le grand oui.
want|Quiero este|I want this|Je choisis ça
basic|Básico|Basic|Essentiel
from|Desde|From|Dès
flip|Toca para ver qué incluye|Tap to see what’s included|Voir les prestations
back|Volver|Back|Retour
fav|El favorito|Top pick|Coup de cœur
book|Apartar este paquete|Book this package|Réserver cette formule
inc0|Hasta 30 personas~Arco de globos de 2 m~Fondo con nombre y 2 pedestales~Montaje y desmontaje|Up to 30 guests~2 m balloon arch~Name backdrop and 2 plinths~Setup and removal|Jusqu’à 30 personnes~Arche de ballons de 2 m~Décor personnalisé et 2 socles~Montage et démontage
inc1|Hasta 70 personas~Todo lo del Básico~Mesa de dulces y piñata~Mesas, sillas y mantelería|Up to 70 guests~Everything in Basic~Candy table and piñata~Tables, chairs and linens|Jusqu’à 70 personnes~Toute la formule Essentiel~Bar à bonbons et piñata~Tables, chaises et nappes
inc2|Hasta 200 personas~Todo lo del Premium~Flores y letrero de neón~DJ y fotografía por 3 horas|Up to 200 guests~Everything in Premium~Flowers and a neon sign~DJ and photography for 3 hours|Jusqu’à 200 personnes~Toute la formule Premium~Fleurs et enseigne néon~DJ et photos pendant 3 h
quick|Cotizador rápido|Quick quote|Devis express
type|Tipo de evento|Event type|Type de fête
guests|Invitados|Guests|Invités
suggest|Te recomendamos|We recommend|Notre conseil
how|Cómo funciona|How it works|Mode d’emploi
steps|Cotiza por WhatsApp~Apartas tu fecha~Nosotros montamos todo|Get a WhatsApp quote~Reserve your date~We set everything up|Demande un devis sur WhatsApp~Réserve ta date~On installe tout
party|¿Lista para la fiesta?|Ready to party?|Prête pour la fête ?
reviews|Así lo vivieron|Party stories|Leurs souvenirs
example|Testimonios ficticios para esta demo.|Fictional reviews for this demo.|Témoignages fictifs pour cette démo.
stories|Mi mamá terminó jugando más que todos. ¡Y eso que juró que solo iba por el pastel!~El arco de globos quedó idéntico a mi dibujo. Hasta le pusieron las estrellitas.~Llegaron antes que nosotros. Cuando abrimos la puerta ya estaba lista la mesa de dulces.|Mom played every game. She swore she was only coming for the cake!~The balloon arch looked just like my sketch, down to the tiny stars.~They beat us there. By the time we opened the door the candy table was ready.|Ma mère a participé à tous les jeux. Elle qui venait juste pour le gâteau !~L’arche ressemblait à mon dessin, jusqu’aux petites étoiles.~À notre arrivée, le bar à bonbons était déjà installé.
questions|¿Con cuánta anticipación aparto?~¿Llevan todo el mobiliario?~¿Puedo personalizar los colores?~¿Cómo aparto mi fecha?~¿Qué zonas cubren?|How early should I book?~Do you bring all the furniture?~Can I pick my colours?~How do I reserve a date?~Which areas do you cover?|Quand faut-il réserver ?~Apportez-vous le mobilier ?~Puis-je choisir les couleurs ?~Comment réserver une date ?~Quelles zones desservez-vous ?
answers|Te sugerimos 3 semanas, o 6 para sábados y puentes. Si urge, escríbenos hoy.~Premium y VIP incluyen mesas, sillas y mantelería. En Básico se cotizan aparte.~¡Sí! Mándanos una foto y armamos una paleta de hasta cuatro tonos a tu gusto.~Confirmamos disponibilidad por WhatsApp. Apartas con el 30 % por SPEI o tarjeta y liquidas 48 horas antes.~Toda la CDMX, incluyendo Coyoacán, Benito Juárez, Tlalpan e Iztapalapa. También Ecatepec y Naucalpan. El traslado se calcula según tu colonia.|Allow 3 weeks, or 6 for Saturdays and long weekends. In a hurry? Message us today.~Premium and VIP include tables, chairs and linens. Basic offers these at extra cost.~Yes! Send a photo and we’ll build a palette of up to four colours.~Check availability on WhatsApp. Pay a 30% deposit by SPEI transfer or card and the balance 48 hours before the event.~All of Mexico City including Coyoacán, Benito Juárez, Tlalpan and Iztapalapa, plus Ecatepec and Naucalpan. Travel costs depend on your neighbourhood.|Prévois 3 semaines, ou 6 pour les samedis et les week-ends prolongés. Une urgence ? Écris-nous !~Tables, chaises et nappes sont incluses en Premium et VIP, en supplément avec Essentiel.~Oui ! Envoie une photo pour créer une palette de quatre couleurs maximum.~Vérifie la disponibilité sur WhatsApp. Verse 30 % par virement SPEI ou carte et règle le solde 48 h avant la fête.~Tout Mexico, dont Coyoacán, Benito Juárez, Tlalpan et Iztapalapa, ainsi qu’Ecatepec et Naucalpan. Le déplacement dépend du quartier.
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
pics|Arco de globos~Galletas de bebé~Celebración con amigas~Mesa de invitados|Balloon arch~Baby cookies~Friends celebrating~Party table|Arche de ballons~Biscuits bébé~Fête entre amies~Table de fête
`;
for(const row of copy.trim().split('\n')){
 const [key,...values]=row.split('|');
 Object.keys(dict).forEach((l,i)=>dict[l][key]=values[i].includes('~')?values[i].split('~'):values[i])
}
function pref(k,v){try{if(v)localStorage.setItem(k,v);return localStorage.getItem(k)}catch{return null}}
let lang=pref('hom-lang')||navigator.language.slice(0,2).toLowerCase()
if(!Object.hasOwn(dict,lang))lang='es'
let theme=pref('hom-theme')||'420'
document.documentElement.dataset.theme=theme
document.documentElement.lang=lang
