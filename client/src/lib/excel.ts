import * as XLSX from 'xlsx';

export const exportToExcel = (data: any[], filename: string = 'data-export') => {
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(data);
  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
  XLSX.writeFile(wb, `${filename}.xlsx`);
};

// Data provided by user
const MOCK_CLAIMS = [
  {
    ref: "Ref-20251120-1",
    matricule: 44910,
    processus: "Naissance",
    detailsReclamation: "le prénom de mon fils est erroné au lieu de Majid bien lire Majd",
    dateReclamation: "2025-11-20T09:33:44.619Z"
  },
  {
    ref: "Ref-20251120-2",
    matricule: 28996,
    processus: "Permission de détente",
    detailsReclamation: "MANQUE NOM VILLE DE ZAGORA SUR CHAMP ADRESSE",
    dateReclamation: "2025-11-20T11:10:37.628Z"
  },
  {
    ref: "Ref-20251120-3",
    matricule: 65999,
    processus: "Autre",
    detailsReclamation: "المرجو تصحيح  الاسم العائلي من \"اقراو\" الى \"اقروا\".  وشكرا",
    dateReclamation: "2025-11-20T13:51:44.608Z"
  },
  {
    ref: "Ref-20251121-1",
    matricule: 39116,
    processus: "Mutation sociale",
    detailsReclamation: "jai un peoble",
    dateReclamation: "2025-11-21T10:35:43.279Z"
  },
  {
    ref: "Ref-20251121-4",
    matricule: 22394,
    processus: "Naissance",
    detailsReclamation: "Soulaf est une fille et non pas un garçon",
    dateReclamation: "2025-11-21T14:31:17.560Z"
  },
  {
    ref: "Ref-20251121-6",
    matricule: 47052,
    processus: "Permission de détente",
    detailsReclamation: "Lors de l'insertion de l'adresse 1 pour la première tranche, l'accès à l'adresse de la permission 2° Tranche  n'est plus autorisé. Donc un Bug à corriger.",
    dateReclamation: "2025-11-21T20:37:56.357Z"
  },
  {
    ref: "Ref-20251124-1",
    matricule: 17081,
    processus: "Autre",
    detailsReclamation: "-le nom de l'epouse est SAMIA  au lieu de Samira.\n-mon prenom en arabe est صلح الدين  au lieu de صلاح الدين.",
    dateReclamation: "2025-11-24T08:29:59.316Z"
  },
  {
    ref: "Ref-20251124-2",
    matricule: 69257,
    processus: "Naissance",
    detailsReclamation: "LE NOM EN ARABE  العولي   AU LIEU DE  العلولي",
    dateReclamation: "2025-11-24T08:37:37.080Z"
  },
  {
    ref: "Ref-20251124-3",
    matricule: 66251,
    processus: "Mariage",
    detailsReclamation: "promo 68   ",
    dateReclamation: "2025-11-24T12:34:03.594Z"
  },
  {
    ref: "Ref-20251124-4",
    matricule: 22386,
    processus: "Autre",
    detailsReclamation: "La date de naissance de ma fille Marwa est le 23.09.2010 au lieu de 23.11.2025\n\nla province du lieu de naissance de mon épouse est Taounate au lieu de Taza",
    dateReclamation: "2025-11-24T14:06:36.029Z"
  },
  {
    ref: "Ref-20251124-5",
    matricule: 18589,
    processus: "Mariage",
    detailsReclamation: "J'ai l'honneur de demande de corriger le lieu de naissance de mon épouse, lequel doit être la ville d'El Jadida au lieu de la ville de Taroudant",
    dateReclamation: "2025-11-24T14:49:41.627Z"
  },
  {
    ref: "Ref-20251125-1",
    matricule: 20829,
    processus: "Mariage",
    detailsReclamation: "situation actuelle de famille est marie 02 enfants depuis 2009",
    dateReclamation: "2025-11-25T11:47:19.166Z"
  },
  {
    ref: "Ref-20251125-2",
    matricule: 25746,
    processus: "Autre",
    detailsReclamation: "il y'a une erreur  sur le non de famille de  mon épouse:\nau lieu de \nEL AAZI \nLire\nEL ATRI",
    dateReclamation: "2025-11-25T11:59:06.870Z"
  },
  {
    ref: "Ref-20251125-3",
    matricule: 64669,
    processus: "Autre",
    detailsReclamation: "je suis element de la bt sidi kacem non plus de dar bouazza ",
    dateReclamation: "2025-11-25T12:16:04.077Z"
  },
  {
    ref: "Ref-20251125-4",
    matricule: 37660,
    processus: "Naissance",
    detailsReclamation: "Merci de courriger le lieu de naissance me concernant, au lieu de mettre ER-RISSANI, mettez-vous ERRACHIDIA.",
    dateReclamation: "2025-11-25T12:38:00.280Z"
  }
];

export const generateMockData = () => {
  return MOCK_CLAIMS.map(claim => ({
    id: claim.ref,
    ref: claim.ref,
    matricule: claim.matricule,
    processus: claim.processus,
    detailsReclamation: claim.detailsReclamation,
    dateReclamation: new Date(claim.dateReclamation).toLocaleDateString()
  }));
};
