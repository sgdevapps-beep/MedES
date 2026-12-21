/* MedES · contenido de los órganos en detalle (texto en español; la app lo traduce con IA).
   Parte: [clave, ids de malla, color, nombres es|en|fr|pt, categoría, [fácil, estudiante, avanzado]]
   Paso del recorrido: [título es|en|fr|pt, partes resaltadas (vacío = todas), explosión 0-1, animación, [fácil, técnico]] */
window.MEDES_ORG = {
lungs:{n:`Pulmones|Lungs|Poumons|Pulmões`,anim:'breathe',r:3.3,
parts:[
['traquea',['FMA7394'],'#cfe3ea',`Tráquea|Trachea|Trachée|Traqueia`,'',[
`Es el «tubo» por el que entra el aire desde la garganta hasta el pecho. Está reforzado con anillos para que no se aplaste.`,
`Tubo de unos 10-12 cm desde C6 hasta la carina (≈T4-T5), con 16-20 anillos cartilaginosos en «C» abiertos por detrás (músculo traqueal). Epitelio cilíndrico pseudoestratificado ciliado con células caliciformes: aclaramiento mucociliar.`,
`En la carina se bifurca en los bronquios principales; el derecho es más corto, ancho y vertical, por eso los cuerpos extraños aspirados y la intubación selectiva van con más frecuencia a la derecha. La estenosis traqueal tras intubación prolongada es una complicación clásica.`]],
['bronquios',['FMA7409'],'#e8d6b0',`Bronquios|Bronchi|Bronches|Brônquios`,'',[
`Son las ramas en que se divide la tráquea, como las de un árbol, para llevar el aire a cada rincón del pulmón.`,
`Bronquios principales → lobares (3 derechos, 2 izquierdos) → segmentarios (unos 10 por pulmón) → bronquiolos → bronquiolos terminales y respiratorios → conductos y sacos alveolares. Unas 23 generaciones de divisiones.`,
`El cartílago desaparece en los bronquiolos, cuya permeabilidad depende de la tracción elástica del parénquima: su pérdida en el enfisema causa el colapso espiratorio y el atrapamiento aéreo. El músculo liso bronquial (receptores β2) es la diana de los broncodilatadores en asma y EPOC.`]],
['lsd',['FMA7333'],'#ef8f9d',`Lóbulo superior derecho|Right upper lobe|Lobe supérieur droit|Lobo superior direito`,'',[
`Es la parte de arriba del pulmón derecho. El pulmón derecho tiene tres «trozos» llamados lóbulos.`,
`Separado del lóbulo medio por la cisura horizontal y del inferior por la oblicua. Segmentos apical, posterior y anterior. Recibe el bronquio lobar superior derecho, el único epiarterial.`,
`Los segmentos apical y posterior de los lóbulos superiores son la localización típica de la tuberculosis de reactivación (mayor presión de O2). El tumor de Pancoast del vértice puede invadir el plexo braquial y la cadena simpática (síndrome de Horner).`]],
['lmd',['FMA7383'],'#f4aab5',`Lóbulo medio|Middle lobe|Lobe moyen|Lobo médio`,'',[
`Es el lóbulo del medio, que solo tiene el pulmón derecho.`,
`Limitado por las cisuras horizontal y oblicua; segmentos lateral y medial. En la radiografía, si se llena de líquido o se colapsa, borra el borde derecho del corazón (signo de la silueta).`,
`El síndrome del lóbulo medio (atelectasia o neumonía recurrente) se ve favorecido por su bronquio largo y estrecho rodeado de ganglios. Es el equivalente funcional de la língula izquierda.`]],
['lid',['FMA7337'],'#e07885',`Lóbulo inferior derecho|Right lower lobe|Lobe inférieur droit|Lobo inferior direito`,'',[
`Es la parte de abajo del pulmón derecho, la más grande, apoyada sobre el diafragma.`,
`Separado por la cisura oblicua; segmentos superior (de Fowler) y basales medial, anterior, lateral y posterior. En bipedestación recibe más ventilación y, sobre todo, más perfusión por la gravedad.`,
`El segmento superior y los basales posteriores son los más afectados en la neumonía aspirativa en decúbito; en bipedestación, los basales. Las bronquiectasias y la fibrosis pulmonar idiopática (patrón NIU) predominan en las bases.`]],
['lsi',['FMA7370'],'#f09aa6',`Lóbulo superior izquierdo|Left upper lobe|Lobe supérieur gauche|Lobo superior esquerdo`,'',[
`Es la parte de arriba del pulmón izquierdo. El izquierdo solo tiene dos lóbulos porque deja hueco al corazón.`,
`Incluye la língula (segmentos lingulares superior e inferior), homóloga del lóbulo medio. En su borde anterior está la escotadura cardíaca.`,
`Su afectación borra el borde izquierdo del corazón en la radiografía. Las bullas apicales subpleurales explican el neumotórax espontáneo primario en varones jóvenes, altos y fumadores.`]],
['lii',['FMA7371'],'#d86f7d',`Lóbulo inferior izquierdo|Left lower lobe|Lobe inférieur gauche|Lobo inferior esquerdo`,'',[
`Es la parte de abajo del pulmón izquierdo.`,
`Separado por la cisura oblicua; segmentos superior y basales (anteromedial, lateral y posterior). Por debajo se relaciona, a través del diafragma, con el bazo y el estómago.`,
`Una neumonía de este lóbulo puede quedar oculta tras la silueta cardíaca en la radiografía posteroanterior: hay que revisar la proyección lateral. El secuestro pulmonar intralobar es más frecuente en el segmento basal posterior izquierdo.`]],
['artpulm',['FMA66326'],'#3f6fd8',`Arterias pulmonares|Pulmonary arteries|Artères pulmonaires|Artérias pulmonares`,'',[
`Llevan al pulmón la sangre «gastada», con poco oxígeno, que viene del corazón. Por eso se dibujan en azul aunque sean arterias.`,
`El tronco pulmonar sale del ventrículo derecho y se divide en arterias pulmonares derecha e izquierda, que acompañan a los bronquios hasta los capilares alveolares. Es un circuito de baja presión (media ≈15 mmHg).`,
`Hipertensión pulmonar: presión arterial pulmonar media >20 mmHg en el cateterismo derecho (definición actual). La tromboembolia pulmonar obstruye estas ramas; la vasoconstricción pulmonar hipóxica desvía la sangre de las zonas mal ventiladas.`]],
['venpulm',['FMA66643'],'#d8394b',`Venas pulmonares|Pulmonary veins|Veines pulmonaires|Veias pulmonares`,'',[
`Devuelven al corazón la sangre ya cargada de oxígeno. Por eso son rojas aunque sean venas.`,
`Habitualmente cuatro venas pulmonares (dos por pulmón) desembocan en la aurícula izquierda. Dentro del pulmón discurren por los tabiques entre segmentos, no junto a los bronquios.`,
`La musculatura que rodea sus desembocaduras en la aurícula izquierda es el origen habitual de la fibrilación auricular; su aislamiento eléctrico (ablación) es la base del tratamiento intervencionista. El drenaje venoso pulmonar anómalo es una cardiopatía congénita con cortocircuito izquierda-derecha.`]]],
tour:[
[`Dos pulmones distintos|Two different lungs|Deux poumons différents|Dois pulmões diferentes`,[],0,'',[
`Tienes dos pulmones. El derecho es un poco más grande y tiene 3 lóbulos; el izquierdo tiene 2 y una muesca donde se apoya el corazón. Toca cualquier parte para saber más.`,
`Pulmón derecho: 3 lóbulos (superior, medio e inferior) separados por las cisuras oblicua y horizontal; izquierdo: 2 lóbulos y língula, con escotadura cardíaca. Cada lóbulo se divide en segmentos broncopulmonares, unidades quirúrgicas con su propio bronquio y arteria.`]],
[`El camino del aire|The airway|Le trajet de l’air|O caminho do ar`,['traquea','bronquios'],.55,'',[
`El aire entra por la tráquea y se reparte por los bronquios, que se dividen una y otra vez en tubos cada vez más finos, como las ramas de un árbol.`,
`Zona de conducción (generaciones 0-16, de la tráquea a los bronquiolos terminales; espacio muerto anatómico ≈150 ml) y zona respiratoria (generaciones 17-23: bronquiolos respiratorios, conductos y sacos alveolares), donde ocurre el intercambio.`]],
[`Cómo respiras|How you breathe|Comment tu respires|Como você respira`,['lsd','lmd','lid','lsi','lii'],0,'breathe',[
`Los pulmones no tienen músculos propios. Cuando el diafragma baja y las costillas suben, el pecho se agranda, los pulmones se estiran y entra aire. Al relajarse, el aire sale solo.`,
`Inspiración activa: el diafragma (nervio frénico, C3-C5) y los intercostales externos hacen más negativa la presión intrapleural (≈ −5 a −8 cmH2O) y el aire entra por gradiente. La espiración en reposo es pasiva, por la retracción elástica del pulmón. Volumen corriente ≈500 ml.`]],
[`La sangre que llega|Blood coming in|Le sang qui arrive|O sangue que chega`,['artpulm'],.75,'',[
`El corazón envía a los pulmones sangre con poco oxígeno por las arterias pulmonares (en azul), que se ramifican junto a los bronquios.`,
`El ventrículo derecho impulsa todo el gasto cardíaco por un circuito de baja resistencia. Las arterias siguen al árbol bronquial hasta una red capilar que envuelve unos 300-500 millones de alvéolos. La vasoconstricción hipóxica ajusta la perfusión a la ventilación (V/Q).`]],
[`Donde se cambia el oxígeno|Where oxygen is exchanged|Là où l’oxygène s’échange|Onde o oxigênio é trocado`,['lsd','lmd','lid','lsi','lii'],0,'breathe',[
`Al final de cada ramita hay racimos de bolsitas diminutas, los alvéolos. Su pared es tan fina que el oxígeno pasa a la sangre y el dióxido de carbono sale hacia el aire que expulsas.`,
`La membrana alveolocapilar (~0,5 µm de grosor y ~70 m² de superficie) permite la difusión según la ley de Fick. Neumocitos tipo I (intercambio) y tipo II (surfactante y regeneración). El CO2 difunde unas 20 veces mejor que el O2, por eso la hipoxemia aparece antes que la hipercapnia en los trastornos de difusión.`]],
[`La sangre que vuelve|Blood going back|Le sang qui repart|O sangue que volta`,['venpulm'],.75,'',[
`La sangre, ya cargada de oxígeno, vuelve al corazón por las venas pulmonares (en rojo) y desde allí se reparte por todo el cuerpo.`,
`Las venas pulmonares drenan en la aurícula izquierda y de ahí la sangre pasa al ventrículo izquierdo y a la aorta. La PaO2 normal respirando aire ambiente es ≈80-100 mmHg; el gradiente alveoloarterial ayuda a distinguir hipoventilación de alteraciones V/Q, cortocircuito o difusión.`]]]},

heart:{n:`Corazón|Heart|Cœur|Coração`,anim:'beat',r:3.2,
parts:[
['pared',['FMA7274'],'#b8323d',`Pared del corazón (miocardio)|Heart wall (myocardium)|Paroi du cœur (myocarde)|Parede do coração (miocárdio)`,'',[
`Es el músculo del corazón, el que se contrae para bombear la sangre. Forma las paredes de las cuatro cavidades.`,
`Tres capas: endocardio, miocardio y epicardio (con el pericardio por fuera). El ventrículo izquierdo tiene la pared más gruesa (~10 mm) porque bombea a la circulación sistémica; el derecho, unos 3-5 mm.`,
`Hipertrofia concéntrica (sobrecarga de presión: HTA, estenosis aórtica) frente a excéntrica (sobrecarga de volumen: insuficiencias valvulares). Miocardiopatía hipertrófica: grosor ≥15 mm no explicado por las condiciones de carga, con posible obstrucción del tracto de salida; los inhibidores de la miosina cardíaca son una opción reciente.`]],
['tricuspide',['FMA7234'],'#f0d58a',`Válvula tricúspide|Tricuspid valve|Valve tricuspide|Valva tricúspide`,'',[
`Es la «puerta» entre la aurícula y el ventrículo derechos. Se abre para dejar pasar la sangre y se cierra para que no vuelva atrás.`,
`Tres velos (anterior, posterior y septal) unidos por cuerdas tendinosas a los músculos papilares. Se cierra al inicio de la sístole (forma parte del primer ruido). Foco auscultatorio en el borde esternal izquierdo bajo.`,
`La insuficiencia tricuspídea suele ser funcional (dilatación del anillo por hipertensión pulmonar o fallo derecho); su soplo aumenta con la inspiración (signo de Rivero-Carvallo). La endocarditis tricuspídea es típica en usuarios de drogas por vía parenteral (S. aureus).`]],
['mitral',['FMA7235'],'#f5c26b',`Válvula mitral|Mitral valve|Valve mitrale|Valva mitral`,'',[
`Es la «puerta» entre la aurícula y el ventrículo izquierdos. Tiene dos hojas, como la mitra de un obispo, de ahí su nombre.`,
`Dos velos (anterior y posterior), cuerdas tendinosas y dos músculos papilares (anterolateral y posteromedial). Foco auscultatorio en el ápex.`,
`La estenosis mitral es casi siempre reumática (soplo diastólico con chasquido de apertura, riesgo de fibrilación auricular y embolia). La insuficiencia mitral primaria grave (prolapso) se repara quirúrgicamente; la funcional puede tratarse con reparación percutánea borde a borde en pacientes seleccionados.`]],
['pulmonar',['FMA7246'],'#e9e08a',`Válvula pulmonar|Pulmonary valve|Valve pulmonaire|Valva pulmonar`,'',[
`Es la válvula de salida del ventrículo derecho hacia los pulmones. Impide que la sangre vuelva al corazón.`,
`Válvula semilunar con tres valvas; se cierra al final de la sístole (componente pulmonar del segundo ruido, P2). Foco auscultatorio en el segundo espacio intercostal izquierdo.`,
`La estenosis pulmonar es una cardiopatía congénita frecuente, tratada con valvuloplastia con balón. Un P2 reforzado sugiere hipertensión pulmonar. El implante percutáneo de válvula pulmonar se usa tras la reparación de la tetralogía de Fallot.`]],
['papilares',['FMA7260','FMA7261','FMA7262','FMA7266','FMA9352nsn'],'#8f2632',`Músculos papilares|Papillary muscles|Muscles papillaires|Músculos papilares`,'',[
`Son pequeños músculos dentro de los ventrículos que tiran de unos «hilos» para que las válvulas no se den la vuelta al cerrarse.`,
`Se contraen en sístole y tensan las cuerdas tendinosas, evitando que los velos mitral y tricuspídeo prolapsen hacia las aurículas.`,
`El papilar posteromedial (irrigación única, habitualmente por la descendente posterior) es el más vulnerable: su rotura tras un infarto inferior causa insuficiencia mitral aguda con edema pulmonar, una urgencia quirúrgica.`]],
['aorta',['FMA3736','FMA3768'],'#e0453f',`Aorta ascendente y cayado|Ascending aorta and arch|Aorte ascendante et crosse|Aorta ascendente e arco`,'',[
`Es la gran arteria que sale del corazón con la sangre rica en oxígeno. Hace una curva, el cayado, y de ella salen ramas hacia la cabeza y los brazos.`,
`Aorta ascendente (con los senos de Valsalva, origen de las coronarias) y cayado. Sale del ventrículo izquierdo a través de la válvula aórtica, que no aparece en este modelo.`,
`La dilatación de la raíz aórtica se asocia a válvula bicúspide y síndrome de Marfan; la disección tipo A afecta a la aorta ascendente y es una urgencia quirúrgica. La estenosis aórtica grave sintomática se trata con sustitución quirúrgica o TAVI según edad, riesgo y anatomía.`]],
['supra',['FMA3932nsn','FMA4058','FMA4694'],'#ef7a6a',`Troncos supraaórticos|Supra-aortic trunks|Troncs supra-aortiques|Troncos supra-aórticos`,'',[
`Son las arterias que salen del cayado de la aorta para llevar sangre a la cabeza, el cerebro y los brazos.`,
`Tronco braquiocefálico (que se divide en subclavia y carótida común derechas), carótida común izquierda y subclavia izquierda.`,
`Variante frecuente: origen común del tronco braquiocefálico y la carótida izquierda («arco bovino»). El síndrome de robo de la subclavia aparece con una estenosis proximal de la subclavia: el flujo de la vertebral se invierte y da síntomas al usar el brazo.`]],
['cd',['FMA3802','FMA3818','FMA76994','FMA3840nsn','FMA71669'],'#ff5148',`Arteria coronaria derecha|Right coronary artery|Artère coronaire droite|Artéria coronária direita`,'',[
`Es una de las dos arterias que alimentan al propio corazón. Esta rodea su lado derecho.`,
`Nace del seno aórtico derecho y recorre el surco auriculoventricular derecho. Ramas: marginal aguda, descendente posterior (en el ~70-80 % de las personas, dominancia derecha) y septales posteriores. Suele irrigar los nodos sinusal y AV.`,
`Su oclusión produce un infarto inferior (elevación del ST en II, III y aVF), a menudo con afectación del ventrículo derecho (V4R) y bradicardia o bloqueo AV por isquemia nodal. En el infarto de VD se evitan nitratos y diuréticos y se cuida la precarga.`]],
['ci',['FMA4685','FMA3862nsn','FMA3895','FMA71670'],'#ff9147',`Arteria coronaria izquierda|Left coronary artery|Artère coronaire gauche|Artéria coronária esquerda`,'',[
`Es la otra arteria que alimenta al corazón. Se divide pronto en dos ramas que recorren la parte delantera y el lado izquierdo.`,
`Tronco común → descendente anterior (surco interventricular anterior; ramas diagonales y septales) y circunfleja (surco AV izquierdo; ramas marginales obtusas). Irriga la mayor parte del ventrículo izquierdo.`,
`La oclusión proximal de la descendente anterior causa un infarto anterior extenso (ST en V1-V4) y es la de peor pronóstico; la enfermedad del tronco común es indicación clásica de revascularización (quirúrgica o percutánea según complejidad). La circunfleja puede dar infartos con ECG poco expresivo.`]],
['venas',['FMA4706','FMA4707','FMA4713','FMA71567','FMA76751'],'#4f7fe0',`Seno coronario y venas cardíacas|Coronary sinus and cardiac veins|Sinus coronaire et veines cardiaques|Seio coronário e veias cardíacas`,'',[
`Son las venas que recogen la sangre usada por el músculo del corazón y la devuelven a su interior.`,
`Vena cardíaca magna (acompaña a la descendente anterior), media (a la descendente posterior) y menor, que drenan en el seno coronario; este recorre el surco AV posterior y desemboca en la aurícula derecha. Las venas cardíacas anteriores drenan directamente en ella.`,
`El seno coronario se canaliza para colocar el electrodo del ventrículo izquierdo en la terapia de resincronización cardíaca. Un seno coronario dilatado en la ecocardiografía sugiere una vena cava superior izquierda persistente.`]],
['vcs',['FMA4720'],'#3d5fc4',`Vena cava superior|Superior vena cava|Veine cave supérieure|Veia cava superior`,'',[
`Es la gran vena que trae al corazón la sangre usada de la cabeza, el cuello y los brazos. Su compañera, la cava inferior, trae la de la mitad de abajo del cuerpo.`,
`Se forma por la unión de los dos troncos venosos braquiocefálicos, recibe la vena ácigos y desemboca en la aurícula derecha, junto al nodo sinusal.`,
`El síndrome de vena cava superior (edema facial, circulación colateral) suele ser tumoral (cáncer de pulmón, linfoma). Es la vía habitual de los catéteres venosos centrales y los electrodos de marcapasos.`]]],
tour:[
[`Una bomba doble|A double pump|Une double pompe|Uma bomba dupla`,[],0,'beat',[
`El corazón son en realidad dos bombas pegadas. La derecha manda la sangre a los pulmones para cargarla de oxígeno; la izquierda la reparte por todo el cuerpo.`,
`Circulación pulmonar (corazón derecho, baja presión) y sistémica (corazón izquierdo, alta presión), conectadas en serie. Cuatro cavidades: aurículas (recepción) y ventrículos (eyección), separadas por los tabiques interauricular e interventricular.`]],
[`El latido|The heartbeat|Le battement|O batimento`,['pared'],0,'beat',[
`El músculo del corazón se contrae y se relaja unas 60-100 veces por minuto sin que tengas que pensarlo, porque tiene su propio «marcapasos».`,
`El nodo sinusal (aurícula derecha) genera el impulso, que pasa por el nodo AV (retraso fisiológico), el haz de His, sus ramas y las fibras de Purkinje. Sístole: contracción ventricular y eyección; diástole: relajación y llenado.`]],
[`Las válvulas|The valves|Les valves|As valvas`,['tricuspide','mitral','pulmonar','papilares'],.7,'',[
`Dentro hay válvulas que funcionan como puertas de un solo sentido. El «pum-pum» del latido es el ruido de esas puertas al cerrarse.`,
`Auriculoventriculares (tricúspide y mitral, con cuerdas tendinosas y músculos papilares) y semilunares (pulmonar y aórtica). R1 = cierre de las auriculoventriculares; R2 = cierre de las semilunares. La válvula aórtica no aparece en este modelo.`]],
[`La sangre que vuelve|Blood coming back|Le sang qui revient|O sangue que volta`,['vcs','venas'],.5,'',[
`La sangre usada del cuerpo llega a la aurícula derecha por las venas cavas. El propio corazón devuelve la suya por el seno coronario.`,
`Las venas cavas superior e inferior drenan en la aurícula derecha; el seno coronario recoge el retorno venoso del miocardio. Después: tricúspide → ventrículo derecho → válvula pulmonar → tronco pulmonar → pulmones.`]],
[`La salida hacia el cuerpo|Out to the body|La sortie vers le corps|A saída para o corpo`,['aorta','supra'],.4,'',[
`La sangre con oxígeno vuelve de los pulmones a la parte izquierda del corazón, y el ventrículo izquierdo la lanza con fuerza por la aorta hacia todo el cuerpo.`,
`Venas pulmonares → aurícula izquierda → mitral → ventrículo izquierdo → válvula aórtica → aorta. La presión sistólica del ventrículo izquierdo (~120 mmHg) es unas cinco veces la del derecho. Del cayado salen los troncos supraaórticos.`]],
[`El corazón también se alimenta|The heart feeds itself too|Le cœur se nourrit aussi|O coração também se alimenta`,['cd','ci'],.15,'',[
`Aunque está lleno de sangre, el corazón se alimenta por fuera, con sus propias arterias: las coronarias. Si una se tapa, esa zona del músculo se queda sin oxígeno: es un infarto.`,
`La perfusión coronaria del ventrículo izquierdo ocurre sobre todo en diástole (la taquicardia la reduce). Territorios: descendente anterior (cara anterior y septo anterior), circunfleja (cara lateral) y coronaria derecha (cara inferior y ventrículo derecho). La oclusión aterotrombótica aguda causa el síndrome coronario agudo.`]]]},

brain:{n:`Encéfalo|Brain|Encéphale|Encéfalo`,anim:'',r:3.1,
parts:[
['frontal',['FMA72653','FMA72654','FMA72655','FMA72656','BP51'],'#f2a65a',`Lóbulo frontal|Frontal lobe|Lobe frontal|Lobo frontal`,'corteza',[
`Es la parte delantera del cerebro. Planifica, toma decisiones, controla los impulsos y participa en el lenguaje: es como el «director» de la orquesta.`,
`Incluye la corteza prefrontal (funciones ejecutivas, personalidad), el área premotora y, en el hemisferio dominante, el área de Broca (giro frontal inferior, producción del lenguaje). Irrigado por las arterias cerebrales anterior y media.`,
`Las lesiones prefrontales producen síndrome disejecutivo, desinhibición o apatía; la demencia frontotemporal (variante conductual) debuta con cambios de personalidad. Lesión de Broca: afasia no fluente con comprensión relativamente preservada.`]],
['precentral',['FMA72661','FMA72662'],'#e8645a',`Giro precentral (corteza motora)|Precentral gyrus (motor cortex)|Gyrus précentral (cortex moteur)|Giro pré-central (córtex motor)`,'corteza',[
`Es la franja del cerebro que da las órdenes de movimiento a los músculos. Cada zona controla una parte del cuerpo del lado contrario.`,
`Corteza motora primaria (área 4 de Brodmann) con organización somatotópica (homúnculo motor): la cara abajo y lateral, la pierna en la cara medial. Origen principal de la vía corticoespinal.`,
`Un ictus de la arteria cerebral media afecta sobre todo a la cara y el brazo contralaterales; uno de la cerebral anterior, a la pierna. La estimulación cortical intraoperatoria permite mapear esta área en la cirugía de tumores o de epilepsia.`]],
['postcentral',['FMA72665','FMA72666'],'#5ab0e8',`Giro postcentral (corteza sensitiva)|Postcentral gyrus (sensory cortex)|Gyrus postcentral (cortex sensitif)|Giro pós-central (córtex sensitivo)`,'corteza',[
`Es la franja que recibe las sensaciones del cuerpo: el tacto, el dolor, el calor o la posición de tus brazos.`,
`Corteza somatosensorial primaria (áreas 3, 1 y 2), también somatotópica (homúnculo sensitivo). Recibe las proyecciones del tálamo (núcleo ventral posterior).`,
`Su lesión produce un déficit sensitivo cortical contralateral: alteración de la discriminación de dos puntos, la estereognosia y la grafestesia, con la sensibilidad primaria relativamente conservada.`]],
['parietal',['BP49','BP50','FMA72667','FMA72668','FMA72669','FMA72670'],'#79c98a',`Lóbulo parietal|Parietal lobe|Lobe pariétal|Lobo parietal`,'corteza',[
`Une la información de los sentidos para que sepas dónde están las cosas y dónde está tu propio cuerpo en el espacio.`,
`Lobulillos parietales superior e inferior (giros supramarginal y angular) y precúneo en la cara medial. Integración visuoespacial y sensitiva; en el hemisferio dominante, lectura, escritura y cálculo (giro angular).`,
`Lesión parietal no dominante: heminegligencia y anosognosia. Lesión del giro angular dominante: síndrome de Gerstmann (agrafia, acalculia, agnosia digital y desorientación derecha-izquierda).`]],
['temporal',['FMA72685','FMA72686','FMA72687','FMA72688','FMA72689','FMA72690','FMA72705','FMA72706'],'#a98cf5',`Lóbulo temporal|Temporal lobe|Lobe temporal|Lobo temporal`,'corteza',[
`Está a los lados, a la altura de las orejas. Sirve para oír, entender el lenguaje, reconocer caras y guardar recuerdos.`,
`Corteza auditiva primaria (giros de Heschl), área de Wernicke (comprensión del lenguaje, en el hemisferio dominante), giro fusiforme (reconocimiento de caras) y, en la cara medial, el giro parahipocampal y el hipocampo (memoria).`,
`La epilepsia del lóbulo temporal mesial (esclerosis hipocampal) es la epilepsia focal farmacorresistente más frecuente y responde bien a la cirugía. La lesión de Wernicke causa afasia fluente con comprensión alterada. El Alzheimer empieza típicamente en la corteza entorrinal y el hipocampo.`]],
['occipital',['FMA72975','FMA72976'],'#f2d16b',`Lóbulo occipital|Occipital lobe|Lobe occipital|Lobo occipital`,'corteza',[
`Está en la parte de atrás de la cabeza y es el centro de la vista: convierte lo que captan los ojos en imágenes.`,
`Corteza visual primaria (área 17) a ambos lados de la cisura calcarina, rodeada de áreas de asociación visual. Irrigado por la arteria cerebral posterior.`,
`Un ictus de la cerebral posterior produce hemianopsia homónima contralateral, a menudo con respeto macular. La lesión bilateral causa ceguera cortical, a veces con anosognosia (síndrome de Anton).`]],
['insula',['FMA72977','FMA72978'],'#f29bc1',`Ínsula|Insula|Insula|Ínsula`,'corteza',[
`Está escondida dentro del cerebro, bajo los lóbulos. Te ayuda a notar cómo está tu cuerpo por dentro: el hambre, el latido, el asco o el dolor.`,
`Corteza oculta en el fondo del surco lateral (cisura de Silvio). Interocepción, gusto, procesamiento emocional y del dolor, y control autonómico.`,
`En la TC precoz del ictus de la cerebral media, la pérdida de la diferenciación entre sustancia gris y blanca en la ínsula («signo de la cinta insular») es un signo temprano de isquemia.`]],
['cingulado',['FMA72717','FMA72718'],'#ff8fa3',`Giro cingulado|Cingulate gyrus|Gyrus cingulaire|Giro do cíngulo`,'profundo',[
`Es una curva en la cara interna del cerebro que participa en las emociones, la motivación y la atención.`,
`Forma parte del sistema límbico y rodea el cuerpo calloso. El cingulado anterior procesa el componente emocional del dolor y el control de conflictos; el posterior participa en la memoria y en la red neuronal por defecto.`,
`Las lesiones bilaterales del cingulado anterior pueden producir mutismo acinético. El hipometabolismo precoz del cingulado posterior en la PET-FDG es característico de la enfermedad de Alzheimer.`]],
['calloso',['FMA86464'],'#f5f0e1',`Cuerpo calloso|Corpus callosum|Corps calleux|Corpo caloso`,'profundo',[
`Es un gran «puente» de cables que une el hemisferio derecho con el izquierdo para que trabajen juntos.`,
`Principal comisura entre hemisferios, con unos 200 millones de axones. Partes: rodilla, cuerpo y esplenio.`,
`Su sección (callosotomía) se usa en epilepsias con caídas graves y produce un síndrome de desconexión. Lesiones típicas: esclerosis múltiple (dedos de Dawson) y tumores que lo cruzan «en alas de mariposa» (glioblastoma, linfoma).`]],
['talamo',['FMA258714','FMA258716'],'#6fc3b2',`Tálamo|Thalamus|Thalamus|Tálamo`,'profundo',[
`Es la «centralita» del cerebro: casi toda la información de los sentidos pasa por aquí antes de llegar a la corteza.`,
`Masa de sustancia gris a cada lado del tercer ventrículo, con núcleos de relevo sensitivo (ventral posterior), visual (geniculado lateral), auditivo (geniculado medial) y motor (ventral lateral y anterior).`,
`Un infarto talámico puede causar el síndrome de Déjerine-Roussy (hipoestesia contralateral seguida de dolor central). La oclusión de la arteria de Percheron produce un infarto talámico bilateral con alteración de la consciencia.`]],
['hipotalamo',['FMA62008nsn'],'#3fa38f',`Hipotálamo|Hypothalamus|Hypothalamus|Hipotálamo`,'profundo',[
`Es pequeño pero muy importante: controla la temperatura, el hambre, la sed, el sueño y las hormonas.`,
`Situado bajo el tálamo y unido a la hipófisis por el tallo. Produce ADH y oxitocina (que se liberan en la neurohipófisis) y hormonas liberadoras que regulan la adenohipófisis. El núcleo supraquiasmático marca el ritmo circadiano.`,
`Las lesiones hipotalámicas pueden causar diabetes insípida central, hiperfagia con obesidad y alteraciones de la temperatura. El craneofaringioma es un tumor típico de esta región en niños.`]],
['ventriculos',['FMA78449','FMA78450','FMA78454','FMA78469'],'#4aa3ff',`Ventrículos cerebrales|Brain ventricles|Ventricules cérébraux|Ventrículos cerebrais`,'profundo',[
`Son cavidades dentro del cerebro llenas de un líquido transparente que lo protege y lo nutre: el líquido cefalorraquídeo.`,
`Dos ventrículos laterales, que comunican por los agujeros de Monro con el tercero; este se une al cuarto por el acueducto de Silvio. Los plexos coroideos producen unos 500 ml de LCR al día.`,
`Hidrocefalia obstructiva (p. ej., estenosis del acueducto) frente a comunicante (fallo de la reabsorción, p. ej., tras una hemorragia subaracnoidea). La hidrocefalia normotensiva cursa con trastorno de la marcha, incontinencia urinaria y deterioro cognitivo.`]],
['cerebelo',['FMA67944'],'#b98ae8',`Cerebelo|Cerebellum|Cervelet|Cerebelo`,'',[
`Está debajo y detrás del cerebro. Coordina los movimientos y el equilibrio para que no te tambalees.`,
`Dos hemisferios y el vermis. Recibe información de la médula, el tronco y la corteza, y corrige el movimiento mientras se hace. Sus lesiones dan síntomas en el mismo lado del cuerpo.`,
`Síndrome cerebeloso: ataxia, dismetría, disdiadococinesia, temblor intencional, nistagmo y disartria. Vermis: ataxia de tronco y de la marcha (p. ej., degeneración alcohólica); hemisferios: ataxia de las extremidades del mismo lado.`]],
['tronco',['FMA61993nsn','FMA67943','FMA62004'],'#8f9bb3',`Tronco del encéfalo|Brainstem|Tronc cérébral|Tronco encefálico`,'',[
`Une el cerebro con la médula espinal y controla funciones automáticas vitales, como respirar o el latido del corazón.`,
`Mesencéfalo, protuberancia y bulbo raquídeo. Contiene los núcleos de los pares craneales III a XII, los centros respiratorios y cardiovasculares y la formación reticular (consciencia).`,
`Los síndromes alternos (par craneal afectado en un lado y déficit motor o sensitivo en el contrario) localizan la lesión: Weber (mesencéfalo), Millard-Gubler (protuberancia) y Wallenberg (bulbo lateral, por la arteria cerebelosa posteroinferior o la vertebral).`]]],
tour:[
[`El órgano que lo controla todo|The control centre|Le centre de commande|O centro de comando`,[],0,'',[
`El encéfalo tiene tres grandes partes: el cerebro (arriba, con dos mitades), el cerebelo (detrás y abajo) y el tronco, que lo une con la médula espinal.`,
`Telencéfalo (hemisferios), diencéfalo (tálamo e hipotálamo), tronco del encéfalo y cerebelo. La corteza se pliega en giros y surcos para aumentar su superficie. Este modelo muestra los giros principales, no todos.`]],
[`Los lóbulos|The lobes|Les lobes|Os lobos`,['frontal','precentral','postcentral','parietal','temporal','occipital'],.35,'',[
`Cada zona de la superficie tiene su trabajo: delante se planifica, en la franja motora se ordena el movimiento, justo detrás se sienten las cosas, a los lados se oye y se recuerda, y al fondo se ve.`,
`El surco central (de Rolando) separa frontal y parietal; la cisura lateral (de Silvio) queda por encima del temporal; el surco parietooccipital, en la cara medial. El lenguaje se lateraliza a la izquierda en ~95 % de los diestros.`]],
[`Mover y sentir|Moving and feeling|Bouger et sentir|Mover e sentir`,['precentral','postcentral'],.2,'',[
`Para mover tu mano derecha, la orden sale de la franja motora del lado izquierdo del cerebro. Lo que tocas llega a la franja que está justo detrás.`,
`Corteza motora primaria (giro precentral) y somatosensorial primaria (giro postcentral), con mapas somatotópicos. La vía corticoespinal cruza en las pirámides del bulbo, por eso el control es contralateral.`]],
[`Por dentro|On the inside|À l’intérieur|Por dentro`,['talamo','hipotalamo','calloso','cingulado','insula'],.6,'',[
`Dentro hay estructuras que reparten la información (tálamo), controlan las hormonas y el cuerpo (hipotálamo) y unen los dos hemisferios (cuerpo calloso).`,
`El tálamo es el relevo de casi todas las vías sensitivas (excepto la olfativa) hacia la corteza. El hipotálamo integra el sistema nervioso autónomo y el endocrino. El sistema límbico (cingulado, hipocampo, amígdala) sostiene la emoción y la memoria.`]],
[`El líquido que lo protege|The fluid that protects it|Le liquide qui le protège|O líquido que o protege`,['ventriculos'],.5,'',[
`El cerebro flota en un líquido que lo amortigua de los golpes. Ese líquido se fabrica dentro, en los ventrículos, y circula a su alrededor.`,
`El LCR se produce en los plexos coroideos y circula de los ventrículos laterales al tercero, al acueducto, al cuarto y al espacio subaracnoideo; se reabsorbe en las granulaciones aracnoideas. Volumen total ~150 ml, renovado 3-4 veces al día.`]],
[`Equilibrio y funciones vitales|Balance and vital functions|Équilibre et fonctions vitales|Equilíbrio e funções vitais`,['cerebelo','tronco'],.4,'',[
`El cerebelo ajusta tus movimientos y tu equilibrio. El tronco mantiene la respiración y el latido funcionando incluso mientras duermes.`,
`El cerebelo compara la orden motora con la información sensitiva y corrige los errores. El bulbo contiene los centros respiratorio y vasomotor; su compresión por herniación amigdalar es potencialmente mortal.`]]]},

kidney:{n:`Riñón y vía urinaria|Kidney & urinary tract|Rein et voies urinaires|Rim e vias urinárias`,anim:'',r:3.2,
parts:[
['rinones',['FMA7204','FMA7205'],'#9c3b35',`Riñones|Kidneys|Reins|Rins`,'',[
`Son dos filtros con forma de judía. Limpian la sangre y fabrican la orina con lo que sobra.`,
`Retroperitoneales (T12-L3; el derecho algo más bajo por el hígado). Corteza (glomérulos), médula (pirámides con asas de Henle y colectores), cálices y pelvis renal. Alrededor de un millón de nefronas por riñón.`,
`Reciben el 20-25 % del gasto cardíaco. El filtrado glomerular se estima con creatinina y cistatina C (CKD-EPI); junto con la albuminuria estadifica la enfermedad renal crónica (KDIGO). Los iSGLT2 enlentecen su progresión.`]],
['artren',['FMA14752','FMA14753'],'#e0453f',`Arterias renales|Renal arteries|Artères rénales|Artérias renais`,'',[
`Llevan la sangre desde la aorta hasta los riñones para que la filtren.`,
`Nacen de la aorta abdominal a la altura de L1-L2; la derecha pasa por detrás de la vena cava inferior. Se dividen en ramas segmentarias terminales, sin anastomosis entre ellas.`,
`La estenosis de la arteria renal es aterosclerótica en ancianos o por displasia fibromuscular en mujeres jóvenes; causa HTA renovascular y puede empeorar con IECA o ARA-II si es bilateral. Las arterias polares accesorias son frecuentes.`]],
['venren',['FMA14335','FMA14336'],'#3d5fc4',`Venas renales|Renal veins|Veines rénales|Veias renais`,'',[
`Devuelven la sangre ya filtrada desde los riñones a la gran vena del abdomen.`,
`Drenan en la vena cava inferior. La izquierda es más larga, pasa entre la aorta y la arteria mesentérica superior y recibe las venas gonadal y suprarrenal izquierdas.`,
`El síndrome del cascanueces (compresión de la vena renal izquierda entre la aorta y la mesentérica superior) puede dar hematuria y varicocele izquierdo. Un varicocele izquierdo de aparición brusca en un adulto obliga a descartar un tumor renal.`]],
['ureteres',['FMA15571','FMA15572'],'#e8c46a',`Uréteres|Ureters|Uretères|Ureteres`,'',[
`Son dos tubos finos que llevan la orina desde los riñones hasta la vejiga.`,
`Miden 25-30 cm y la orina avanza por peristaltismo. Tienen tres estrecheces fisiológicas: la unión pieloureteral, el cruce con los vasos ilíacos y la unión ureterovesical.`,
`En esas estrecheces se impactan los cálculos (cólico renal), sobre todo en la unión ureterovesical. Una obstrucción con fiebre exige derivar la orina con urgencia (nefrostomía o catéter doble J).`]],
['suprarrenales',['FMA15629','FMA15630'],'#e0a64a',`Glándulas suprarrenales|Adrenal glands|Glandes surrénales|Glândulas suprarrenais`,'',[
`Son dos pequeñas glándulas encima de los riñones que fabrican hormonas como la adrenalina y el cortisol.`,
`Corteza (zona glomerular: aldosterona; fascicular: cortisol; reticular: andrógenos) y médula (catecolaminas). La derecha es triangular y la izquierda semilunar.`,
`Hiperaldosteronismo primario (HTA con o sin hipopotasemia; cribado con el cociente aldosterona/renina), síndrome de Cushing, feocromocitoma e insuficiencia suprarrenal. El incidentaloma suprarrenal es un hallazgo frecuente en la TC.`]],
['vejiga',['FMA15900'],'#e2b25b',`Vejiga urinaria|Urinary bladder|Vessie|Bexiga urinária`,'',[
`Es una bolsa elástica que guarda la orina hasta que vas al baño. Cuando se llena, avisa al cerebro.`,
`Músculo detrusor (contracción por vía parasimpática S2-S4), esfínter interno liso y externo estriado y voluntario (nervio pudendo). Capacidad funcional del adulto ≈400-500 ml.`,
`Tipos de incontinencia: de esfuerzo, de urgencia (hiperactividad del detrusor), por rebosamiento y funcional. El sondaje vesical prolongado es la primera causa de infección urinaria asociada a cuidados.`]],
['aortaab',['FMA3784'],'#c43a35',`Aorta descendente|Descending aorta|Aorte descendante|Aorta descendente`,'',[
`Es la gran arteria que baja por el pecho y el abdomen repartiendo sangre. De ella salen las arterias de los riñones.`,
`Aorta torácica descendente y abdominal; ramas viscerales: tronco celíaco, mesentérica superior, renales y mesentérica inferior. Se bifurca en las ilíacas comunes a la altura de L4.`,
`El aneurisma de aorta abdominal suele ser infrarrenal; se repara a partir de 5,5 cm en varones (5,0 cm en mujeres), si crece rápido o si da síntomas.`]],
['vci',['FMA10951'],'#3550b0',`Vena cava inferior|Inferior vena cava|Veine cave inférieure|Veia cava inferior`,'',[
`Es la gran vena que devuelve al corazón la sangre de las piernas y el abdomen.`,
`Se forma por la unión de las ilíacas comunes (L5), sube a la derecha de la aorta, recibe las venas renales y hepáticas y desemboca en la aurícula derecha.`,
`Los filtros de vena cava se reservan para la enfermedad tromboembólica aguda con contraindicación absoluta de anticoagular. La ecografía de la cava (diámetro y colapso) orienta sobre la volemia, con limitaciones.`]]],
tour:[
[`El sistema urinario|The urinary system|Le système urinaire|O sistema urinário`,[],0,'',[
`Dos riñones fabrican la orina, dos uréteres la bajan y la vejiga la guarda hasta que orinas.`,
`Tracto urinario superior (riñones y uréteres) e inferior (vejiga y uretra). Los riñones son retroperitoneales y están envueltos por la grasa perirrenal y la fascia de Gerota.`]],
[`La sangre entra para limpiarse|Blood comes in to be cleaned|Le sang entre pour être filtré|O sangue entra para ser filtrado`,['aortaab','artren'],.4,'',[
`Por los riñones pasa muchísima sangre: alrededor de una quinta parte de toda la que bombea el corazón.`,
`Flujo sanguíneo renal ≈1.100-1.200 ml/min. La arteriola aferente llega al glomérulo y la eferente sale de él; el tono de ambas (autorregulación miogénica, retroalimentación tubuloglomerular, angiotensina II sobre la eferente) mantiene el filtrado.`]],
[`El filtro|The filter|Le filtre|O filtro`,['rinones'],0,'',[
`Dentro de cada riñón hay un millón de filtros diminutos, las nefronas. Dejan pasar agua y desechos, recuperan lo útil, y lo que sobra se convierte en orina.`,
`Se filtran unos 180 l al día y se reabsorbe el ~99 %. Túbulo proximal (≈65 % del Na+, glucosa vía SGLT2), asa de Henle (gradiente medular; diana de la furosemida), túbulo distal (tiazidas) y colector (aldosterona y ADH).`]],
[`La salida|The way out|La sortie|A saída`,['ureteres','vejiga'],.3,'',[
`La orina baja por los uréteres gracias a pequeñas contracciones y se acumula en la vejiga. Cuando se llena, el cerebro te avisa.`,
`Peristaltismo ureteral iniciado en marcapasos pielocaliciales; la unión ureterovesical actúa como válvula antirreflujo. La micción es un reflejo coordinado por el centro pontino, con contracción del detrusor y relajación de los esfínteres.`]],
[`Las glándulas de encima|The glands on top|Les glandes du dessus|As glândulas de cima`,['suprarrenales'],.5,'',[
`Encima de cada riñón hay una glándula que fabrica hormonas para el estrés, la sal y el azúcar.`,
`La aldosterona actúa en el colector (reabsorbe Na+ y secreta K+ y H+) dentro del sistema renina-angiotensina-aldosterona; el cortisol sigue un ritmo circadiano regulado por la ACTH; la médula libera adrenalina ante el estrés.`]]]},

digest:{n:`Aparato digestivo|Digestive system|Appareil digestif|Sistema digestivo`,anim:'',r:3.2,
parts:[
['esofago',['FMA7131'],'#d98a8a',`Esófago|Oesophagus|Œsophage|Esôfago`,'',[
`Es el tubo que lleva la comida desde la garganta hasta el estómago empujándola con ondas.`,
`Mide unos 25 cm; tercio superior de músculo estriado e inferior de músculo liso. Esfínteres esofágicos superior e inferior. Estrecheces: cricofaríngea, aórtico-bronquial y diafragmática.`,
`ERGE y esófago de Barrett (metaplasia intestinal con riesgo de adenocarcinoma). Acalasia: el esfínter inferior no se relaja y falta el peristaltismo; se diagnostica con manometría de alta resolución (clasificación de Chicago).`]],
['estomago',['FMA7148'],'#e09a7a',`Estómago|Stomach|Estomac|Estômago`,'',[
`Es una bolsa muscular donde la comida se mezcla con jugos muy ácidos que la deshacen.`,
`Cardias, fundus, cuerpo, antro y píloro. Células parietales (HCl y factor intrínseco), principales (pepsinógeno) y G (gastrina). El píloro regula el vaciamiento.`,
`H. pylori y los AINE son las principales causas de úlcera péptica. En la hemorragia digestiva alta se usan la escala de Glasgow-Blatchford, IBP y endoscopia en las primeras 24 h.`]],
['higado',['FMA7197'],'#8a3324',`Hígado|Liver|Foie|Fígado`,'',[
`Es el órgano interno más grande: limpia la sangre, fabrica proteínas, guarda energía y produce la bilis.`,
`Lóbulos derecho, izquierdo, caudado y cuadrado; 8 segmentos de Couinaud. Doble aporte: vena porta (~75 %) y arteria hepática (~25 %); drena por las venas hepáticas a la cava inferior.`,
`Hipertensión portal (gradiente de presión venosa hepática ≥10 mmHg, clínicamente significativa): varices, ascitis y esplenomegalia. Child-Pugh y MELD estiman el pronóstico y la prioridad para trasplante.`]],
['vesicula',['FMA7202'],'#5fae5a',`Vesícula biliar|Gallbladder|Vésicule biliaire|Vesícula biliar`,'',[
`Es una bolsita bajo el hígado que guarda la bilis y la suelta cuando comes grasas.`,
`Fondo, cuerpo y cuello; el conducto cístico se une al hepático común para formar el colédoco. La colecistocinina (CCK) provoca su contracción.`,
`Colelitiasis (sobre todo de colesterol), colecistitis aguda (signo de Murphy; criterios de Tokio), coledocolitiasis y colangitis (tríada de Charcot). En la colecistectomía laparoscópica se busca la «visión crítica de seguridad» para no lesionar la vía biliar.`]],
['wirsung',['FMA10419'],'#f0c070',`Conducto pancreático (Wirsung)|Pancreatic duct (Wirsung)|Canal pancréatique (Wirsung)|Ducto pancreático (Wirsung)`,'',[
`Es el conducto que recorre el páncreas y lleva sus jugos digestivos hasta el intestino.`,
`El conducto de Wirsung recorre el páncreas y se une al colédoco en la ampolla de Vater, que desemboca en la segunda porción del duodeno (esfínter de Oddi). El páncreas exocrino secreta enzimas y bicarbonato. La glándula no aparece en este modelo, solo su conducto.`,
`Una obstrucción en la ampolla (cálculo, tumor) puede causar pancreatitis aguda o ictericia; la dilatación de colédoco y Wirsung («doble conducto») sugiere un tumor periampular. La CPRE permite extraer cálculos del colédoco.`]],
['bazo',['FMA7196'],'#7a2e4f',`Bazo|Spleen|Rate|Baço`,'',[
`Es un órgano en la parte izquierda del abdomen que filtra la sangre, retira los glóbulos rojos viejos y ayuda a defenderte de infecciones.`,
`Pulpa roja (filtrado y destrucción de hematíes envejecidos) y pulpa blanca (tejido linfoide). Se sitúa en el hipocondrio izquierdo, a la altura de las costillas 9-11.`,
`Tras una esplenectomía hay riesgo de sepsis fulminante por gérmenes encapsulados (neumococo, meningococo, Haemophilus): vacunación y educación. Es la víscera maciza que más se lesiona en el traumatismo abdominal cerrado.`]],
['colon',['FMA14543nsn'],'#d9a07f',`Colon|Colon|Côlon|Cólon`,'',[
`Es la última parte del intestino. Recupera agua y sales y forma las heces.`,
`Ciego, colon ascendente, transverso, descendente y sigma, hasta el recto. Tenias, haustras y apéndices epiploicos. Irrigado por las arterias mesentéricas superior e inferior.`,
`Cribado del cáncer colorrectal con test inmunológico de sangre oculta en heces y colonoscopia si es positivo (en España, de 50 a 69 años). En Occidente la diverticulitis predomina en el sigma.`]]],
tour:[
[`El viaje de la comida|The journey of food|Le voyage des aliments|A viagem da comida`,[],0,'',[
`La comida baja por el esófago al estómago, pasa al intestino, y lo que no se aprovecha sale por el colon. El hígado, la vesícula y el páncreas ayudan con sus jugos.`,
`Tubo digestivo (esófago, estómago, intestino delgado y grueso) y glándulas anejas (hígado, vesícula biliar y páncreas). El intestino delgado no aparece en este modelo.`]],
[`Tragar y triturar|Swallowing and churning|Avaler et broyer|Engolir e triturar`,['esofago','estomago'],.3,'',[
`El esófago empuja la comida con ondas. En el estómago se mezcla con ácido hasta convertirse en una papilla.`,
`Peristaltismo primario y secundario y relajación receptiva del esfínter inferior. Secreción ácida en fases cefálica, gástrica e intestinal; el píloro regula el paso del quimo al duodeno.`]],
[`Los ayudantes químicos|The chemical helpers|Les aides chimiques|Os ajudantes químicos`,['higado','vesicula','wirsung'],.5,'',[
`El hígado fabrica la bilis para digerir las grasas y la vesícula la guarda. El páncreas manda sus enzimas al intestino por su conducto.`,
`Las sales biliares emulsionan las grasas y tienen circulación enterohepática (se reabsorben en el íleon terminal). El páncreas aporta lipasa, amilasa, proteasas (activadas por la enteropeptidasa) y bicarbonato.`]],
[`La fábrica del cuerpo|The body’s factory|L’usine du corps|A fábrica do corpo`,['higado'],0,'',[
`Casi todo lo que absorbes en el intestino pasa primero por el hígado, que lo procesa, guarda energía y elimina tóxicos.`,
`La vena porta lleva al hígado la sangre del tubo digestivo y del bazo (efecto de primer paso). Funciones: síntesis (albúmina, coagulación), metabolismo de glucosa y lípidos, biotransformación de fármacos (CYP450) y conjugación de la bilirrubina.`]],
[`El final del camino y el bazo|The end of the road and the spleen|La fin du parcours et la rate|O fim do caminho e o baço`,['colon','bazo'],.3,'',[
`En el colon se recupera el agua y se forman las heces. El bazo no digiere: está al lado y filtra la sangre.`,
`El colon absorbe agua y electrolitos (~1-1,5 l/día) y alberga la microbiota, que fermenta la fibra a ácidos grasos de cadena corta. El bazo comparte irrigación con el estómago y el páncreas (tronco celíaco).`]]]},

leg:{n:`Pierna: huesos y músculos|Leg: bones and muscles|Jambe : os et muscles|Perna: ossos e músculos`,anim:'',r:3.4,
parts:[
['femur',['FMA24474'],'#ece3cc',`Fémur|Femur|Fémur|Fêmur`,'huesos',[
`Es el hueso del muslo, el más largo y fuerte del cuerpo.`,
`Cabeza (articula con el acetábulo), cuello, trocánteres mayor y menor, diáfisis con la línea áspera (inserciones musculares) y cóndilos, que forman la rodilla con la tibia y la rótula.`,
`Fracturas del cuello femoral: las intracapsulares desplazadas tienen riesgo de necrosis avascular (artroplastia en ancianos); las pertrocantéreas se tratan con osteosíntesis. Operar en menos de 24-48 h reduce la mortalidad.`]],
['tibia',['FMA24477'],'#e6dcc2',`Tibia|Tibia|Tibia|Tíbia`,'huesos',[
`Es el hueso principal de la pierna, la «espinilla». Soporta casi todo el peso.`,
`Meseta tibial (articula con los cóndilos femorales y los meniscos), tuberosidad anterior (tendón rotuliano), diáfisis triangular y maléolo medial.`,
`Las fracturas de meseta (clasificación de Schatzker) se producen sobre todo por mecanismo en valgo; las diafisarias son a menudo abiertas por su cara subcutánea. Riesgo de síndrome compartimental.`]],
['perone',['FMA24480'],'#dcd2b8',`Peroné (fíbula)|Fibula|Fibula (péroné)|Fíbula`,'huesos',[
`Es el hueso fino que acompaña a la tibia por fuera. No carga mucho peso, pero da estabilidad al tobillo.`,
`Cabeza (articula con la tibia), diáfisis y maléolo lateral. En él se insertan los músculos peroneos y el bíceps femoral.`,
`El nervio peroneo común rodea su cuello: su lesión produce pie caído. En las fracturas de tobillo (Weber A, B y C), la altura del trazo del peroné respecto a la sindesmosis orienta el tratamiento.`]],
['rotula',['FMA24486'],'#f2ead6',`Rótula|Patella|Rotule|Patela`,'huesos',[
`Es el hueso redondeado delante de la rodilla. Funciona como una polea que da más fuerza al cuádriceps.`,
`Hueso sesamoideo dentro del tendón del cuádriceps; su cara posterior articula con la tróclea del fémur.`,
`La luxación lateral de rótula es típica en adolescentes (displasia troclear, lesión del ligamento femoropatelar medial). La fractura transversa desplazada con aparato extensor roto se trata con cerclaje.`]],
['recto',['FMA38928'],'#c0393f',`Recto femoral|Rectus femoris|Droit fémoral|Reto femoral`,'musculos',[
`Es la parte central del cuádriceps; estira la rodilla y también ayuda a levantar el muslo.`,
`Nace en la espina ilíaca anteroinferior y cruza cadera y rodilla (biarticular): flexiona la cadera y extiende la rodilla. Nervio femoral.`,
`Es el vientre del cuádriceps que más se lesiona en deportes de chut y sprint, a menudo en la unión miotendinosa proximal.`]],
['vlat',['FMA38930'],'#b33a3a',`Vasto lateral|Vastus lateralis|Vaste latéral|Vasto lateral`,'musculos',[
`Es la parte de fuera del cuádriceps y la más grande.`,
`Va del trocánter mayor y la línea áspera hasta la rótula. Extensor de la rodilla. Nervio femoral.`,
`Es el lugar recomendado para inyecciones intramusculares en lactantes y el más usado para biopsias musculares.`]],
['vmed',['FMA38932'],'#cc4a4a',`Vasto medial|Vastus medialis|Vaste médial|Vasto medial`,'musculos',[
`Es la parte de dentro del cuádriceps, la que hace un bulto con forma de lágrima encima de la rodilla.`,
`Sus fibras distales oblicuas estabilizan la rótula hacia dentro. Extensor de la rodilla. Nervio femoral.`,
`Su debilidad o inhibición tras una cirugía de rodilla se relaciona con mal deslizamiento de la rótula y dolor femoropatelar.`]],
['vint',['FMA38934'],'#a32f33',`Vasto intermedio|Vastus intermedius|Vaste intermédiaire|Vasto intermédio`,'musculos',[
`Está debajo del recto femoral, pegado al hueso.`,
`Nace en la cara anterior del fémur; extensor de la rodilla. Bajo él está el músculo articular de la rodilla, que tensa la cápsula.`,
`Es localización frecuente de miositis osificante tras contusiones intensas del muslo.`]],
['sartorio',['FMA22354'],'#d65a4a',`Sartorio|Sartorius|Sartorius|Sartório`,'musculos',[
`Es el músculo más largo del cuerpo: cruza el muslo en diagonal como una cinta.`,
`Va de la espina ilíaca anterosuperior a la cara medial de la tibia (pata de ganso). Flexiona, separa y rota hacia fuera la cadera: la postura del «sastre». Nervio femoral.`,
`Delimita el triángulo femoral (arteria, vena y nervio femorales) y cubre el conducto aductor (de Hunter).`]],
['semiten',['FMA22358'],'#9e3a44',`Semitendinoso|Semitendinosus|Semi-tendineux|Semitendíneo`,'musculos',[
`Es uno de los músculos de detrás del muslo; dobla la rodilla.`,
`Isquiotibial medial, de la tuberosidad isquiática a la pata de ganso; flexiona la rodilla y extiende la cadera. Nervio ciático (porción tibial).`,
`Su tendón, junto con el del grácil, es un injerto habitual en la reconstrucción del ligamento cruzado anterior.`]],
['semimem',['FMA22448'],'#8e2f3c',`Semimembranoso|Semimembranosus|Semi-membraneux|Semimembranáceo`,'musculos',[
`Está debajo del semitendinoso, detrás del muslo; también dobla la rodilla.`,
`Isquiotibial medial profundo; se inserta en la cara posteromedial de la tibia. Nervio ciático (porción tibial).`,
`El quiste de Baker suele formarse en la bolsa situada entre el semimembranoso y la cabeza medial del gastrocnemio.`]],
['bicfem',['FMA45888','FMA45891'],'#b84452',`Bíceps femoral|Biceps femoris|Biceps fémoral|Bíceps femoral`,'musculos',[
`Es el músculo de detrás del muslo por la parte de fuera. Dobla la rodilla.`,
`Cabeza larga (tuberosidad isquiática) y corta (línea áspera); se inserta en la cabeza del peroné. Es el isquiotibial lateral.`,
`Es el isquiotibial que más se lesiona en el sprint (sobre todo su cabeza larga). Los programas excéntricos como el curl nórdico reducen estas lesiones.`]],
['tibant',['FMA22544'],'#c9524a',`Tibial anterior|Tibialis anterior|Tibial antérieur|Tibial anterior`,'musculos',[
`Está delante de la pierna y levanta la punta del pie al caminar.`,
`De la cara lateral de la tibia a la cuña medial y el primer metatarsiano; dorsiflexión e inversión del pie. Nervio peroneo profundo.`,
`Su debilidad produce pie caído y marcha en estepaje. Es el compartimento que más se afecta en el síndrome compartimental anterior.`]],
['perlargo',['FMA22552'],'#a84a40',`Peroneo largo|Fibularis longus|Long fibulaire|Fibular longo`,'musculos',[
`Está en la parte de fuera de la pierna y ayuda a estabilizar el tobillo.`,
`Del peroné a la base del primer metatarsiano, cruzando la planta; eversión y flexión plantar; sostiene el arco transverso. Nervio peroneo superficial.`,
`Los esguinces de tobillo en inversión pueden lesionar los tendones peroneos (luxación o rotura longitudinal, sobre todo del peroneo corto).`]],
['soleo',['FMA22558'],'#973a3a',`Sóleo|Soleus|Soléaire|Sóleo`,'musculos',[
`Está debajo de los gemelos y te mantiene de pie sin caerte hacia delante.`,
`De la tibia y el peroné al calcáneo por el tendón de Aquiles; flexión plantar. Rico en fibras tipo I, de resistencia.`,
`Es el «corazón periférico»: su bomba venosa impulsa el retorno, y sus venas son un lugar habitual de inicio de la trombosis venosa profunda.`]],
['gastro',['FMA45957','FMA45960'],'#c04040',`Gastrocnemio (gemelos)|Gastrocnemius|Gastrocnémien|Gastrocnêmio`,'musculos',[
`Son los «gemelos», los músculos de la pantorrilla que te ponen de puntillas.`,
`Dos cabezas que nacen en los cóndilos femorales; cruzan rodilla y tobillo hasta el tendón de Aquiles. Nervio tibial (S1-S2).`,
`Prueba de Thompson para la rotura del Aquiles. La «pierna de tenista» es la rotura de la unión miotendinosa de la cabeza medial.`]]],
tour:[
[`Una máquina para caminar|A walking machine|Une machine à marcher|Uma máquina de andar`,[],0,'',[
`La pierna tiene huesos que soportan el peso y músculos que tiran de ellos para moverlos, como cuerdas sobre palancas. Este modelo muestra la pierna derecha.`,
`Muslo: compartimentos anterior (extensores de rodilla, nervio femoral), medial (aductores, nervio obturador) y posterior (isquiotibiales, nervio ciático). Pierna: anterior, lateral y posterior. Los aductores no aparecen en este modelo.`]],
[`El esqueleto|The skeleton|Le squelette|O esqueleto`,['femur','tibia','perone','rotula'],.25,'',[
`El fémur está en el muslo, la tibia y el peroné en la pierna, y la rótula delante de la rodilla.`,
`La rodilla es una articulación sinovial (femorotibial y femoropatelar) con meniscos y ligamentos cruzados y colaterales; el eje mecánico va del centro de la cabeza femoral al centro del tobillo.`]],
[`Estirar la rodilla|Straightening the knee|Étendre le genou|Esticar o joelho`,['recto','vlat','vmed','vint'],.3,'',[
`El cuádriceps tiene cuatro partes que se unen en un tendón sobre la rótula. Al contraerse, estira la rodilla.`,
`Aparato extensor: cuádriceps → tendón cuadricipital → rótula → tendón rotuliano → tuberosidad tibial. La rótula aumenta el brazo de palanca. Reflejo rotuliano: L3-L4.`]],
[`Doblar la rodilla|Bending the knee|Fléchir le genou|Dobrar o joelho`,['semiten','semimem','bicfem'],.3,'',[
`Detrás del muslo, los isquiotibiales doblan la rodilla y llevan la pierna hacia atrás al correr.`,
`Son biarticulares: extienden la cadera y flexionan la rodilla. Trabajan de forma excéntrica al final de la fase de oscilación del sprint, cuando más se lesionan.`]],
[`El tobillo y el pie|Ankle and foot|La cheville et le pied|O tornozelo e o pé`,['gastro','soleo','tibant','perlargo'],.3,'',[
`La pantorrilla te pone de puntillas; el músculo de delante levanta la punta del pie para que no tropieces.`,
`Tríceps sural (gastrocnemio + sóleo) → tendón de Aquiles: flexión plantar, clave en el impulso de la marcha. Tibial anterior: dorsiflexión durante la oscilación. Peroneos: eversión y estabilidad lateral.`]]]}
};
