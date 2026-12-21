/* MedES · Enfermedades y anomalías (contenido en español; la app lo traduce con IA).
   Categorías → plantilla de animación. Entrada completa: id, categoría, "Nombre|Name", resumen, fichas y pasos (uno por escena de la animación).
   Catálogo: títulos que la IA completa al abrirlos con la misma estructura. */
window.MEDES_DCAT=[
['virus','Virus|Viruses|Virus|Vírus','#e5484d','virus'],
['bact','Bacterias|Bacteria|Bactéries|Bactérias','#2f9e44','bact'],
['paras','Hongos y parásitos|Fungi & parasites|Champignons et parasites|Fungos e parasitas','#b07d2b','paras'],
['cancer','Cáncer|Cancer|Cancer|Câncer','#8e44ad','cancer'],
['genet','Genéticas|Genetic disorders|Maladies génétiques|Doenças genéticas','#2a6fdb','genet'],
['chromo','Cromosómicas y síndromes|Chromosomal & syndromes|Chromosomiques et syndromes|Cromossômicas e síndromes','#0e8fa3','chromo'],
['autoimm','Autoinmunes|Autoimmune|Auto-immunes|Autoimunes','#d9480f','autoimm'],
['cardio','Cardiovasculares|Cardiovascular|Cardiovasculaires|Cardiovasculares','#c2255c','vascular'],
['metab','Metabólicas y endocrinas|Metabolic & endocrine|Métaboliques et endocriniennes|Metabólicas e endócrinas','#e67700','metab'],
['neuro','Neurológicas|Neurological|Neurologiques|Neurológicas','#5f3dc4','neuro'],
['otras','Otras frecuentes|Other common diseases|Autres fréquentes|Outras frequentes','#495057','autoimm']
];
window.MEDES_DIS=[
{id:'gripe',c:'virus',n:'Gripe|Influenza|Grippe|Gripe',
s:`La gripe es una infección respiratoria aguda causada por los virus influenza A y B. Llega en epidemias cada invierno y, aunque la mayoría de personas se recupera en una o dos semanas, puede ser grave en mayores, embarazadas, niños pequeños y personas con enfermedades crónicas.`,
f:{causa:`Virus influenza A y B (familia Orthomyxoviridae). Sus proteínas de superficie, hemaglutinina (H) y neuraminidasa (N), dan nombre a los subtipos, como H1N1 o H3N2.`,
contagio:`Gotas y aerosoles al toser, estornudar o hablar, y contacto con superficies contaminadas. Se contagia desde un día antes de los síntomas.`,
sintomas:`Fiebre alta de inicio brusco, dolor muscular, dolor de cabeza, cansancio intenso, tos seca y dolor de garganta.`,
diagnostico:`Clínico en temporada de gripe; test rápidos de antígeno o PCR en exudado nasofaríngeo.`,
tratamiento:`Reposo, líquidos y antitérmicos. Antivirales (oseltamivir) en pacientes graves o de riesgo, idealmente en las primeras 48 horas.`,
prevencion:`Vacuna anual (el virus cambia cada temporada), lavado de manos, mascarilla y quedarse en casa si se está enfermo.`},
st:[[`Llega el virus`,`El virus entra por la nariz o la boca con las gotitas que expulsa una persona infectada.`],
[`Se engancha a la célula`,`La hemaglutinina del virus se une al ácido siálico de las células que recubren las vías respiratorias.`],
[`Entra en la célula`,`La célula lo engulle en una vesícula (endocitosis); dentro, el virus se abre y libera su material genético (ARN).`],
[`Secuestra el núcleo`,`El ARN viral llega al núcleo y obliga a la célula a fabricar copias del virus en lugar de sus propias proteínas.`],
[`Fabrica nuevos virus`,`En pocas horas la célula produce cientos de virus nuevos y se va dañando.`],
[`Salen y se extienden`,`La neuraminidasa corta las amarras y los virus nuevos salen a infectar células vecinas. La célula muere: por eso duele la garganta y aparece la tos.`],
[`El sistema inmune responde`,`Las citocinas causan fiebre y malestar; los anticuerpos neutralizan el virus y los linfocitos T eliminan las células infectadas. En una o dos semanas, la infección se controla.`]]},

{id:'covid',c:'virus',n:'COVID-19|COVID-19|COVID-19|COVID-19',
s:`La COVID-19 es la enfermedad causada por el coronavirus SARS-CoV-2, identificado a finales de 2019. Va desde infecciones sin síntomas hasta neumonía grave; el riesgo es mayor en personas mayores, inmunodeprimidas o con enfermedades crónicas.`,
f:{causa:`Virus SARS-CoV-2 (familia Coronaviridae), con una proteína espiga (S) en su superficie.`,
contagio:`Sobre todo por aerosoles y gotas respiratorias, especialmente en espacios cerrados y mal ventilados.`,
sintomas:`Fiebre, tos, cansancio, dolor de garganta, pérdida de olfato o gusto y, en casos graves, dificultad para respirar.`,
diagnostico:`PCR o test de antígenos en muestra nasal.`,
tratamiento:`La mayoría solo necesita tratamiento de los síntomas. En pacientes de riesgo, antivirales precoces; en casos graves, oxígeno, corticoides y otros fármacos en el hospital.`,
prevencion:`Vacunación (con dosis de refuerzo según las recomendaciones de cada país), ventilación de espacios, mascarilla en situaciones de riesgo.`},
st:[[`Llega el virus`,`El virus entra con los aerosoles que respiramos.`],
[`La espiga se une al receptor`,`La proteína espiga se une al receptor ACE2 de las células de la nariz, los pulmones y otros órganos.`],
[`Fusión y entrada`,`Una enzima de la célula (TMPRSS2) activa la espiga y la membrana del virus se fusiona con la de la célula.`],
[`Libera su ARN`,`El ARN del virus se libera en el citoplasma y la célula empieza a leerlo como si fuera suyo.`],
[`Copias del virus`,`La célula fabrica proteínas y genomas virales y monta miles de virus nuevos.`],
[`Salida y extensión`,`Los virus nuevos salen y pueden bajar hasta los alvéolos pulmonares, donde causan neumonía.`],
[`Respuesta inmune`,`Normalmente los anticuerpos y los linfocitos T controlan la infección. En casos graves, una respuesta inflamatoria excesiva daña el pulmón.`]]},

{id:'vih',c:'virus',n:'VIH y sida|HIV and AIDS|VIH et sida|HIV e aids',
s:`El VIH es un retrovirus que infecta las células de defensa CD4. Sin tratamiento, las va destruyendo durante años hasta causar el sida, en el que aparecen infecciones y tumores oportunistas. Con el tratamiento antirretroviral actual, una persona con VIH puede tener una esperanza de vida casi normal y no transmitir el virus si su carga viral es indetectable.`,
f:{causa:`Virus de la inmunodeficiencia humana (VIH-1 y VIH-2), un retrovirus.`,
contagio:`Relaciones sexuales sin preservativo, sangre (agujas compartidas, transfusiones no controladas) y de madre a hijo en el embarazo, parto o lactancia.`,
sintomas:`Al principio, un cuadro parecido a la gripe; después, años sin síntomas; en el sida, pérdida de peso, fiebre e infecciones graves (neumonía por Pneumocystis, tuberculosis, toxoplasmosis).`,
diagnostico:`Prueba de anticuerpos y antígeno (cuarta generación) en sangre; carga viral y recuento de CD4 para el seguimiento.`,
tratamiento:`Tratamiento antirretroviral combinado de por vida, que suprime el virus.`,
prevencion:`Preservativo, profilaxis preexposición (PrEP), profilaxis tras una exposición de riesgo, material estéril y tratamiento de la embarazada. «Indetectable = intransmisible».`},
st:[[`Llega el virus`,`El VIH llega a la sangre o a las mucosas.`],
[`Se une al linfocito CD4`,`Su proteína gp120 se une al receptor CD4 y a un correceptor (CCR5 o CXCR4) de los linfocitos T colaboradores.`],
[`Fusión y entrada`,`Las membranas se fusionan y el contenido del virus entra en la célula.`],
[`Se integra en el ADN`,`La transcriptasa inversa convierte su ARN en ADN y la integrasa lo inserta en el ADN de la célula: el virus queda escondido de por vida.`],
[`Fábrica de virus`,`La célula fabrica proteínas virales; la proteasa las corta y se forman nuevos virus.`],
[`Salen y destruyen CD4`,`Los virus salen por gemación e infectan más linfocitos CD4, que van muriendo. Con los años, las defensas caen.`],
[`Defensa y tratamiento`,`Los anticuerpos no consiguen eliminarlo, pero los antirretrovirales bloquean cada paso (entrada, transcriptasa, integrasa, proteasa) y permiten que los CD4 se recuperen.`]]},

{id:'tuberculosis',c:'bact',n:'Tuberculosis|Tuberculosis|Tuberculose|Tuberculose',
s:`La tuberculosis es una infección causada por Mycobacterium tuberculosis que afecta sobre todo a los pulmones. Es una de las enfermedades infecciosas que más muertes causa en el mundo, aunque se cura con un tratamiento antibiótico largo y bien cumplido.`,
f:{causa:`Mycobacterium tuberculosis, una bacteria de crecimiento lento con una pared rica en ácidos micólicos.`,
contagio:`Por el aire, al toser o hablar una persona con tuberculosis pulmonar activa.`,
sintomas:`Tos de más de 2-3 semanas, a veces con sangre, fiebre por la tarde, sudores nocturnos y pérdida de peso.`,
diagnostico:`Radiografía de tórax, baciloscopia y cultivo de esputo, pruebas moleculares rápidas (PCR). Para la infección latente: prueba de tuberculina o IGRA.`,
tratamiento:`Combinación de varios antibióticos durante al menos 6 meses (isoniazida, rifampicina, pirazinamida y etambutol); pautas especiales si hay resistencias.`,
prevencion:`Diagnóstico y tratamiento precoz, estudio de contactos, tratamiento de la infección latente y vacuna BCG en países de alta incidencia.`},
st:[[`Llega la bacteria`,`Al respirar, las bacterias llegan hasta los alvéolos pulmonares.`],
[`Atraviesa la barrera`,`Los macrófagos alveolares las engullen, pero la bacteria sobrevive dentro de ellos.`],
[`Se multiplica`,`Se divide lentamente dentro de los macrófagos y en el tejido pulmonar.`],
[`Daña el tejido`,`El pulmón se inflama y aparece necrosis «caseosa» (con aspecto de queso).`],
[`Llegan las defensas`,`Linfocitos y macrófagos rodean a las bacterias formando un granuloma, un muro que las encierra.`],
[`Control o reactivación`,`En la mayoría queda latente años. Si las defensas bajan, el granuloma se rompe, se forman cavidades y la persona contagia.`]]},

{id:'neumococo',c:'bact',n:'Neumonía neumocócica|Pneumococcal pneumonia|Pneumonie à pneumocoque|Pneumonia pneumocócica',
s:`La neumonía es una infección del pulmón que llena los alvéolos de líquido y células inflamatorias. Streptococcus pneumoniae (neumococo) es la bacteria que más a menudo la causa en la comunidad.`,
f:{causa:`Streptococcus pneumoniae, un coco grampositivo con cápsula.`,
contagio:`Muchas personas lo llevan en la garganta; la infección aparece cuando baja a los pulmones, sobre todo tras una gripe o en personas de riesgo.`,
sintomas:`Fiebre alta, escalofríos, tos con esputo, dolor en el costado al respirar y dificultad respiratoria.`,
diagnostico:`Exploración (crepitantes), radiografía de tórax, análisis de sangre y, en el hospital, cultivos y antígeno en orina.`,
tratamiento:`Antibióticos (amoxicilina en casos leves; en el hospital, cefalosporinas con o sin macrólido) y oxígeno si hace falta.`,
prevencion:`Vacunas antineumocócicas (niños, mayores y grupos de riesgo), vacuna de la gripe y dejar de fumar.`},
st:[[`Llega la bacteria`,`El neumococo pasa de la garganta a las vías respiratorias bajas.`],
[`Supera la barrera`,`Su cápsula le protege de ser engullido y llega a los alvéolos.`],
[`Se multiplica`,`Se divide rápidamente dentro de los alvéolos.`],
[`Toxinas y daño`,`La neumolisina daña las células y los alvéolos se llenan de líquido.`],
[`Llegan los neutrófilos`,`Los vasos se dilatan y llegan neutrófilos: el pulmón se «consolida» y cuesta respirar.`],
[`Se elimina`,`Los antibióticos y las defensas eliminan las bacterias y el pulmón se limpia en varias semanas.`]]},

{id:'malaria',c:'paras',n:'Malaria (paludismo)|Malaria|Paludisme|Malária',
s:`La malaria es una infección causada por parásitos del género Plasmodium que transmiten los mosquitos Anopheles. Es frecuente en zonas tropicales y P. falciparum puede ser mortal si no se trata a tiempo.`,
f:{causa:`Plasmodium falciparum, vivax, ovale, malariae y knowlesi.`,
contagio:`Picadura de la hembra del mosquito Anopheles; rara vez por transfusiones o de madre a hijo.`,
sintomas:`Fiebre en picos con escalofríos y sudoración, dolor de cabeza, anemia; en la forma grave, alteración de la consciencia, fallo renal y respiratorio.`,
diagnostico:`Gota gruesa y frotis de sangre al microscopio o test rápido de antígenos. Toda fiebre tras viajar a zona endémica debe estudiarse.`,
tratamiento:`Combinaciones con artemisinina; artesunato intravenoso en la malaria grave. Primaquina o tafenoquina para eliminar las formas latentes del hígado (vivax, ovale).`,
prevencion:`Repelentes, mosquiteras, quimioprofilaxis al viajar y vacunas antimaláricas infantiles en zonas endémicas.`},
st:[[`Picadura del mosquito`,`El mosquito inyecta esporozoítos en la sangre.`],
[`Viaje al hígado`,`En menos de una hora llegan al hígado y entran en los hepatocitos.`],
[`Multiplicación en el hígado`,`Cada esporozoíto se multiplica y libera miles de merozoítos a la sangre.`],
[`Invade los glóbulos rojos`,`Los merozoítos entran en los glóbulos rojos y se multiplican dentro.`],
[`Rotura y fiebre`,`Los glóbulos rojos estallan a la vez, liberan más parásitos y aparecen los picos de fiebre y la anemia.`],
[`Vuelta al mosquito`,`Algunos parásitos forman gametocitos que otro mosquito recoge al picar, cerrando el ciclo.`]]},

{id:'cancer_pulmon',c:'cancer',n:'Cáncer de pulmón|Lung cancer|Cancer du poumon|Câncer de pulmão',
s:`El cáncer de pulmón es la primera causa de muerte por cáncer en el mundo. Más del 80 % de los casos se relacionan con el tabaco, y suele diagnosticarse tarde porque al principio no da síntomas.`,
f:{causa:`Mutaciones acumuladas en las células del pulmón, sobre todo por el tabaco; también radón, amianto, contaminación y factores genéticos.`,
contagio:`No se contagia. Aparece por daño acumulado en el ADN de las células.`,
sintomas:`Tos persistente o que cambia, sangre en el esputo, dolor torácico, pérdida de peso, disnea.`,
diagnostico:`TC de tórax, biopsia (broncoscopia o punción) y estudio de mutaciones del tumor (EGFR, ALK, PD-L1…). PET-TC para la extensión.`,
tratamiento:`Según el estadio: cirugía, radioterapia, quimioterapia, terapias dirigidas e inmunoterapia.`,
prevencion:`No fumar o dejarlo (el riesgo baja con los años) y cribado con TC de baja dosis en grandes fumadores, donde esté disponible.`},
st:[[`Células normales`,`Las células del bronquio se dividen solo cuando hace falta y se reparan si se dañan.`],
[`Una mutación`,`Las sustancias del tabaco dañan el ADN de una célula. Si fallan los genes que controlan el crecimiento, la célula se descontrola.`],
[`División sin control`,`La célula alterada se divide una y otra vez, ignorando las señales de parar y de morir.`],
[`Crece el tumor`,`Se forma una masa que empuja y sustituye al tejido sano.`],
[`Atrae vasos sanguíneos`,`El tumor libera señales que hacen crecer vasos nuevos (angiogénesis) para alimentarse.`],
[`Invade`,`Las células tumorales rompen la membrana basal e invaden los tejidos vecinos.`],
[`Metástasis`,`Algunas entran en la sangre o la linfa y forman nuevos tumores en cerebro, hueso, hígado o glándulas suprarrenales.`]]},

{id:'leucemia',c:'cancer',n:'Leucemia aguda|Acute leukemia|Leucémie aiguë|Leucemia aguda',
s:`Las leucemias agudas son cánceres de las células que fabrican la sangre en la médula ósea. Células inmaduras (blastos) crecen sin control y desplazan a las normales. La leucemia linfoblástica aguda es el cáncer más frecuente en niños; la mieloide aguda, en adultos.`,
f:{causa:`Mutaciones en las células madre de la sangre; a veces por radiación, quimioterapia previa, benceno o síndromes genéticos (como el síndrome de Down).`,
contagio:`No se contagia.`,
sintomas:`Cansancio y palidez (anemia), infecciones (faltan glóbulos blancos sanos), moratones y sangrados (faltan plaquetas), dolor óseo, fiebre.`,
diagnostico:`Análisis de sangre y frotis, biopsia de médula ósea, estudios genéticos y de citometría.`,
tratamiento:`Quimioterapia intensiva, terapias dirigidas, inmunoterapia (incluidas células CAR-T) y trasplante de médula en casos seleccionados.`,
prevencion:`En general no se puede prevenir; evitar exposiciones como el benceno y la radiación innecesaria.`},
st:[[`Médula sana`,`En la médula ósea, las células madre maduran a glóbulos rojos, blancos y plaquetas.`],
[`Una mutación`,`Una célula precursora sufre mutaciones que bloquean su maduración.`],
[`Blastos sin control`,`La célula se divide sin parar y produce blastos inmaduros que no funcionan.`],
[`Ocupan la médula`,`Los blastos llenan la médula y desplazan a las células normales.`],
[`Pasan a la sangre`,`Los blastos salen a la sangre: aparecen anemia, infecciones y sangrados.`],
[`Invaden órganos`,`Pueden infiltrar ganglios, bazo, hígado o el sistema nervioso.`],
[`Tratamiento`,`La quimioterapia elimina los blastos para que la médula vuelva a producir células sanas (remisión).`]]},

{id:'melanoma',c:'cancer',n:'Melanoma|Melanoma|Mélanome|Melanoma',
s:`El melanoma es un cáncer de los melanocitos, las células que fabrican el pigmento de la piel. Es menos frecuente que otros cánceres de piel, pero mucho más peligroso porque se extiende pronto. Detectado a tiempo, se cura con cirugía.`,
f:{causa:`Mutaciones (por ejemplo, BRAF) causadas sobre todo por la radiación ultravioleta; más riesgo con piel clara, quemaduras solares en la infancia y muchos lunares.`,
contagio:`No se contagia.`,
sintomas:`Un lunar nuevo o que cambia: regla ABCDE (Asimetría, Bordes irregulares, Color variado, Diámetro >6 mm, Evolución).`,
diagnostico:`Dermatoscopia y biopsia; el grosor (índice de Breslow) marca el pronóstico; biopsia del ganglio centinela.`,
tratamiento:`Extirpación con márgenes; en enfermedad avanzada, inmunoterapia y terapias dirigidas (anti-BRAF/MEK).`,
prevencion:`Protección solar, evitar quemaduras y rayos UVA artificiales, y revisar los lunares.`},
st:[[`Melanocitos normales`,`Los melanocitos producen melanina para proteger la piel del sol.`],
[`Daño del ADN`,`La radiación ultravioleta causa mutaciones en un melanocito.`],
[`Crece sin control`,`El melanocito se multiplica y aparece una lesión pigmentada que cambia.`],
[`Fase horizontal`,`Al principio crece a lo largo de la epidermis.`],
[`Vasos y profundidad`,`Después crece hacia la dermis y se rodea de vasos.`],
[`Invasión`,`Cuanto más profundo llega, mayor riesgo de diseminación.`],
[`Metástasis`,`Puede viajar a ganglios, pulmón, hígado o cerebro.`]]},

{id:'fq',c:'genet',n:'Fibrosis quística|Cystic fibrosis|Mucoviscidose|Fibrose cística',
s:`La fibrosis quística es una enfermedad genética que hace que las secreciones del cuerpo sean espesas y pegajosas. Afecta sobre todo a los pulmones y al páncreas. Es autosómica recesiva: hacen falta dos copias alteradas del gen, una de cada progenitor.`,
f:{causa:`Mutaciones en el gen CFTR, que fabrica un canal de cloro. La más frecuente es F508del.`,
contagio:`No se contagia; se hereda.`,
sintomas:`Infecciones respiratorias repetidas, tos crónica, diarrea grasa, mal crecimiento, sudor muy salado, infertilidad masculina.`,
diagnostico:`Cribado neonatal, test del sudor (cloro elevado) y estudio genético.`,
tratamiento:`Fisioterapia respiratoria, antibióticos, enzimas pancreáticas, nutrición y moduladores de CFTR que corrigen el canal en muchas mutaciones.`,
prevencion:`Consejo genético en familias afectadas.`},
st:[[`El gen CFTR`,`El gen CFTR, en el cromosoma 7, contiene las instrucciones para un canal de cloro.`],
[`La mutación`,`Un cambio en el gen (por ejemplo, falta un aminoácido en F508del) altera esas instrucciones.`],
[`Se copia el mensaje`,`La célula copia el gen alterado en ARN mensajero.`],
[`Proteína defectuosa`,`El canal se pliega mal y se destruye, o llega a la membrana pero no funciona.`],
[`Efecto en la célula`,`Sin el canal, el cloro y el agua no salen: el moco se vuelve espeso, tapona los bronquios y el páncreas y favorece las infecciones.`],
[`Herencia`,`Dos portadores sanos tienen en cada embarazo un 25 % de probabilidad de tener un hijo afectado.`]]},

{id:'falciforme',c:'genet',n:'Anemia falciforme|Sickle cell disease|Drépanocytose|Anemia falciforme',
s:`La anemia falciforme es una enfermedad genética de la hemoglobina. Los glóbulos rojos se deforman en forma de hoz, se rompen con facilidad y taponan los vasos pequeños. Es frecuente en personas de origen africano, mediterráneo, de Oriente Medio y de la India.`,
f:{causa:`Una mutación puntual en el gen de la β-globina (cambio de ácido glutámico por valina): hemoglobina S.`,
contagio:`No se contagia; se hereda de forma autosómica recesiva.`,
sintomas:`Anemia, crisis de dolor intenso, infecciones, síndrome torácico agudo, ictus, daño en bazo y riñones.`,
diagnostico:`Cribado neonatal y electroforesis o HPLC de hemoglobina.`,
tratamiento:`Hidroxiurea, hidratación y analgesia en las crisis, transfusiones, vacunas y penicilina profiláctica en niños; trasplante de médula y terapias génicas en casos seleccionados.`,
prevencion:`Consejo genético y cribado de portadores.`},
st:[[`El gen de la hemoglobina`,`El gen HBB tiene las instrucciones para la β-globina, parte de la hemoglobina.`],
[`La mutación`,`Una sola letra cambia (A por T) y la proteína lleva valina en lugar de ácido glutámico.`],
[`Se copia el mensaje`,`El ARN mensajero lleva el cambio a los ribosomas.`],
[`Hemoglobina S`,`Sin oxígeno, la hemoglobina S se pega formando fibras rígidas.`],
[`Glóbulos en hoz`,`Los glóbulos rojos se deforman, se rompen (anemia) y taponan capilares (crisis de dolor).`],
[`Herencia`,`Dos portadores tienen un 25 % de riesgo de hijo afectado en cada embarazo. Los portadores están más protegidos frente a la malaria.`]]},

{id:'down',c:'chromo',n:'Síndrome de Down|Down syndrome|Trisomie 21|Síndrome de Down',
s:`El síndrome de Down se debe a una copia extra del cromosoma 21 (trisomía 21). Es la alteración cromosómica más frecuente en recién nacidos vivos y causa discapacidad intelectual de grado variable, rasgos físicos característicos y más riesgo de algunas enfermedades.`,
f:{causa:`Trisomía 21: casi siempre por un error al separarse los cromosomas al formarse el óvulo (no disyunción), más frecuente con la edad materna; a veces por translocación o mosaicismo.`,
contagio:`No se contagia. La mayoría de casos no se heredan.`,
sintomas:`Hipotonía, rasgos faciales típicos, discapacidad intelectual, cardiopatías congénitas, problemas de tiroides, visión y audición, y más riesgo de leucemia y de Alzheimer precoz.`,
diagnostico:`Cribado prenatal (análisis combinado o ADN fetal en sangre materna) y confirmación con cariotipo.`,
tratamiento:`No tiene cura, pero la atención temprana, la educación inclusiva y el seguimiento médico permiten una buena calidad de vida; la esperanza de vida supera hoy los 60 años.`,
prevencion:`No se puede prevenir; existe diagnóstico prenatal.`},
st:[[`Células con 46 cromosomas`,`Normalmente tenemos 23 pares de cromosomas, uno de cada progenitor.`],
[`Formación del óvulo`,`Para formar un óvulo, los pares de cromosomas deben separarse (meiosis).`],
[`Error de separación`,`El par 21 no se separa (no disyunción).`],
[`Óvulo con un 21 extra`,`El óvulo lleva dos cromosomas 21 en lugar de uno.`],
[`Fecundación`,`Al unirse con el espermatozoide, el embrión tiene tres copias del cromosoma 21.`],
[`Efectos`,`El exceso de genes del cromosoma 21 afecta al desarrollo del cerebro, el corazón y otros órganos.`]]},

{id:'lupus',c:'autoimm',n:'Lupus eritematoso sistémico|Systemic lupus erythematosus|Lupus érythémateux disséminé|Lúpus eritematoso sistêmico',
s:`El lupus es una enfermedad autoinmune en la que el sistema de defensa produce anticuerpos contra componentes del propio núcleo de las células. Puede afectar a la piel, las articulaciones, los riñones, la sangre y otros órganos, y evoluciona en brotes. Es mucho más frecuente en mujeres jóvenes.`,
f:{causa:`Combinación de genética, hormonas y desencadenantes como la luz solar, infecciones o algunos fármacos.`,
contagio:`No se contagia.`,
sintomas:`Cansancio, fiebre, dolor e inflamación articular, eritema en alas de mariposa en la cara, sensibilidad al sol, úlceras orales, afectación renal.`,
diagnostico:`Clínica y análisis: anticuerpos antinucleares (ANA), anti-ADN de doble cadena y anti-Sm, complemento bajo, análisis de orina.`,
tratamiento:`Hidroxicloroquina para casi todos, corticoides en brotes, inmunosupresores y fármacos biológicos según los órganos afectados.`,
prevencion:`Protección solar y seguimiento para prevenir brotes.`},
st:[[`Defensas en vigilancia`,`Los linfocitos patrullan los tejidos para distinguir lo propio de lo extraño.`],
[`Error de reconocimiento`,`Restos de células que mueren no se eliminan bien y el sistema inmune empieza a verlos como extraños.`],
[`Autoanticuerpos`,`Los linfocitos B fabrican anticuerpos contra el propio ADN y proteínas del núcleo.`],
[`Ataque a los tejidos`,`Los anticuerpos forman complejos que se depositan en riñones, articulaciones y piel.`],
[`Inflamación y daño`,`Esos depósitos activan el complemento y la inflamación, y dañan los órganos.`],
[`Tratamiento`,`Los fármacos calman al sistema inmune y controlan los brotes.`]]},

{id:'infarto',c:'cardio',n:'Infarto agudo de miocardio|Myocardial infarction|Infarctus du myocarde|Infarto agudo do miocárdio',
s:`El infarto se produce cuando una arteria coronaria se obstruye y una parte del músculo del corazón se queda sin oxígeno y empieza a morir. Es una urgencia: cada minuto cuenta para abrir la arteria.`,
f:{causa:`Casi siempre, rotura de una placa de aterosclerosis y formación de un coágulo. Factores de riesgo: tabaco, hipertensión, colesterol, diabetes, obesidad, sedentarismo, edad y antecedentes familiares.`,
contagio:`No se contagia.`,
sintomas:`Dolor opresivo en el pecho que puede irradiarse al brazo, cuello o mandíbula, con sudor frío, náuseas o falta de aire. En mujeres, ancianos y diabéticos puede ser atípico.`,
diagnostico:`Electrocardiograma inmediato y troponina en sangre; ecocardiograma y cateterismo.`,
tratamiento:`Llamar a emergencias. Abrir la arteria cuanto antes (angioplastia con stent o fibrinolíticos), antiagregantes, anticoagulantes y luego prevención secundaria.`,
prevencion:`No fumar, controlar tensión, colesterol y diabetes, ejercicio y dieta mediterránea.`},
st:[[`Arteria sana`,`La sangre circula sin obstáculos por la arteria coronaria.`],
[`Daño del endotelio`,`El tabaco, la hipertensión o la glucosa alta dañan la capa interna de la arteria.`],
[`Entra el colesterol`,`El colesterol LDL se cuela en la pared y los macrófagos lo engullen.`],
[`Crece la placa`,`Se forma una placa de grasa que estrecha la arteria (angina al hacer esfuerzo).`],
[`La placa se rompe`,`La placa se rompe y se forma un coágulo que tapa la arteria por completo.`],
[`El músculo muere`,`Sin oxígeno, el músculo del corazón empieza a morir en 20-30 minutos.`],
[`Reabrir la arteria`,`Un stent o un fármaco fibrinolítico restablecen el flujo y salvan músculo.`]]},

{id:'dm1',c:'metab',n:'Diabetes tipo 1|Type 1 diabetes|Diabète de type 1|Diabetes tipo 1',
s:`En la diabetes tipo 1, el sistema inmune destruye las células beta del páncreas, que fabrican insulina. Sin insulina, la glucosa no puede entrar en las células y se acumula en la sangre. Suele empezar en la infancia o la juventud y necesita insulina de por vida.`,
f:{causa:`Destrucción autoinmune de las células beta en personas con predisposición genética, quizá desencadenada por infecciones u otros factores ambientales.`,
contagio:`No se contagia.`,
sintomas:`Mucha sed, orinar mucho, hambre, pérdida de peso y cansancio; a veces debuta con cetoacidosis.`,
diagnostico:`Glucosa en sangre, hemoglobina glicosilada (HbA1c), autoanticuerpos y péptido C bajo.`,
tratamiento:`Insulina (pinchazos o bomba), medición de glucosa (monitores continuos), educación diabetológica, dieta y ejercicio.`,
prevencion:`No se puede prevenir de forma general; un anticuerpo (teplizumab) retrasa su aparición en personas de alto riesgo en algunos países.`},
st:[[`Funcionamiento normal`,`La insulina actúa como una llave que abre la puerta de las células para que entre la glucosa.`],
[`Falta la insulina`,`El sistema inmune destruye las células beta y apenas se fabrica insulina.`],
[`Glucosa en la sangre`,`La glucosa no puede entrar en las células y se acumula en la sangre (hiperglucemia).`],
[`Daño a los órganos`,`Con los años, el exceso de glucosa daña vasos, ojos, riñones y nervios; sin insulina puede aparecer cetoacidosis.`],
[`Tratamiento`,`La insulina administrada vuelve a abrir la puerta y la glucosa entra en las células.`]]},

{id:'alzheimer',c:'neuro',n:'Enfermedad de Alzheimer|Alzheimer disease|Maladie d’Alzheimer|Doença de Alzheimer',
s:`La enfermedad de Alzheimer es la causa más frecuente de demencia. Las neuronas se van dañando y muriendo poco a poco, empezando por las zonas de la memoria. Avanza durante años y afecta a la memoria, el lenguaje, la orientación y la autonomía.`,
f:{causa:`Acumulación de proteínas anómalas (placas de β-amiloide y ovillos de tau). El principal factor de riesgo es la edad; también la genética (APOE ε4) y factores vasculares.`,
contagio:`No se contagia.`,
sintomas:`Olvidos de cosas recientes, repetir preguntas, desorientación, dificultad para encontrar palabras y, en fases avanzadas, dependencia total.`,
diagnostico:`Evaluación clínica y neuropsicológica, resonancia y biomarcadores (LCR, PET o, cada vez más, análisis de sangre).`,
tratamiento:`Fármacos sintomáticos (inhibidores de la acetilcolinesterasa, memantina), estimulación cognitiva y apoyo; nuevos anticuerpos anti-amiloide en fases muy iniciales en algunos países.`,
prevencion:`Controlar factores de riesgo vascular, ejercicio, actividad mental y social, tratar la pérdida de audición y no fumar.`},
st:[[`Neuronas conectadas`,`Las neuronas se comunican sin parar a través de las sinapsis.`],
[`Placas de amiloide`,`Entre las neuronas se acumulan placas de β-amiloide.`],
[`Ovillos de tau`,`Dentro de las neuronas, la proteína tau forma ovillos que rompen su «esqueleto».`],
[`Fallan las sinapsis`,`Las conexiones dejan de transmitir mensajes: aparecen los olvidos.`],
[`Mueren neuronas`,`Las neuronas dañadas mueren, primero en el hipocampo (memoria).`],
[`Atrofia cerebral`,`Con los años, el cerebro pierde volumen y aparecen otros síntomas.`]]}
];
window.MEDES_DCATALOG={
virus:`Sarampión|Measles
Hepatitis B|Hepatitis B
Hepatitis C|Hepatitis C
Herpes zóster|Shingles (herpes zoster)
Virus del papiloma humano|Human papillomavirus
Dengue|Dengue
Rabia|Rabies
Mononucleosis infecciosa|Infectious mononucleosis
Virus respiratorio sincitial|Respiratory syncytial virus
Poliomielitis|Poliomyelitis`,
bact:`Meningitis meningocócica|Meningococcal meningitis
Infección urinaria|Urinary tract infection
Sífilis|Syphilis
Tétanos|Tetanus
Cólera|Cholera
Salmonelosis|Salmonellosis
Tos ferina|Whooping cough
Enfermedad de Lyme|Lyme disease
Infección por Clostridioides difficile|Clostridioides difficile infection
Infección por Staphylococcus aureus|Staphylococcus aureus infection`,
paras:`Candidiasis|Candidiasis
Aspergilosis|Aspergillosis
Toxoplasmosis|Toxoplasmosis
Enfermedad de Chagas|Chagas disease
Leishmaniasis|Leishmaniasis
Giardiasis|Giardiasis
Teniasis|Taeniasis
Sarna|Scabies`,
cancer:`Cáncer de mama|Breast cancer
Cáncer colorrectal|Colorectal cancer
Cáncer de próstata|Prostate cancer
Cáncer de páncreas|Pancreatic cancer
Cáncer de cuello uterino|Cervical cancer
Linfoma de Hodgkin|Hodgkin lymphoma
Glioblastoma|Glioblastoma
Mieloma múltiple|Multiple myeloma
Cáncer de tiroides|Thyroid cancer`,
genet:`Hemofilia|Hemophilia
Distrofia muscular de Duchenne|Duchenne muscular dystrophy
Enfermedad de Huntington|Huntington disease
Fenilcetonuria|Phenylketonuria
Talasemia|Thalassemia
Síndrome de Marfan|Marfan syndrome
Atrofia muscular espinal|Spinal muscular atrophy
Neurofibromatosis tipo 1|Neurofibromatosis type 1`,
chromo:`Síndrome de Turner|Turner syndrome
Síndrome de Klinefelter|Klinefelter syndrome
Síndrome de Edwards|Edwards syndrome
Síndrome de Patau|Patau syndrome
Síndrome de DiGeorge|DiGeorge syndrome
Síndrome X frágil|Fragile X syndrome
Síndrome de Prader-Willi|Prader-Willi syndrome`,
autoimm:`Artritis reumatoide|Rheumatoid arthritis
Esclerosis múltiple|Multiple sclerosis
Enfermedad celíaca|Celiac disease
Miastenia gravis|Myasthenia gravis
Psoriasis|Psoriasis
Enfermedad de Graves|Graves disease
Tiroiditis de Hashimoto|Hashimoto thyroiditis
Enfermedad de Crohn|Crohn disease`,
cardio:`Ictus isquémico|Ischemic stroke
Insuficiencia cardíaca|Heart failure
Hipertensión arterial|Hypertension
Trombosis venosa profunda|Deep vein thrombosis
Aneurisma de aorta|Aortic aneurysm
Fibrilación auricular|Atrial fibrillation`,
metab:`Diabetes tipo 2|Type 2 diabetes
Obesidad|Obesity
Gota|Gout
Hipotiroidismo|Hypothyroidism
Osteoporosis|Osteoporosis
Hipercolesterolemia familiar|Familial hypercholesterolemia`,
neuro:`Enfermedad de Parkinson|Parkinson disease
Esclerosis lateral amiotrófica|Amyotrophic lateral sclerosis
Epilepsia|Epilepsy
Migraña|Migraine
Enfermedad de Creutzfeldt-Jakob|Creutzfeldt-Jakob disease
Depresión mayor|Major depression`,
otras:`Asma|Asthma
EPOC|COPD
Cirrosis hepática|Liver cirrhosis
Enfermedad renal crónica|Chronic kidney disease
Anemia ferropénica|Iron deficiency anemia
Artrosis|Osteoarthritis`
};
