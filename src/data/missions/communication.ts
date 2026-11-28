import { MissionDefinition } from '../../types';

export const communicationMission: MissionDefinition = {
  id: 'communication',
  title: 'Communication',
  description: 'Understanding language and human interaction',
  learningObjective: 'Understand how humans share meaning through language, context, and social interaction.',
  icon: 'MessageCircle',
  color: '#6C8CFF',
  conceptIds: ['communication-transfers-meaning', 'context-changes-meaning', 'greetings-and-interaction', 'politeness-and-gratitude'],
  steps: [
    {
      id: 'comm-intro-1',
      phase: 'INTRODUCTION',
      type: 'dialogue',
      content: {
        zoriExpression: 'curious',
        dialogue: "I have been observing two humans. They are making sounds at each other with their mouths, and somehow they both seem to understand something! How is this possible?",
      },
    },
    {
      id: 'comm-intro-2',
      phase: 'INTRODUCTION',
      type: 'scenario',
      content: {
        zoriExpression: 'confused',
        narrative: 'Zori observes two humans talking on a street corner. One says: "Could you give me a hand?" The other walks over and helps carry a heavy box.',
        dialogue: "Wait — that human asked for a hand! But the other human did not remove their hand and give it away. Instead they moved their whole body to help. Why does the word \"hand\" mean \"help\"?!",
      },
    },
    {
      id: 'comm-explain-1',
      phase: 'EXPLORATION',
      type: 'explanation',
      content: {
        zoriExpression: 'thinking',
        dialogue: "I think I need to learn the basics first. What exactly is communication?",
        narrative: "**What is Communication?**\n\nCommunication is how living beings share information, ideas, and feelings. Humans communicate in many ways:\n\n• **Spoken language** — using sounds and words\n• **Written language** — using symbols on paper or screens\n• **Body language** — using facial expressions and gestures\n• **Digital messages** — using technology to send text, images, or voice\n\nThe key to communication is that both the sender and receiver understand the meaning.",
        conceptIds: ['communication-transfers-meaning'],
      },
    },
    {
      id: 'comm-simulation',
      phase: 'INTERACTION',
      type: 'simulation',
      content: {
        zoriExpression: 'curious',
        dialogue: "Now I need your help! I have recorded several human conversations, but I cannot figure out what they mean. Can you decode them for me?",
        simulationId: 'communication-decoder',
      },
    },
    {
      id: 'comm-explain-2',
      phase: 'DISCOVERY',
      type: 'explanation',
      content: {
        zoriExpression: 'surprised',
        dialogue: "So the same words can mean completely different things depending on the situation? That is extraordinary!",
        narrative: "**Context Changes Meaning**\n\nIn human language, the meaning of words often depends on the situation (context):\n\n• \"Give me a hand\" usually means \"help me,\" not literally give a hand\n• \"Good morning\" is a greeting, not a report about the morning\n• \"Break a leg\" can mean \"good luck\" in theater!\n\nHumans learn these meanings through experience and social interaction.",
        conceptIds: ['context-changes-meaning'],
      },
    },
    {
      id: 'comm-explain-3',
      phase: 'DISCOVERY',
      type: 'explanation',
      content: {
        zoriExpression: 'happy',
        dialogue: "I also noticed that humans say certain things at the beginning of conversations. Why do they do that?",
        narrative: "**Greetings and Politeness**\n\nGreetings are social rituals that help people:\n\n• Start a friendly interaction\n• Show they are approachable\n• Acknowledge another person's presence\n• Set a positive tone for the conversation\n\nSaying \"thank you\" expresses gratitude — recognizing when someone has done something helpful. Politeness helps maintain positive relationships in human society.",
        conceptIds: ['greetings-and-interaction', 'politeness-and-gratitude'],
      },
    },
    {
      id: 'comm-summary',
      phase: 'DISCOVERY',
      type: 'summary',
      content: {
        zoriExpression: 'celebrating',
        dialogue: "Human communication is so much more than just making sounds! The same words can carry different meanings, greetings build connections, and politeness keeps society running smoothly. I am beginning to understand your world better!",
      },
    },
  ],
};
