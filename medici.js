// Unica fonte dell’équipe: inserire soltanto fotografie e profili verificati.
const equipe = [
  {
    id: 'camilla-de-vitis',
    nome: 'Dott.ssa Camilla De Vitis',
    specializzazione: 'Allergologa e immunologa',
    specializzazionePrenota: 'ALLERGOLOGIA e IMMUNOLOGIA',
    immagine: 'assets/dottssa_camilla_de_vitis.png',
    categoria: 'medico',
    profiloUrl: null,
    paroleChiave: ['allergologia', 'immunologia'],
    descrizione: [
      'Il nostro poliambulatorio nasce per offrire un’esperienza di cura completa, moderna e vicina alle persone.',
      'Crediamo in una medicina capace di evolvere, senza perdere il valore dell’ascolto, della competenza e del rapporto umano. Per questo riuniamo professionalità diverse che collaborano con un obiettivo comune: prendersi cura di ogni persona in modo coordinato e consapevole.',
      'Competenza, tecnologia e attenzione alla persona si incontrano per dare forma a un nuovo modo di vivere la salute.'
    ],
    prestazioni: [
      'Prima visita allergologica',
      'Visita allergologica di controllo',
      'Prima visita immunologica',
      'Visita immunologica di controllo',
      'Visita allergologica pediatrica',
      'Visita per allergie respiratorie',
      'Visita per allergie alimentari',
      'Visita per allergie farmacologiche',
      'Visita per allergie a veleno di imenotteri (api, vespe e calabroni)',
      'Visita per dermatite atopica ed eczema allergico',
      'Visita per orticaria e angioedema',
      'Visita per sospetta anafilassi',
      'Visita per sospetta immunodeficienza'
    ]
  },
  {"id": "francesco-rizzo", "nome": "Dott. Francesco Rizzo", "specializzazione": "Cardiologo", "specializzazionePrenota": "CARDIOLOGIA", "immagine": "assets/dott_francesco_rizzo.png", "categoria": "medico", "profiloUrl": null, "paroleChiave": ["cardiologia"]},
  {"id": "sergio-vescovi", "nome": "Dott. Sergio Vescovi", "specializzazione": "Anestesista", "specializzazionePrenota": "MEDICINA del DOLORE", "immagine": "assets/dott_sergio_vescovi.png", "categoria": "medico", "profiloUrl": null, "paroleChiave": ["anestesia"]},
  {"id": "antonella-bray", "nome": "Dott.ssa Antonella Bray", "specializzazione": "Ecografista", "specializzazionePrenota": "MEDICINA INTERNA ed ECOGRAFIA", "immagine": "assets/dottssa_antonella_bray.png", "categoria": "medico", "profiloUrl": null, "paroleChiave": ["ecografia"]},
  {"id": "marco-morante", "nome": "Dott. Marco Morante", "specializzazione": "Dermatologo", "specializzazionePrenota": "DERMATOLOGIA", "immagine": "assets/dott_marco_morante.png", "categoria": "medico", "profiloUrl": null, "paroleChiave": ["dermatologia"]},
  {"id": "laura-crispino", "nome": "Dott.ssa Laura Crispino", "specializzazione": "Endocrinologa e diabetologa", "specializzazionePrenota": "ENDOCRINOLOGIA e DIABETOLOGIA", "immagine": "assets/dottssa_laura_crispino.png", "categoria": "medico", "profiloUrl": null, "paroleChiave": ["endocrinologia", "diabetologia", "diabete"]},
  {"id": "vito-de-giuseppe", "nome": "Dott. Vito De Giuseppe", "specializzazione": "Ortopedico", "specializzazionePrenota": "ORTOPEDIA", "immagine": "assets/dott_vito_de_giuseppe.png", "categoria": "medico", "profiloUrl": null, "paroleChiave": ["ortopedia"]},
  {"id": "giorgia-lerario", "nome": "Dott.ssa Giorgia Lerario", "specializzazione": "Otorinolaringoiatra", "specializzazionePrenota": "OTORINOLARINGOIATRIA", "immagine": "assets/dottssa_giorgia_lerario.png", "categoria": "medico", "profiloUrl": null, "paroleChiave": ["otorino", "otorinolaringoiatria"]},
  //{"id": "stefania-leone", "nome": "Dott.ssa Stefania Leone", "specializzazione": "Biologa Nutrizionista", "immagine": "assets/dottssa_stefania_leone.png", "categoria": "medico", "profiloUrl": null, "paroleChiave": ["nutrizione", "biologa"]},
  {"id": "roberto-lupinacci", "nome": "Dott. Roberto Lupinacci", "specializzazione": "Reumatologo", "specializzazionePrenota": "REUMATOLOGIA", "immagine": "assets/dott_roberto_lupinacci.png", "categoria": "medico", "profiloUrl": null, "paroleChiave": ["reumatologia"]},
  {"id": "riccardo-predicatore", "nome": "Riccardo Predicatore", "specializzazione": "Amministrazione", "immagine": "assets/riccardo_predicatore.png", "categoria": "amministrazione", "profiloUrl": null, "paroleChiave": []},
  {"id": "erminia-de-vitis", "nome": "Dott.ssa Erminia De Vitis", "specializzazione": "Amministrazione", "immagine": "assets/dottssa_erminia_de_vitis.png", "categoria": "amministrazione", "profiloUrl": null, "paroleChiave": []}
];
