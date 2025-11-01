var languageContent = {
    greek: {
      languageBtn: "EL",
      mainTitle: "Επιλογή υποψηφίων διδακτόρων στο Τμήμα Ο.Δ.Ε. του Οικονομικού Πανεπιστημίου Αθηνών",
      pageTitle: "Επιλογή υποψηφίων διδακτόρων στο Τμήμα Ο.Δ.Ε. του Οικονομικού Πανεπιστημίου Αθηνών",
      infoTitle: "Πληροφορίες για την Υποβολή Αίτησης Υποψηφίων Διδακτόρων στο Τμήμα Ο.Δ.Ε. του Οικονομικού Πανεπιστημίου Αθηνών",
      subTitle1: "Αυτό το ερωτηματολόγιο μπορεί να σας βοηθήσει να διαπιστώσετε αν πληροίτε τις προϋποθέσεις για να υποβάλετε αίτηση ως υποψήφιος/υποψήφια διδάκτορας στο Τμήμα Οργάνωσης και Διοίκησης Επιχειρήσεων (Ο.Δ.Ε.) του Οικονομικού Πανεπιστημίου Αθηνών",
      subTitle2: "H συμπλήρωση του ερωτηματολογίου δεν απαιτεί παραπάνω από 10-15 λεπτά.",
      subTitle3: "Δεν θα αποθηκεύσουμε ούτε θα μοιραστούμε τις απαντήσεις σας.",
      backButton: "Πίσω",
      nextQuestion: "Επόμενη ερώτηση",
      biggerCursor: "Μεγαλύτερος Δρομέας",
      bigFontSize: "Μεγάλο Κείμενο",
      readAloud: "Ανάγνωση",
      changeContrast: "Αντίθεση",
      readingMask: "Μάσκα Ανάγνωσης",
      footerText: "Αυτό το έργο δημιουργήθηκε για τις ανάγκες της πτυχιακής μας εργασίας κατά τη διάρκεια των προπτυχιακών μας σπουδών στο Πανεπιστήμιο Μακεδονίας. Η ομάδα μας αποτελείται από 2 φοιτήτριες της Εφαρμοσμένης Πληροφορικής:",
      and: "και",
      student1: "Γιαλελή Μαγδαληνή",
      student2: "Μποζίνη Αθηνά",
      startBtn:"Ας ξεκινήσουμε",
      chooseAnswer: "Επιλέξτε την απάντησή σας",
      oneAnswer: "Μπορείτε να επιλέξετε μόνο μία επιλογή.",
      errorAn: "Λάθος:",
      choose: "Πρέπει να επιλέξετε μια απάντηση",
    },
    english: {
      languageBtn: "EN",
      mainTitle: "Selection of doctoral candidates at the Department of Economics and Business Administration of the Athens University of Economics and Business",
      pageTitle: "Selection of doctoral candidates at the Department of Economics and Business Administration of the Athens University of Economics and Business",
      infoTitle: "Information on the Submission of Applications by Doctoral Candidates to the Department of Economics and Business Administration of the Athens University of Economics and Business",
      subTitle1: "This questionnaire can help you determine if you meet the requirements to apply as a doctoral candidate at the Department of Business Organization and Administration (D.O.E.) of the Athens University of Economics and Business.",
      subTitle2: "Completing the questionnaire should not take more than 10-15 minutes.",
      subTitle3: "We will neither store nor share your answers.",
      backButton: "Βack",
      nextQuestion: "Next Question",
      biggerCursor: "Bigger Cursor",
      bigFontSize:" Big Font Size",
      readAloud: "Read Aloud",
      changeContrast:" Change Contrast",
      readingMask:" Reading Mask",
      footerText: "This project was created for the needs of our thesis at the University of Macedonia. Our team consists of 2 students of Applied Informatics:",
      and: "and",
      student1: "Gialeli Magdalini",
      student2: "Bozini Athina",
      startBtn:"Let's start",
      chooseAnswer: "Choose your answer",
      oneAnswer: "You can choose only one option.",
      errorAn: "Error:",
      choose: "You must choose one option",
    }
};
  
// Retrieve the selected language from localStorage or set default to "greek"
var currentLanguage = localStorage.getItem("preferredLanguage") || "greek";

function toggleLanguage() {
    currentLanguage = currentLanguage === "greek" ? "english" : "greek";
    localStorage.setItem("preferredLanguage", currentLanguage);
    updateContent();
}

function updateContent() {
    var components = document.querySelectorAll(".language-component");
     
    components.forEach(function (component) {
        var componentName = component.dataset.component;
        component.textContent = languageContent[currentLanguage][componentName];
    });
}

// Initialize the content based on the selected language
updateContent();