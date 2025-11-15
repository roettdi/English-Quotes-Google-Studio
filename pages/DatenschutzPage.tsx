import React from 'react';

const DatenschutzPage: React.FC = () => {
  return (
    <div className="prose dark:prose-invert max-w-4xl mx-auto">
      <h1>Datenschutzerklärung</h1>
      
      <h2>1. Datenschutz auf einen Blick</h2>
      <h3>Allgemeine Hinweise</h3>
      <p>Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.</p>

      <h2>2. Allgemeine Hinweise und Pflichtinformationen</h2>
      <h3>Datenschutz</h3>
      <p>Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.</p>
      <p>Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Diese Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.</p>
      
      <h3>Hinweis zur verantwortlichen Stelle</h3>
      <p>Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:</p>
      <p>
        Max Mustermann<br />
        Musterstraße 111<br />
        12345 Musterstadt
      </p>
      <p>
        Telefon: +49 (0) 123 44 55 66<br />
        E-Mail: max@mustermann.de
      </p>
      
      <h2>3. Datenerfassung auf dieser Website</h2>
      <h3>Cookies</h3>
      <p>Unsere Internetseiten verwenden so genannte „Cookies“. Cookies sind kleine Textdateien und richten auf Ihrem Endgerät keinen Schaden an. Sie werden entweder vorübergehend für die Dauer einer Sitzung (Session-Cookies) oder dauerhaft (permanente Cookies) auf Ihrem Endgerät gespeichert.</p>

      <h3>localStorage</h3>
      <p>Diese App verwendet den `localStorage` Ihres Browsers, um bestimmte Einstellungen wie das bevorzugte Farbschema (Hell/Dunkel) und die Popularität von Zitaten zu speichern. Diese Daten werden ausschließlich auf Ihrem Gerät gespeichert und nicht an einen Server übertragen. Sie dienen dazu, Ihre Benutzererfahrung bei wiederholten Besuchen zu verbessern.</p>
    </div>
  );
};

export default DatenschutzPage;