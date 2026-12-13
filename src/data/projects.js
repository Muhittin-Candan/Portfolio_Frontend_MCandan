import twoStageInvoiceImage from "../Bilder/2 Stufen_neu.jpeg"

const projectsData = {
  de: [
    {
      id: 7,
      title: "Zweistufige Rechnungsauswertung",
      description: "Die PDF-Rechnungen werden in zwei Stufen ausgewertet: Zunächst verarbeitet ein lokal ausgeführtes Python-Skript die Dokumente. Anschließend analysiert die Gemini-KI die PDFs über eine API.",
      image: twoStageInvoiceImage,
      tags: ["Python", "Gemini API", "PDF", "Automatisierung"],
      github: "https://github.com/Muhittin-Candan/gemini-pdf-invoice-analyzer/tree/main"
    },
    {
      id: 1,
      title: "PDF-Rechnungen-Werte-Extrahieren",
      description: "Liest PDF Mietwagen Fahrten Rechnungen/Quittungen aus und extrahiert die Werte in eine CSV Datei",
      image: "/Bilder/projekt1.png",
      tags: ["Python", "pdfplumber"],
      github: "https://github.com/Muhittin-Candan/PDF-Rechnungen-Werte-Extrahieren-"
    },
    {
      id: 1.5,
      title: "Meine About Me Webseite",
      description: "Das ist der Code für diese Webseite",
      tags: ["GitHub Copilot Agent", "Amazon Q Developer", "React (JSX)", "JavaScript", "CSS", "HTML"],
      icon: "code",
      github: "https://github.com/Muhittin-Candan/Portfolio_Frontend_MCandan"
    },
    {
      id: 2,
      title: "Rechnungen archivieren/verzippen",
      description: "Das Script liest die PDF Rechnungen nach bestimmten Schlüsselwörtern aus und verzippt/archiviert diese dann",
      tags: ["Python", "PyPDF2", "zipfile"],
      icon: "zip",
      github: "https://github.com/Muhittin-Candan/Rechnugen-archivieren-verzippen-"
    },
    {
      id: 3,
      title: "Helligkeitsregelung-Fernbedienung-Arduino",
      description: "Noch mehr interessante Projekte, die deine Fähigkeiten zeigen.",
      image: "/Bilder/projekt 3.png",
      tags: ["Arduino"],
      github: "https://github.com/Muhittin-Candan/Helligkeitsregelung-Fernbedienung-Arduino"
    },
    {
      id: 4,
      title: "Ampelsteuerung-Mikrocontroller-Arduino",
      description: "Ampelsteuerung mittels Arduino Board umgesetzt",
      icon: "arduino",
      tags: ["Arduino"],
      github: "https://github.com/Muhittin-Candan/Ampelsteuerung-Mikrocontroller-Arduino"
    },
    {
      id: 5,
      title: "Gewächshaus mittels Siemens SPS SIMATIC umgesetzt",
      description: "Gewächshaus-Steuerung mittels Siemens SPS SIMATIC umgesetzt",
      image: "/Bilder/projekt5.png",
      tags: ["SPS", "Siemens"],
      demo: "/Bilder/sps1.xhtml",
      demoLabel: "Vorschau"
    },
    {
      id: 6,
      title: "Beschreibung des TONR (Zeit akkumulieren) Bausteins",
      description: "Protokoll zu der Funktion des TONR-Bausteins",
      image: "/Bilder/projekt 6.png",
      tags: ["SPS", "Siemens"],
      demo: "/Bilder/sps2.xhtml",
      demoLabel: "Vorschau"
    }
  ],
  en: [
    {
      id: 7,
      title: "Two-Stage Invoice Analysis",
      description: "PDF invoices are processed in two stages: first, a locally run Python script processes the documents. Then, Gemini AI analyzes the PDFs through an API.",
      image: twoStageInvoiceImage,
      tags: ["Python", "Gemini API", "PDF", "Automation"],
      github: "https://github.com/Muhittin-Candan/gemini-pdf-invoice-analyzer/tree/main"
    },
    {
      id: 1,
      title: "PDF-Invoice-Value-Extractor",
      description: "Reads PDF invoices and receipts for rental car trips and extracts the values into a CSV file",
      image: "/Bilder/projekt1.png",
      tags: ["Python", "pdfplumber"],
      github: "https://github.com/Muhittin-Candan/PDF-Rechnungen-Werte-Extrahieren-"
    },
    {
      id: 1.5,
      title: "My About Me Website",
      description: "This is the code for this website",
      tags: ["GitHub Copilot Agent", "Amazon Q Developer", "React (JSX)", "JavaScript", "CSS", "HTML"],
      icon: "code",
      github: "https://github.com/Muhittin-Candan/Portfolio_Frontend_MCandan"
    },
    {
      id: 2,
      title: "Archive/Zip Invoices",
      description: "The script reads PDF invoices for specific keywords and then zips/archives them",
      tags: ["Python", "PyPDF2", "zipfile"],
      icon: "zip",
      github: "https://github.com/Muhittin-Candan/Rechnugen-archivieren-verzippen-"
    },
    {
      id: 3,
      title: "Helligkeitsregelung-Fernbedienung-Arduino",
      description: "Even more interesting projects that showcase your skills.",
      image: "/Bilder/projekt 3.png",
      tags: ["Arduino"],
      github: "https://github.com/Muhittin-Candan/Helligkeitsregelung-Fernbedienung-Arduino"
    },
    {
      id: 4,
      title: "Ampelsteuerung-Mikrocontroller-Arduino",
      description: "Traffic light control implemented using Arduino board",
      icon: "arduino",
      tags: ["Arduino"],
      github: "https://github.com/Muhittin-Candan/Ampelsteuerung-Mikrocontroller-Arduino"
    },
    {
      id: 5,
      title: "Gewächshaus mittels Siemens SPS SIMATIC umgesetzt",
      description: "Greenhouse control implemented using Siemens SPS SIMATIC",
      image: "/Bilder/projekt5.png",
      tags: ["SPS", "Siemens"],
      demo: "/Bilder/sps1.xhtml",
      demoLabel: "Preview"
    },
    {
      id: 6,
      title: "Description of the TONR (Time Accumulate) Block",
      description: "Protocol on the function of the TONR block",
      image: "/Bilder/projekt 6.png",
      tags: ["SPS", "Siemens"],
      demo: "/Bilder/sps2.xhtml",
      demoLabel: "Preview"
    }
  ]
}

export const getProjects = (language) => projectsData[language] || projectsData.de
