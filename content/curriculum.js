/* MedES · temario completo de Medicina (enfoque internacional: España/Europa, EE. UU. y Latinoamérica).
   Cada asignatura: [id, bloque, color, "es|en|fr|pt", temas]. Un tema es un id de la enciclopedia (artículo escrito)
   o "Título en español|English title" (la IA lo escribe al abrirlo). */
window.MEDES_PH={
basicas:{n:`Ciencias básicas|Basic sciences|Sciences fondamentales|Ciências básicas`,y:`España: 1.º-3.º · EE. UU.: Year 1-2 (USMLE Step 1)|Spain: years 1-3 · USA: Years 1-2 (USMLE Step 1)|Espagne : 1re-3e années · États-Unis : Years 1-2|Espanha: 1.º-3.º · EUA: Years 1-2`},
clinicas:{n:`Asignaturas clínicas|Clinical subjects|Matières cliniques|Disciplinas clínicas`,y:`España: 3.º-6.º y MIR · EE. UU.: Year 3-4 (clerkships, Step 2)|Spain: years 3-6 and MIR · USA: Years 3-4 (clerkships, Step 2)|Espagne : 3e-6e années · États-Unis : Years 3-4|Espanha: 3.º-6.º · EUA: Years 3-4`},
salud:{n:`Salud pública, ética y profesión|Public health, ethics and profession|Santé publique, éthique et profession|Saúde pública, ética e profissão`,y:`Transversales a toda la carrera|Across the whole degree|Transversales à tout le cursus|Transversais a todo o curso`},
otras:{n:`Otras titulaciones sanitarias|Other health degrees|Autres formations de santé|Outras formações em saúde`,y:`Enfermería y ciencias de la salud|Nursing and health sciences|Soins infirmiers et sciences de la santé|Enfermagem e ciências da saúde`}
};
window.MEDES_CUR=[
['anat','basicas','#d7263d',`Anatomía humana|Human anatomy|Anatomie humaine|Anatomia humana`,`Terminología anatómica, planos y ejes|Anatomical terminology, planes and axes
Osteología general|General osteology
Artrología: tipos de articulaciones|Arthrology: types of joints
Miología general|General myology
craneo
columna
costillas
pelvis
humero
radio_cubito
femur
tibia_perone
Huesos de la mano|Bones of the hand
Huesos del pie|Bones of the foot
Articulación del hombro|Shoulder joint
Articulación del codo|Elbow joint
Muñeca y túnel carpiano|Wrist and carpal tunnel
Articulación de la cadera|Hip joint
Articulación de la rodilla|Knee joint
Articulación del tobillo|Ankle joint
plexo
Plexo lumbosacro|Lumbosacral plexus
Nervios del miembro superior|Nerves of the upper limb
Nervios del miembro inferior|Nerves of the lower limb
Vascularización del miembro superior|Blood supply of the upper limb
Vascularización del miembro inferior|Blood supply of the lower limb
Pared torácica y mediastino|Thoracic wall and mediastinum
corazon
pulmones
Pared abdominal y conducto inguinal|Abdominal wall and inguinal canal
Peritoneo y cavidad abdominal|Peritoneum and abdominal cavity
Retroperitoneo|Retroperitoneum
Pelvis y periné|Pelvis and perineum
Cuello: triángulos y fascias|Neck: triangles and fasciae
Faringe y laringe|Pharynx and larynx
Cavidad oral y lengua|Oral cavity and tongue
Fosas nasales y senos paranasales|Nasal cavity and paranasal sinuses
Órbita y globo ocular|Orbit and eyeball
Anatomía del oído|Anatomy of the ear
Pares craneales|Cranial nerves
Meninges y senos venosos durales|Meninges and dural venous sinuses
Vascularización cerebral y polígono de Willis|Cerebral blood supply and circle of Willis
cerebro
medula
higado
Sistema linfático|Lymphatic system
Anatomía de superficie|Surface anatomy
Anatomía radiológica|Radiological anatomy`],
['loco','basicas','#a8324a',`Aparato locomotor|Musculoskeletal system|Appareil locomoteur|Aparelho locomotor`,`Músculos del hombro y manguito rotador|Shoulder muscles and rotator cuff
deltoides
pectoral
trapecio
biceps
triceps
Músculos del antebrazo|Forearm muscles
Músculos de la mano|Muscles of the hand
Músculos de la espalda|Muscles of the back
recto
Diafragma|Diaphragm
gluteo
Músculos de la cadera y rotadores|Hip muscles and rotators
Aductores del muslo|Adductors of the thigh
cuadriceps
isquiotibiales
gemelos
Compartimentos de la pierna|Compartments of the leg
Músculos del pie y arcos plantares|Foot muscles and plantar arches
Músculos de la masticación|Muscles of mastication
Músculos de la expresión facial|Muscles of facial expression
Músculos del cuello|Neck muscles
ciatico
Biomecánica de la marcha|Biomechanics of gait`],
['cel','basicas','#7b4bd6',`Biología celular e histología|Cell biology & histology|Biologie cellulaire et histologie|Biologia celular e histologia`,`membrana
nucleo
mitocondria
ribosoma
reticulo
golgi
lisosoma
centriolo
Citoesqueleto|Cytoskeleton
Uniones celulares|Cell junctions
Señalización celular|Cell signaling
Ciclo celular|Cell cycle
Mitosis y meiosis|Mitosis and meiosis
Apoptosis y muerte celular|Apoptosis and cell death
Técnicas histológicas y microscopía|Histological techniques and microscopy
Tejido epitelial|Epithelial tissue
Tejido conectivo|Connective tissue
Cartílago|Cartilage
Tejido óseo y osificación|Bone tissue and ossification
Tejido muscular|Muscle tissue
Tejido nervioso|Nervous tissue
Sangre y hematopoyesis|Blood and hematopoiesis
Histología de la piel|Histology of the skin
Histología del aparato digestivo|Histology of the digestive tract
Histología del hígado y el páncreas|Histology of the liver and pancreas
Histología del riñón|Histology of the kidney
Histología del aparato respiratorio|Histology of the respiratory system
Histología de las glándulas endocrinas|Histology of the endocrine glands
Órganos linfoides|Lymphoid organs
Histología del aparato reproductor|Histology of the reproductive system`],
['embrio','basicas','#c2507a',`Embriología|Embryology|Embryologie|Embriologia`,`Gametogénesis|Gametogenesis
Fecundación|Fertilization
Primera semana: segmentación e implantación|First week: cleavage and implantation
Segunda semana: disco bilaminar|Second week: bilaminar disc
Gastrulación|Gastrulation
Neurulación|Neurulation
Plegamiento del embrión|Embryonic folding
Placenta y membranas fetales|Placenta and fetal membranes
Desarrollo del corazón|Development of the heart
Circulación fetal|Fetal circulation
Arcos faríngeos|Pharyngeal arches
Desarrollo de la cara y el paladar|Development of the face and palate
Desarrollo del aparato respiratorio|Development of the respiratory system
Desarrollo del tubo digestivo|Development of the gut
Desarrollo del aparato urogenital|Development of the urogenital system
Desarrollo del sistema nervioso|Development of the nervous system
Desarrollo de las extremidades|Limb development
Embarazo gemelar|Twinning
Teratógenos y malformaciones congénitas|Teratogens and congenital anomalies`],
['fisio','basicas','#2a6fdb',`Fisiología|Physiology|Physiologie|Fisiologia`,`Homeostasis|Homeostasis
Compartimentos de líquidos corporales|Body fluid compartments
Transporte de membrana|Membrane transport
axon
sinapsis
Contracción del músculo esquelético|Skeletal muscle contraction
Músculo liso|Smooth muscle
Sistema nervioso autónomo|Autonomic nervous system
Fisiología sensorial|Sensory physiology
Control motor y reflejos|Motor control and reflexes
ciclo_cardiaco
presion
Hemodinámica|Hemodynamics
Electrofisiología cardíaca|Cardiac electrophysiology
Regulación del gasto cardíaco|Regulation of cardiac output
Microcirculación y edema|Microcirculation and edema
Mecánica respiratoria|Respiratory mechanics
Intercambio gaseoso alveolar|Alveolar gas exchange
Transporte de oxígeno y CO2|Oxygen and CO2 transport
Control de la respiración|Control of breathing
Filtración glomerular|Glomerular filtration
Manejo renal del sodio y el agua|Renal handling of sodium and water
Equilibrio ácido-base|Acid-base balance
Regulación del potasio, calcio y fósforo|Potassium, calcium and phosphate regulation
Motilidad gastrointestinal|Gastrointestinal motility
Secreciones digestivas|Digestive secretions
Digestión y absorción|Digestion and absorption
Eje hipotálamo-hipófisis|Hypothalamic-pituitary axis
Fisiología del tiroides|Thyroid physiology
Fisiología suprarrenal|Adrenal physiology
Páncreas endocrino e insulina|Endocrine pancreas and insulin
Fisiología reproductiva|Reproductive physiology
Fisiología del ejercicio|Exercise physiology
Termorregulación|Thermoregulation
Fisiología del sueño|Sleep physiology`],
['bioq','basicas','#c47600',`Bioquímica|Biochemistry|Biochimie|Bioquímica`,`Aminoácidos y proteínas|Amino acids and proteins
Enzimas y cinética enzimática|Enzymes and kinetics
Bioenergética y ATP|Bioenergetics and ATP
glucolisis
Ciclo de Krebs|Krebs cycle
Cadena respiratoria y fosforilación oxidativa|Electron transport chain and oxidative phosphorylation
Gluconeogénesis|Gluconeogenesis
Metabolismo del glucógeno|Glycogen metabolism
Vía de las pentosas fosfato|Pentose phosphate pathway
Metabolismo de los lípidos|Lipid metabolism
Beta-oxidación de ácidos grasos|Fatty acid beta-oxidation
Cuerpos cetónicos|Ketone bodies
Colesterol y lipoproteínas|Cholesterol and lipoproteins
Metabolismo de aminoácidos y ciclo de la urea|Amino acid metabolism and urea cycle
Metabolismo de nucleótidos|Nucleotide metabolism
Hemo, bilirrubina y porfirias|Heme, bilirubin and porphyrias
Vitaminas|Vitamins
Minerales y oligoelementos|Minerals and trace elements
Integración metabólica: ayuno y saciedad|Metabolic integration: fed and fasting states
Errores congénitos del metabolismo|Inborn errors of metabolism
Mecanismos de acción hormonal|Mechanisms of hormone action
Estructura del ADN|DNA structure`],
['gen','basicas','#5b6ee1',`Genética y biología molecular|Genetics & molecular biology|Génétique et biologie moléculaire|Genética e biologia molecular`,`Replicación del ADN|DNA replication
Transcripción y procesamiento del ARN|Transcription and RNA processing
Traducción y código genético|Translation and the genetic code
Regulación de la expresión génica|Regulation of gene expression
Epigenética|Epigenetics
Mutaciones y reparación del ADN|Mutations and DNA repair
Herencia mendeliana|Mendelian inheritance
Herencia ligada al X|X-linked inheritance
Herencia mitocondrial|Mitochondrial inheritance
Herencia multifactorial|Multifactorial inheritance
Cromosomas y cariotipo|Chromosomes and karyotype
Aneuploidías: síndrome de Down y otras|Aneuploidies: Down syndrome and others
Síndromes de microdeleción|Microdeletion syndromes
Imprinting genómico|Genomic imprinting
Genética de poblaciones: Hardy-Weinberg|Population genetics: Hardy-Weinberg
Técnicas: PCR, secuenciación y microarrays|Techniques: PCR, sequencing and microarrays
Consejo genético|Genetic counseling
Farmacogenómica|Pharmacogenomics
Genética del cáncer|Cancer genetics
Terapia génica y CRISPR|Gene therapy and CRISPR`],
['micro','basicas','#1f8a5b',`Microbiología y parasitología|Microbiology & parasitology|Microbiologie et parasitologie|Microbiologia e parasitologia`,`Bacteriología general: estructura y crecimiento|General bacteriology: structure and growth
gram
pared
nucleoide
plasmido
flagelo
pili
staph
Estreptococos|Streptococci
Streptococcus pneumoniae|Streptococcus pneumoniae
Enterococcus|Enterococcus
Clostridium y Clostridioides difficile|Clostridium and Clostridioides difficile
Listeria y otros bacilos grampositivos|Listeria and other gram-positive rods
Neisseria|Neisseria
Escherichia coli|Escherichia coli
Enterobacterias|Enterobacterales
Pseudomonas y no fermentadores|Pseudomonas and non-fermenters
Haemophilus, Bordetella y Legionella|Haemophilus, Bordetella and Legionella
Espiroquetas: sífilis, Lyme y leptospirosis|Spirochetes: syphilis, Lyme and leptospirosis
Mycobacterium tuberculosis|Mycobacterium tuberculosis
Chlamydia, Rickettsia y Mycoplasma|Chlamydia, Rickettsia and Mycoplasma
Virología general|General virology
Virus herpes|Herpesviruses
Virus de las hepatitis|Hepatitis viruses
VIH|HIV
Virus respiratorios: gripe, VRS y SARS-CoV-2|Respiratory viruses: influenza, RSV and SARS-CoV-2
Arbovirus: dengue, zika y otros|Arboviruses: dengue, Zika and others
Micología: Candida, Aspergillus y otros hongos|Mycology: Candida, Aspergillus and other fungi
Protozoos|Protozoa
Malaria|Malaria
Helmintos|Helminths
Diagnóstico microbiológico|Microbiological diagnosis
Esterilización y desinfección|Sterilization and disinfection
Resistencia antimicrobiana|Antimicrobial resistance`],
['inmuno','basicas','#0e8fa3',`Inmunología|Immunology|Immunologie|Imunologia`,`Inmunidad innata|Innate immunity
inflamacion
Sistema del complemento|Complement system
Presentación antigénica y HLA|Antigen presentation and HLA
Linfocitos T|T lymphocytes
Linfocitos B|B lymphocytes
anticuerpos
Citocinas|Cytokines
Reacciones de hipersensibilidad|Hypersensitivity reactions
Tolerancia y autoinmunidad|Tolerance and autoimmunity
Inmunodeficiencias primarias|Primary immunodeficiencies
Inmunodeficiencias secundarias|Secondary immunodeficiencies
Inmunología de los trasplantes|Transplant immunology
Cómo funcionan las vacunas|How vaccines work
Inmunología tumoral e inmunoterapia|Tumor immunology and immunotherapy`],
['pato','basicas','#5a5f6b',`Anatomía patológica|Pathology|Anatomie pathologique|Anatomia patológica`,`Lesión y muerte celular|Cell injury and cell death
Adaptaciones celulares|Cellular adaptations
inflamacion
Reparación tisular y cicatrización|Tissue repair and wound healing
Trastornos hemodinámicos: edema, trombosis y embolia|Hemodynamic disorders: edema, thrombosis and embolism
Neoplasia benigna y maligna|Benign vs malignant neoplasia
Carcinogénesis|Carcinogenesis
Amiloidosis|Amyloidosis
Aterosclerosis|Atherosclerosis
Patología de las enfermedades genéticas|Pathology of genetic diseases
Patología ambiental y nutricional|Environmental and nutritional pathology
Citología y biopsia|Cytology and biopsy`],
['fisiopat','basicas','#6d4c41',`Fisiopatología y patología general|Pathophysiology|Physiopathologie|Fisiopatologia`,`Fiebre|Fever
Dolor|Pain
Shock|Shock
Edema|Edema
Disnea|Dyspnea
Insuficiencia respiratoria|Respiratory failure
Insuficiencia cardíaca|Heart failure
Síncope|Syncope
Anemia|Anemia
Ictericia|Jaundice
Trastornos del sodio|Sodium disorders
Trastornos del potasio|Potassium disorders
Acidosis y alcalosis|Acidosis and alkalosis
Insuficiencia renal|Kidney failure
Hemorragia digestiva|Gastrointestinal bleeding
Síndrome constitucional|Constitutional syndrome
Fallo multiorgánico|Multiple organ failure`],
['farma','basicas','#b3337a',`Farmacología|Pharmacology|Pharmacologie|Farmacologia`,`Farmacocinética (ADME)|Pharmacokinetics (ADME)
Farmacodinamia|Pharmacodynamics
Interacciones farmacológicas|Drug interactions
Reacciones adversas y farmacovigilancia|Adverse reactions and pharmacovigilance
Fármacos colinérgicos y anticolinérgicos|Cholinergic and anticholinergic drugs
Fármacos adrenérgicos|Adrenergic drugs
Antihipertensivos|Antihypertensives
Antiarrítmicos|Antiarrhythmics
Fármacos de la insuficiencia cardíaca|Heart failure drugs
Hipolipemiantes|Lipid-lowering drugs
Anticoagulantes|Anticoagulants
Antiagregantes y fibrinolíticos|Antiplatelets and fibrinolytics
Diuréticos|Diuretics
Broncodilatadores y antiasmáticos|Bronchodilators and asthma drugs
Antiulcerosos|Acid-suppressing drugs
Antiinflamatorios no esteroideos (AINE)|NSAIDs
Opioides|Opioids
Corticoides|Corticosteroids
Antidiabéticos|Antidiabetic drugs
Fármacos tiroideos|Thyroid drugs
betalactamicos
Otros antibióticos: macrólidos, aminoglucósidos, quinolonas|Other antibiotics: macrolides, aminoglycosides, quinolones
Antivirales|Antivirals
Antifúngicos y antiparasitarios|Antifungals and antiparasitics
Antineoplásicos|Antineoplastic drugs
Inmunosupresores y fármacos biológicos|Immunosuppressants and biologics
Antidepresivos|Antidepressants
Antipsicóticos|Antipsychotics
Ansiolíticos e hipnóticos|Anxiolytics and hypnotics
Antiepilépticos|Antiepileptic drugs
Anestésicos generales y locales|General and local anesthetics
Fármacos en el embarazo y la lactancia|Drugs in pregnancy and lactation
Fármacos en el anciano|Drugs in older adults`],
['biofis','basicas','#4a6fa5',`Biofísica y física médica|Biophysics & medical physics|Biophysique et physique médicale|Biofísica e física médica`,`Biomecánica|Biomechanics
Fluidos y hemodinámica|Fluids and hemodynamics
Bioelectricidad|Bioelectricity
Óptica del ojo|Optics of the eye
Acústica y audición|Acoustics and hearing
Radiaciones ionizantes y protección radiológica|Ionizing radiation and radiation protection
Principios de rayos X y TC|Principles of X-ray and CT
Principios de la ecografía|Principles of ultrasound
Principios de la resonancia magnética|Principles of MRI
Medicina nuclear|Nuclear medicine`],
['neuro','clinicas','#e07a1f',`Neurología y neurociencia|Neurology & neuroscience|Neurologie et neurosciences|Neurologia e neurociência`,`cerebro
medula
soma
dendritas
axon
mielina
sinapsis
plexo
ciatico
Exploración neurológica|Neurological examination
Ictus isquémico|Ischemic stroke
Hemorragia cerebral|Intracerebral hemorrhage
Epilepsia|Epilepsy
Cefaleas y migraña|Headache and migraine
Demencias y enfermedad de Alzheimer|Dementia and Alzheimer disease
Enfermedad de Parkinson|Parkinson disease
Esclerosis múltiple|Multiple sclerosis
Esclerosis lateral amiotrófica|Amyotrophic lateral sclerosis
Neuropatías periféricas|Peripheral neuropathies
Miastenia gravis|Myasthenia gravis
Síndrome de Guillain-Barré|Guillain-Barré syndrome
Traumatismo craneoencefálico|Traumatic brain injury
Tumores del sistema nervioso central|Central nervous system tumors
Coma y escala de Glasgow|Coma and the Glasgow Coma Scale
Vértigo|Vertigo
Trastornos del sueño|Sleep disorders`],
['semio','clinicas','#00897b',`Semiología y propedéutica clínica|Clinical skills & physical diagnosis|Sémiologie et propédeutique|Semiologia e propedêutica`,`Historia clínica|The medical history
Anamnesis y entrevista clínica|History taking and the clinical interview
Exploración física general|General physical examination
constantes
Exploración cardiovascular|Cardiovascular examination
Ruidos cardíacos y soplos|Heart sounds and murmurs
Exploración respiratoria|Respiratory examination
Ruidos respiratorios|Breath sounds
Exploración abdominal|Abdominal examination
Exploración osteoarticular|Musculoskeletal examination
Exploración de cabeza y cuello|Head and neck examination
Exploración de la mama|Breast examination
Exploración genital y rectal|Genital and rectal examination
Interpretación básica de la analítica|Basic interpretation of lab tests
Electrocardiograma básico|Basic ECG
Radiografía de tórax básica|Basic chest X-ray
Evaluaciones clínicas objetivas (ECOE/OSCE)|Objective structured clinical exams (OSCE)`],
['interna','clinicas','#37474f',`Medicina interna|Internal medicine|Médecine interne|Medicina interna`,`Enfoque del paciente pluripatológico|Approach to the multimorbid patient
Fiebre de origen desconocido|Fever of unknown origin
Síndrome constitucional|Constitutional syndrome
Enfermedades sistémicas autoinmunes|Systemic autoimmune diseases
Amiloidosis|Amyloidosis
Sarcoidosis|Sarcoidosis
Trastornos hidroelectrolíticos|Fluid and electrolyte disorders
Manejo del paciente hospitalizado|Management of the hospitalized patient`],
['cardio','clinicas','#9e1630',`Cardiología y vascular|Cardiology & vascular|Cardiologie et vasculaire|Cardiologia e vascular`,`corazon
ciclo_cardiaco
aorta
venas
presion
Electrocardiograma básico|Basic ECG
Hipertensión arterial|Arterial hypertension
Cardiopatía isquémica crónica|Chronic coronary syndrome
Síndrome coronario agudo|Acute coronary syndrome
Insuficiencia cardíaca|Heart failure
Fibrilación auricular|Atrial fibrillation
Otras arritmias y bloqueos|Other arrhythmias and heart blocks
Valvulopatías|Valvular heart disease
Endocarditis infecciosa|Infective endocarditis
Miocardiopatías|Cardiomyopathies
Miocarditis y pericarditis|Myocarditis and pericarditis
Cardiopatías congénitas|Congenital heart disease
Enfermedad arterial periférica|Peripheral artery disease
Aneurisma y disección de aorta|Aortic aneurysm and dissection
Trombosis venosa y embolia pulmonar|Venous thrombosis and pulmonary embolism
Dislipemias y riesgo cardiovascular|Dyslipidemia and cardiovascular risk
Síncope|Syncope`],
['neumo','clinicas','#e57373',`Neumología|Pulmonology|Pneumologie|Pneumologia`,`Pruebas de función respiratoria|Pulmonary function tests
Asma|Asthma
EPOC|COPD
Neumonía adquirida en la comunidad|Community-acquired pneumonia
Tuberculosis|Tuberculosis
Tromboembolia pulmonar|Pulmonary embolism
Derrame pleural|Pleural effusion
Neumotórax|Pneumothorax
Enfermedades pulmonares intersticiales|Interstitial lung diseases
Cáncer de pulmón|Lung cancer
Apnea obstructiva del sueño|Obstructive sleep apnea
Insuficiencia respiratoria|Respiratory failure
Hipertensión pulmonar|Pulmonary hypertension
Bronquiectasias|Bronchiectasis
Fibrosis quística|Cystic fibrosis
Sarcoidosis|Sarcoidosis`],
['dig','clinicas','#a0522d',`Aparato digestivo y hepatología|Gastroenterology & hepatology|Gastro-entérologie et hépatologie|Gastroenterologia e hepatologia`,`estomago
intestino
higado
Enfermedad por reflujo gastroesofágico|Gastroesophageal reflux disease
Úlcera péptica y Helicobacter pylori|Peptic ulcer and Helicobacter pylori
Hemorragia digestiva|Gastrointestinal bleeding
Diarrea aguda y crónica|Acute and chronic diarrhea
Enfermedad celíaca|Celiac disease
Enfermedad inflamatoria intestinal|Inflammatory bowel disease
Síndrome del intestino irritable|Irritable bowel syndrome
Diverticulitis|Diverticulitis
Cáncer colorrectal|Colorectal cancer
Cáncer de esófago y de estómago|Esophageal and gastric cancer
Hepatitis víricas|Viral hepatitis
Enfermedad hepática esteatósica (MASLD)|Steatotic liver disease (MASLD)
Cirrosis y sus complicaciones|Cirrhosis and its complications
Colelitiasis y colecistitis|Gallstones and cholecystitis
Pancreatitis aguda|Acute pancreatitis
Pancreatitis crónica|Chronic pancreatitis
Cáncer de páncreas|Pancreatic cancer`],
['nefro','clinicas','#8e3b46',`Nefrología|Nephrology|Néphrologie|Nefrologia`,`rinones
vejiga
Lesión renal aguda|Acute kidney injury
Enfermedad renal crónica|Chronic kidney disease
Síndrome nefrótico|Nephrotic syndrome
Síndrome nefrítico y glomerulonefritis|Nephritic syndrome and glomerulonephritis
Trastornos del sodio y del agua|Sodium and water disorders
Trastornos del potasio|Potassium disorders
Equilibrio ácido-base en la clínica|Clinical acid-base disorders
Litiasis renal|Kidney stones
Infección urinaria|Urinary tract infection
Poliquistosis renal|Polycystic kidney disease
Nefropatía diabética|Diabetic kidney disease
Diálisis y trasplante renal|Dialysis and kidney transplantation`],
['endo','clinicas','#f39c12',`Endocrinología y nutrición|Endocrinology & nutrition|Endocrinologie et nutrition|Endocrinologia e nutrição`,`Diabetes mellitus tipo 1|Type 1 diabetes
Diabetes mellitus tipo 2|Type 2 diabetes
Complicaciones agudas de la diabetes|Acute complications of diabetes
Complicaciones crónicas de la diabetes|Chronic complications of diabetes
Hipoglucemia|Hypoglycemia
Obesidad|Obesity
Hipotiroidismo|Hypothyroidism
Hipertiroidismo|Hyperthyroidism
Nódulo tiroideo y cáncer de tiroides|Thyroid nodule and thyroid cancer
Tumores hipofisarios e hiperprolactinemia|Pituitary tumors and hyperprolactinemia
Diabetes insípida y SIADH|Diabetes insipidus and SIADH
Síndrome de Cushing|Cushing syndrome
Insuficiencia suprarrenal|Adrenal insufficiency
Hiperaldosteronismo primario|Primary hyperaldosteronism
Feocromocitoma|Pheochromocytoma
Hiperparatiroidismo y trastornos del calcio|Hyperparathyroidism and calcium disorders
Osteoporosis|Osteoporosis
Neoplasias endocrinas múltiples|Multiple endocrine neoplasia
Nutrición clínica y malnutrición|Clinical nutrition and malnutrition`],
['hemato','clinicas','#c62828',`Hematología|Hematology|Hématologie|Hematologia`,`Hematopoyesis|Hematopoiesis
Anemias: clasificación y estudio|Anemias: classification and workup
Anemia ferropénica|Iron deficiency anemia
Anemias megaloblásticas|Megaloblastic anemias
Anemias hemolíticas|Hemolytic anemias
Talasemias y anemia falciforme|Thalassemias and sickle cell disease
Leucemias agudas|Acute leukemias
Leucemias crónicas|Chronic leukemias
Linfomas|Lymphomas
Mieloma múltiple|Multiple myeloma
Neoplasias mieloproliferativas|Myeloproliferative neoplasms
Síndromes mielodisplásicos|Myelodysplastic syndromes
Hemostasia y coagulación|Hemostasis and coagulation
Trombocitopenias|Thrombocytopenias
Hemofilia y enfermedad de von Willebrand|Hemophilia and von Willebrand disease
Trombofilias|Thrombophilias
Transfusión de hemoderivados|Blood transfusion
Anticoagulación en la práctica|Anticoagulation in practice`],
['onco','clinicas','#6a1b9a',`Oncología|Oncology|Oncologie|Oncologia`,`Biología del cáncer|Cancer biology
Estadificación TNM|TNM staging
Cribado del cáncer|Cancer screening
Principios de la quimioterapia|Principles of chemotherapy
Inmunoterapia del cáncer|Cancer immunotherapy
Terapias dirigidas|Targeted therapies
Radioterapia|Radiotherapy
Urgencias oncológicas|Oncologic emergencies
Cáncer de mama|Breast cancer
Cáncer de pulmón|Lung cancer
Cáncer colorrectal|Colorectal cancer
Cáncer de próstata|Prostate cancer
Tumores de cabeza y cuello|Head and neck cancers
Melanoma|Melanoma
Síndromes paraneoplásicos|Paraneoplastic syndromes
Cuidados paliativos y control de síntomas|Palliative care and symptom control`],
['infecc','clinicas','#2e7d32',`Enfermedades infecciosas|Infectious diseases|Maladies infectieuses|Doenças infecciosas`,`Sepsis y shock séptico|Sepsis and septic shock
Uso racional de antibióticos|Antimicrobial stewardship
betalactamicos
Meningitis y encefalitis|Meningitis and encephalitis
Endocarditis infecciosa|Infective endocarditis
Infecciones de piel y partes blandas|Skin and soft tissue infections
Osteomielitis y artritis séptica|Osteomyelitis and septic arthritis
Infecciones de transmisión sexual|Sexually transmitted infections
VIH: clínica y tratamiento|HIV: clinical care and treatment
Infecciones en el inmunodeprimido|Infections in the immunocompromised host
Infecciones relacionadas con la asistencia sanitaria|Healthcare-associated infections
Fiebre en el viajero y medicina tropical|Fever in the traveler and tropical medicine
Tuberculosis|Tuberculosis
Malaria|Malaria`],
['reuma','clinicas','#00838f',`Reumatología|Rheumatology|Rhumatologie|Reumatologia`,`Artritis reumatoide|Rheumatoid arthritis
Artrosis|Osteoarthritis
Lupus eritematoso sistémico|Systemic lupus erythematosus
Espondiloartritis|Spondyloarthritis
Gota y condrocalcinosis|Gout and pseudogout
Vasculitis|Vasculitis
Esclerosis sistémica|Systemic sclerosis
Síndrome de Sjögren|Sjögren syndrome
Polimialgia reumática y arteritis de células gigantes|Polymyalgia rheumatica and giant cell arteritis
Miopatías inflamatorias|Inflammatory myopathies
Fibromialgia|Fibromyalgia
Artritis séptica|Septic arthritis`],
['derma','clinicas','#d4a373',`Dermatología|Dermatology|Dermatologie|Dermatologia`,`Lesiones elementales de la piel|Primary and secondary skin lesions
Dermatitis atópica|Atopic dermatitis
Psoriasis|Psoriasis
Acné|Acne
Urticaria y angioedema|Urticaria and angioedema
Infecciones cutáneas bacterianas|Bacterial skin infections
Infecciones cutáneas víricas|Viral skin infections
Micosis cutáneas|Cutaneous fungal infections
Melanoma|Melanoma
Carcinoma basocelular y espinocelular|Basal and squamous cell carcinoma
Enfermedades ampollosas autoinmunes|Autoimmune blistering diseases
Toxicodermias|Drug eruptions
Alopecias|Alopecia
Prevención de úlceras por presión|Pressure ulcer prevention`],
['oftalmo','clinicas','#1565c0',`Oftalmología|Ophthalmology|Ophtalmologie|Oftalmologia`,`Anatomía y fisiología del ojo|Anatomy and physiology of the eye
Exploración oftalmológica|Eye examination
Ojo rojo|Red eye
Conjuntivitis|Conjunctivitis
Glaucoma|Glaucoma
Cataratas|Cataracts
Retinopatía diabética|Diabetic retinopathy
Degeneración macular asociada a la edad|Age-related macular degeneration
Desprendimiento de retina|Retinal detachment
Uveítis|Uveitis
Errores refractivos|Refractive errors
Neuroftalmología|Neuro-ophthalmology
Traumatismos oculares|Eye trauma`],
['orl','clinicas','#0277bd',`Otorrinolaringología|Otolaryngology (ENT)|Oto-rhino-laryngologie|Otorrinolaringologia`,`Otitis externa y media|Otitis externa and media
Hipoacusia|Hearing loss
Vértigo periférico|Peripheral vertigo
Rinosinusitis|Rhinosinusitis
Epistaxis|Epistaxis
Faringoamigdalitis|Pharyngotonsillitis
Disfonía|Dysphonia
Cáncer de laringe|Laryngeal cancer
Parálisis facial periférica|Peripheral facial palsy
Apnea obstructiva del sueño|Obstructive sleep apnea`],
['psiq','clinicas','#7e57c2',`Psiquiatría|Psychiatry|Psychiatrie|Psiquiatria`,`Entrevista psiquiátrica y examen del estado mental|Psychiatric interview and mental status exam
Depresión|Depression
Trastorno bipolar|Bipolar disorder
Trastornos de ansiedad|Anxiety disorders
Trastorno obsesivo-compulsivo|Obsessive-compulsive disorder
Trastorno de estrés postraumático|Post-traumatic stress disorder
Esquizofrenia y otras psicosis|Schizophrenia and other psychoses
Trastornos de la conducta alimentaria|Eating disorders
Trastornos por uso de sustancias|Substance use disorders
Trastornos de la personalidad|Personality disorders
Evaluación del riesgo suicida|Suicide risk assessment
TDAH|ADHD
Trastornos del espectro autista|Autism spectrum disorder
Delirium|Delirium
Urgencias psiquiátricas|Psychiatric emergencies`],
['pedia','clinicas','#f06292',`Pediatría|Pediatrics|Pédiatrie|Pediatria`,`El recién nacido normal|The normal newborn
Reanimación neonatal|Neonatal resuscitation
Ictericia neonatal|Neonatal jaundice
Crecimiento y desarrollo|Growth and development
Calendario de vacunación infantil|Childhood immunization schedule
Lactancia y alimentación infantil|Breastfeeding and infant nutrition
Fiebre en el niño|Fever in children
Bronquiolitis|Bronchiolitis
Asma infantil|Childhood asthma
Enfermedades exantemáticas|Exanthematous diseases
Gastroenteritis y deshidratación|Gastroenteritis and dehydration
Cardiopatías congénitas|Congenital heart disease
Detección del maltrato infantil|Recognizing child abuse
Muerte súbita del lactante|Sudden infant death syndrome
Medicina del adolescente|Adolescent medicine
Errores congénitos del metabolismo|Inborn errors of metabolism`],
['gineco','clinicas','#ad1457',`Ginecología y obstetricia|Obstetrics & gynecology|Gynécologie et obstétrique|Ginecologia e obstetrícia`,`Ciclo menstrual|The menstrual cycle
Anticoncepción|Contraception
Embarazo normal y control prenatal|Normal pregnancy and prenatal care
Diagnóstico prenatal|Prenatal diagnosis
Parto normal|Normal labor and delivery
Hemorragias del embarazo|Bleeding in pregnancy
Preeclampsia|Preeclampsia
Diabetes gestacional|Gestational diabetes
Embarazo ectópico|Ectopic pregnancy
Puerperio|The postpartum period
Amenorrea|Amenorrhea
Síndrome de ovario poliquístico|Polycystic ovary syndrome
Endometriosis|Endometriosis
Menopausia|Menopause
Cáncer de cérvix y VPH|Cervical cancer and HPV
Cáncer de mama|Breast cancer
Cáncer de endometrio y de ovario|Endometrial and ovarian cancer
Infecciones ginecológicas|Gynecologic infections`],
['ciru','clinicas','#455a64',`Cirugía general|General surgery|Chirurgie générale|Cirurgia geral`,`Preoperatorio y riesgo quirúrgico|Preoperative assessment and surgical risk
Abdomen agudo|Acute abdomen
Apendicitis aguda|Acute appendicitis
Hernias de la pared abdominal|Abdominal wall hernias
Obstrucción intestinal|Bowel obstruction
Colelitiasis y colecistitis|Gallstones and cholecystitis
Pancreatitis aguda|Acute pancreatitis
Patología anorrectal|Anorectal disorders
Valoración del politraumatizado (ATLS)|Trauma assessment (ATLS)
Quemaduras|Burns
Heridas y suturas|Wounds and suturing
Infección del sitio quirúrgico|Surgical site infection
Postoperatorio y complicaciones|Postoperative care and complications
Cirugía mínimamente invasiva|Minimally invasive surgery
Patología de la mama|Breast disease`],
['trauma','clinicas','#795548',`Traumatología y ortopedia|Orthopedics & trauma|Orthopédie et traumatologie|Ortopedia e traumatologia`,`Fracturas: principios generales|Fractures: general principles
Consolidación ósea|Bone healing
Luxaciones|Dislocations
Fractura de cadera|Hip fracture
Lesiones de rodilla: meniscos y ligamentos|Knee injuries: menisci and ligaments
Hombro doloroso|Shoulder pain
Lumbalgia|Low back pain
Escoliosis|Scoliosis
Ortopedia infantil|Pediatric orthopedics
Tumores óseos|Bone tumors
Síndrome compartimental|Compartment syndrome
Osteomielitis y artritis séptica|Osteomyelitis and septic arthritis
femur
humero
tibia_perone`],
['uro','clinicas','#ef6c00',`Urología|Urology|Urologie|Urologia`,`Hiperplasia benigna de próstata|Benign prostatic hyperplasia
Cáncer de próstata|Prostate cancer
Cáncer de vejiga|Bladder cancer
Cáncer renal|Kidney cancer
Cáncer de testículo|Testicular cancer
Escroto agudo y torsión testicular|Acute scrotum and testicular torsion
Litiasis renal|Kidney stones
Infección urinaria|Urinary tract infection
Incontinencia urinaria|Urinary incontinence
Disfunción eréctil|Erectile dysfunction`],
['aneste','clinicas','#546e7a',`Anestesiología y reanimación|Anesthesiology & critical care|Anesthésie-réanimation|Anestesiologia e cuidados intensivos`,`Valoración preanestésica (ASA)|Preanesthetic assessment (ASA)
Manejo de la vía aérea|Airway management
Anestesia general|General anesthesia
Anestesia regional|Regional anesthesia
Dolor postoperatorio|Postoperative pain
Soporte vital básico|Basic life support
Soporte vital avanzado|Advanced life support
Shock|Shock
Ventilación mecánica: principios|Mechanical ventilation: principles
Sedación y analgesia en el paciente crítico|Sedation and analgesia in critical care
Fluidoterapia|Fluid therapy`],
['urgen','clinicas','#e53935',`Urgencias y emergencias|Emergency medicine|Médecine d’urgence|Medicina de urgência`,`Triaje|Triage
Evaluación ABCDE|ABCDE assessment
Dolor torácico|Chest pain
Disnea aguda|Acute dyspnea
Síncope|Syncope
Anafilaxia|Anaphylaxis
Intoxicaciones|Poisoning
Crisis hipertensiva|Hypertensive crisis
Cetoacidosis diabética|Diabetic ketoacidosis
Código ictus|Stroke code
Paciente politraumatizado|Major trauma patient
Paciente quemado|Burn patient
Hipotermia y golpe de calor|Hypothermia and heat stroke`],
['geria','clinicas','#8d6e63',`Geriatría|Geriatrics|Gériatrie|Geriatria`,`Valoración geriátrica integral|Comprehensive geriatric assessment
Fragilidad|Frailty
Caídas|Falls
Polifarmacia y deprescripción|Polypharmacy and deprescribing
Delirium|Delirium
Demencias y enfermedad de Alzheimer|Dementia and Alzheimer disease
Incontinencia urinaria|Urinary incontinence
Prevención de úlceras por presión|Pressure ulcer prevention
Sarcopenia|Sarcopenia`],
['radio','clinicas','#607d8b',`Radiología|Radiology|Radiologie|Radiologia`,`Principios de la imagen médica|Principles of medical imaging
Radiografía de tórax básica|Basic chest X-ray
Radiografía de abdomen|Abdominal X-ray
Tomografía computarizada: indicaciones|CT: indications
Resonancia magnética: indicaciones|MRI: indications
Ecografía a pie de cama (POCUS)|Point-of-care ultrasound (POCUS)
Contrastes y seguridad|Contrast agents and safety
Radiología intervencionista|Interventional radiology
Medicina nuclear y PET|Nuclear medicine and PET`],
['mfyc','salud','#43a047',`Medicina de familia|Family medicine|Médecine générale|Medicina de família`,`Prevención y promoción de la salud|Prevention and health promotion
Actividades preventivas por edad|Preventive services by age
Riesgo cardiovascular|Cardiovascular risk
Tabaquismo|Tobacco use
Consumo de alcohol|Alcohol use
Atención a las enfermedades crónicas|Chronic disease management
Atención domiciliaria|Home care
Medicina basada en la evidencia en atención primaria|Evidence-based primary care`],
['salpub','salud','#00796b',`Medicina preventiva y salud pública|Preventive medicine & public health|Médecine préventive et santé publique|Medicina preventiva e saúde pública`,`Concepto de salud y determinantes|Health and its determinants
Determinantes sociales de la salud|Social determinants of health
Vigilancia epidemiológica|Epidemiological surveillance
Estudio de brotes|Outbreak investigation
Vacunación en adultos|Adult vaccination
Enfermedades de declaración obligatoria|Notifiable diseases
Sistemas sanitarios del mundo y la OMS|Health systems around the world and the WHO
Salud global|Global health
Salud ambiental y laboral|Environmental and occupational health
Economía de la salud|Health economics`],
['epi','salud','#3949ab',`Epidemiología y medicina basada en la evidencia|Epidemiology & evidence-based medicine|Épidémiologie et médecine fondée sur les preuves|Epidemiologia e medicina baseada em evidências`,`Medidas de frecuencia: incidencia y prevalencia|Measures of frequency: incidence and prevalence
Medidas de asociación: RR, OR y NNT|Measures of association: RR, OR and NNT
Estudios observacionales|Observational studies
Ensayos clínicos|Clinical trials
Revisiones sistemáticas y metaanálisis|Systematic reviews and meta-analysis
Sesgos y factores de confusión|Bias and confounding
Causalidad|Causality
Cribado|Screening
Niveles de evidencia y GRADE|Levels of evidence and GRADE
Lectura crítica de artículos|Critical appraisal of papers`],
['bioest','salud','#5c6bc0',`Bioestadística|Biostatistics|Biostatistique|Bioestatística`,`Tipos de variables|Types of variables
Estadística descriptiva|Descriptive statistics
Probabilidad|Probability
Distribución normal|Normal distribution
Intervalos de confianza y valor p|Confidence intervals and p-values
Contraste de hipótesis|Hypothesis testing
Error alfa, error beta y potencia|Type I and II errors and power
Pruebas paramétricas y no paramétricas|Parametric and non-parametric tests
Correlación y regresión|Correlation and regression
Análisis de supervivencia|Survival analysis
Sensibilidad, especificidad y valores predictivos|Sensitivity, specificity and predictive values
Curvas ROC|ROC curves
Cálculo del tamaño muestral|Sample size calculation`],
['psico','salud','#9575cd',`Psicología médica y ciencias de la conducta|Behavioral science & medical psychology|Psychologie médicale|Psicologia médica`,`Desarrollo psicológico a lo largo de la vida|Psychological development across the lifespan
Personalidad|Personality
Aprendizaje y memoria|Learning and memory
Emoción y estrés|Emotion and stress
Relación médico-paciente|The doctor-patient relationship
Comunicación clínica|Clinical communication
Comunicación de malas noticias|Breaking bad news
Adherencia terapéutica|Treatment adherence
Duelo|Grief
Sexualidad humana|Human sexuality
Bienestar y burnout en profesionales sanitarios|Wellbeing and burnout in health professionals`],
['etica','salud','#78909c',`Bioética y profesionalismo|Bioethics & professionalism|Bioéthique et professionnalisme|Bioética e profissionalismo`,`Principios de la bioética|Principles of bioethics
Consentimiento informado|Informed consent
Confidencialidad y secreto profesional|Confidentiality
Autonomía y capacidad|Autonomy and decision-making capacity
Final de la vida y cuidados paliativos|End of life and palliative care
Adecuación del esfuerzo terapéutico|Limiting life-sustaining treatment
Eutanasia y suicidio asistido: legislación por países|Euthanasia and assisted dying: laws by country
Donación y trasplante de órganos|Organ donation and transplantation
Ética de la investigación|Research ethics
Conflictos de interés|Conflicts of interest
Error médico y seguridad del paciente|Medical error and patient safety`],
['legal','salud','#616161',`Medicina legal y forense|Legal & forensic medicine|Médecine légale|Medicina legal e forense`,`Responsabilidad profesional sanitaria|Medical liability
Documentos médico-legales|Medicolegal documents
Muerte y fenómenos cadavéricos|Death and postmortem changes
La autopsia|The autopsy
Lesiones y su valoración|Injuries and their assessment
Violencia de género y maltrato|Intimate partner violence and abuse
Toxicología forense|Forensic toxicology
Legislación sanitaria según el país|Health law by country`],
['hist','salud','#8d8d5a',`Historia de la medicina|History of medicine|Histoire de la médecine|História da medicina`,`Medicina antigua: Hipócrates y Galeno|Ancient medicine: Hippocrates and Galen
Medicina medieval y árabe|Medieval and Arabic medicine
Vesalio y la anatomía moderna|Vesalius and modern anatomy
Harvey y la circulación de la sangre|Harvey and the circulation of the blood
Teoría microbiana: Pasteur y Koch|Germ theory: Pasteur and Koch
Anestesia y antisepsia|Anesthesia and antisepsis
El descubrimiento de los antibióticos|The discovery of antibiotics
De Jenner a las vacunas de ARNm|From Jenner to mRNA vaccines
Santiago Ramón y Cajal y la neurona|Santiago Ramón y Cajal and the neuron
La medicina de los siglos XX y XXI|Medicine in the 20th and 21st centuries`],
['enf','otras','#2f7d8a',`Enfermería|Nursing|Soins infirmiers|Enfermagem`,`constantes
Escala de Glasgow|Glasgow Coma Scale
Prevención de úlceras por presión|Pressure ulcer prevention
Administración segura de medicación|Safe medication administration
Proceso enfermero y diagnósticos NANDA|Nursing process and NANDA diagnoses
Higiene de manos y precauciones|Hand hygiene and infection precautions
Canalización venosa periférica|Peripheral IV cannulation
Sondaje vesical|Urinary catheterization
Cuidados de heridas|Wound care
Balance hídrico|Fluid balance monitoring`]
];
