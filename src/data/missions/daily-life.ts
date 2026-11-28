import { MissionDefinition } from '../../types';

export const dailyLifeMission: MissionDefinition = {
  id: 'daily-life',
  title: 'Daily Life',
  description: 'Understanding how humans live together',
  learningObjective: 'Understand basic everyday social systems through an interactive city scenario.',
  icon: 'Building2',
  color: '#36D9D0',
  conceptIds: ['shared-rules', 'transportation-safety', 'education-and-learning', 'employment-and-work', 'cooperation'],
  steps: [
    {
      id: 'dl-intro-1',
      phase: 'INTRODUCTION',
      type: 'dialogue',
      content: {
        zoriExpression: 'curious',
        dialogue: "I have ventured into a human city! There are tall structures everywhere, moving vehicles, and humans walking in organized patterns. It is beautiful but very confusing!",
      },
    },
    {
      id: 'dl-intro-2',
      phase: 'INTRODUCTION',
      type: 'scenario',
      content: {
        zoriExpression: 'confused',
        narrative: 'Zori explores a bustling human city. People cross roads at marked areas, students walk toward a school building, workers enter offices, and shops line the streets. Colored lights flash on tall poles at intersections.',
        dialogue: "Why do humans follow so many strange rules? They all stop walking when a light turns red, then start again when it turns green. Nobody told them to stop — they just... do it!",
      },
    },
    {
      id: 'dl-explore-1',
      phase: 'EXPLORATION',
      type: 'choice',
      content: {
        zoriExpression: 'thinking',
        dialogue: "Why do humans stop when the light turns red? What is forcing them to obey a colored light?",
        choices: [
          {
            id: 'dl-c1-correct',
            text: "Traffic lights are shared rules that keep everyone safe. Red means stop so vehicles and people do not collide.",
            isCorrect: true,
            feedback: {
              type: 'correct',
              title: 'Well explained!',
              explanation: "Traffic lights are part of a system of shared rules. When everyone follows the same rules, people can move around safely. Without these rules, vehicles and pedestrians would crash into each other.",
              zoriReaction: "So the lights are not controlling people — people choose to follow the rules because it keeps everyone safe! That is surprisingly cooperative!",
              zoriExpression: 'surprised',
            },
          },
          {
            id: 'dl-c1-wrong1',
            text: "The lights have a magical power that freezes humans in place.",
            isCorrect: false,
            feedback: {
              type: 'incorrect',
              title: 'Not magic!',
              explanation: "The lights do not have any special power over people. Humans choose to follow traffic signals because they understand that these rules keep everyone safe. It is a system built on agreement and cooperation.",
              zoriReaction: "No magic? Then why does everyone obey? There must be a reason they all agree...",
              zoriExpression: 'confused',
              hint: "Think about what would happen if nobody followed the lights — would it be safe?",
            },
          },
          {
            id: 'dl-c1-wrong2',
            text: "Only some humans follow the lights. It does not really matter.",
            isCorrect: false,
            feedback: {
              type: 'incorrect',
              title: 'Actually, it matters a lot!',
              explanation: "Traffic rules work because most people follow them. When someone ignores a red light, it creates danger for everyone — both the person and others around them. These rules exist to prevent accidents.",
              zoriReaction: "So if even one person ignores the rules, it creates danger for everyone? The rules are more important than I thought!",
              zoriExpression: 'thinking',
              hint: "Consider the consequences — what happens when vehicles and people move at the same time without coordination?",
            },
          },
        ],
      },
    },
    {
      id: 'dl-explain-rules',
      phase: 'EXPLORATION',
      type: 'explanation',
      content: {
        zoriExpression: 'thinking',
        dialogue: "So humans create rules that everyone agrees to follow. But how do the traffic lights actually work?",
        narrative: "**Traffic Light Rules**\n\n🔴 **Red** — Stop. Do not cross. Wait for the light to change.\n\n🟡 **Yellow** — Prepare to stop, or proceed cautiously if already moving.\n\n🟢 **Green** — You may move, but always check that the road is clear first.\n\n⚠️ **Important:** A green light permits movement, but it does not guarantee safety. Always look both ways before crossing!",
        conceptIds: ['shared-rules', 'transportation-safety'],
      },
    },
    {
      id: 'dl-simulation',
      phase: 'INTERACTION',
      type: 'simulation',
      content: {
        zoriExpression: 'curious',
        dialogue: "Now I need to cross a road myself! But I have never done this before. Will you teach me how to cross safely?",
        simulationId: 'traffic-crossing',
      },
    },
    {
      id: 'dl-explain-education',
      phase: 'DISCOVERY',
      type: 'explanation',
      content: {
        zoriExpression: 'curious',
        dialogue: "I saw young humans entering a large building together. What are they doing inside?",
        narrative: "**Education**\n\nHumans go to school to learn knowledge and develop skills. Education helps people:\n\n• Understand how the world works\n• Learn to read, write, and solve problems\n• Develop abilities for future work\n• Connect with other people their age\n\nEducation is so important that in many places, children are expected to attend school for many years.",
        conceptIds: ['education-and-learning'],
      },
    },
    {
      id: 'dl-explain-employment',
      phase: 'DISCOVERY',
      type: 'explanation',
      content: {
        zoriExpression: 'thinking',
        dialogue: "And the older humans go to different buildings every day. They seem to do activities there for many hours. Why?",
        narrative: "**Employment**\n\nPeople perform work to provide useful services or create products, often receiving money in return. Employment means:\n\n• Using your skills to help others or create things\n• Receiving money (a salary or wages) for your work\n• Contributing to the community\n• Supporting yourself and your family\n\nRemember the marketplace? The money people earn from working is what they use to buy food, water, and other things they need!",
        conceptIds: ['employment-and-work'],
      },
    },
    {
      id: 'dl-explain-cooperation',
      phase: 'DISCOVERY',
      type: 'explanation',
      content: {
        zoriExpression: 'happy',
        dialogue: "One more thing — I noticed that humans often do activities together instead of alone. Why is that?",
        narrative: "**Cooperation**\n\nPeople work together because some tasks are easier and more successful when shared:\n\n• Building a house requires many different skills\n• Running a hospital needs doctors, nurses, and many others\n• Teaching students works better with teamwork between teachers\n• Even crossing a road safely depends on everyone following the same rules!\n\nCooperation is one of the most important reasons human civilization works.",
        conceptIds: ['cooperation'],
      },
    },
    {
      id: 'dl-summary',
      phase: 'DISCOVERY',
      type: 'summary',
      content: {
        zoriExpression: 'celebrating',
        dialogue: "What an incredible day in the human city! I have learned that humans create rules to stay safe, educate their young to pass on knowledge, work to provide for their families, and cooperate to build amazing things together. Human civilization is a masterpiece of cooperation!",
      },
    },
  ],
};
