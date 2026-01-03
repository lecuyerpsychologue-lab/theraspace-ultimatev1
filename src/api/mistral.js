// src/api/mistral.js
// SIMULATION DE L'API MISTRAL

const randomDelay = (min = 800, max = 2000) =>
  new Promise(res => setTimeout(res, Math.random() * (max - min) + min));

export const mistralApi = {
  getEchoSituation: async () => {
    await randomDelay();
    const situations = [
      { id: 'soc1', text: "Un ami annule vos plans à la dernière minute." },
      { id: 'sch1', text: "Vous recevez une note plus basse que prévu à un examen important." },
      { id: 'fam1', text: "Vos parents vous reprochent de ne pas assez aider à la maison." },
    ];
    return situations[Math.floor(Math.random() * situations.length)];
  },

  getEchoAnalysis: async (situationId, userChoice) => {
    await randomDelay(1200, 2500); // Analyse plus longue
    return {
      analysis: `En choisissant une réponse de type \"${userChoice}\", vous avez probablement cherché à éviter le conflit direct. C'est une stratégie courante quand on craint la réaction de l'autre. Cependant, cela peut laisser la situation non résolue et créer de la frustration.`,
      alternative: "Une pensée alternative pourrait être : \\\"L'annulation de mon ami est décevante, mais cela ne remet pas en cause notre amitié. Je peux lui exprimer ma déception calmement et reprogrammer.\\\"",
      responseOptions: [
        { id: 'adapted', text: "Exprimer sa déception calmement." },
        { id: 'avoidant', text: "Dire 'Pas de problème' et ne rien montrer." },
        { id: 'aggressive', text: "Lui envoyer un message de reproches." },
        { id: 'resigned', text: "Ne rien répondre et ruminer." },
      ]
    };
  },

  getGardenSuggestions: async (domain) => {
    await randomDelay();
    return {
      goal: `Améliorer la qualité de votre ${domain.toLowerCase()}`,
      actions: [
        { id: 'act1', text: "Éviter les écrans 30 minutes avant de dormir." },
        { id: 'act2', text: "Lire 10 pages d'un livre au lit." },
        { id: 'act3', text: "Faire 5 minutes d'étirements légers avant de se coucher." },
      ]
    };
  },

  getIdentityQuestion: async (answeredIds) => {
    await randomDelay(300, 800);
    const questions = [
      { id: 'q1', type: 'ping-pong', text: "Quelle est la couleur qui te représente le mieux aujourd'hui ?" },
      { id: 'q2', type: 'qcm', text: "Si tu pouvais avoir un super-pouvoir, lequel choisirais-tu ?", options: ["Voler", "Invisibilité", "Lire dans les pensées", "Téléportation"] },
      { id: 'q3', type: 'vrai-faux', text: "Tu préfères passer une soirée seul(e) plutôt qu'avec beaucoup de monde." },
      { id: 'q4', type: 'ping-pong', text: "Un mot pour décrire ton humeur en ce moment ?" },
      { id: 'q5', type: 'qcm', text: "Ton paysage idéal pour te ressourcer ?", options: ["La plage", "La montagne", "La forêt", "Une ville animée"] },
    ];
    const availableQuestions = questions.filter(q => !answeredIds.includes(q.id));
    return availableQuestions.length > 0 ? availableQuestions[0] : { id: 'end', type: 'end', text: "Plus de questions pour le moment." };
  },

  getIdentityPortrait: async (answers) => {
    await randomDelay(1500, 3000);
    return `À travers tes réponses, un portrait fascinant commence à se dessiner. Tu sembles être une personne qui apprécie les moments de calme et d'introspection, comme le suggère ta préférence pour les soirées en solitaire. Pourtant, il y a aussi une part de toi qui rêve d'explorer et de transcender les limites, symbolisée par ton désir de voler. Tes choix de paysages montrent une connexion profonde avec la nature, que ce soit la quiétude de la forêt ou l'immensité de la montagne. C'est dans ce mélange de besoin de solitude et de soif d'aventure que réside une grande partie de ta complexité et de ta richesse intérieure.`;
  },
  
  getPsiaResponse: async(messageHistory) => {
    await randomDelay();
    const lastUserMessage = messageHistory[messageHistory.length - 1]?.content.toLowerCase();
    
    if (lastUserMessage.includes("stress") || lastUserMessage.includes("tendu")) {
        return { text: "Je sens que c'est une période de tension pour toi en ce moment. C'est tout à fait normal de se sentir comme ça. Si tu veux, on pourrait essayer ensemble un exercice pour relâcher la pression. Le module Respiration serait parfait pour ça. Qu'en dis-tu ?", suggestion: "breathing" };
    }
    
    return { text: "Je comprends. C'est vraiment intéressant ce que tu dis. Peux-tu m'en dire un peu plus sur ce que tu as ressenti à ce moment-là ?" };
  }
};