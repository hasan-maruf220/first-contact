import { MissionDefinition } from '../../types';

export const economyMission: MissionDefinition = {
  id: 'economy',
  title: 'Economy',
  description: 'Understanding money and exchange',
  learningObjective: 'Understand why humans use money to exchange goods and services.',
  icon: 'Coins',
  color: '#FFCA75',
  conceptIds: ['money-medium-of-exchange', 'goods-have-prices', 'spending-reduces-resources', 'saving-for-future'],
  steps: [
    {
      id: 'eco-intro-1',
      phase: 'INTRODUCTION',
      type: 'dialogue',
      content: {
        zoriExpression: 'curious',
        dialogue: "I just arrived at a strange place. Humans are walking around, picking up objects, and then giving away small pieces of paper and metal discs. This is very confusing!",
      },
    },
    {
      id: 'eco-intro-2',
      phase: 'INTRODUCTION',
      type: 'scenario',
      content: {
        zoriExpression: 'confused',
        narrative: 'Zori enters a human marketplace. Colorful stalls display food, tools, and other items. A person picks up a bright red apple, then hands the vendor a rectangular piece of paper.',
        dialogue: "Why would someone exchange a perfectly good piece of paper for a fruit? The paper seems far more interesting than the fruit!",
      },
    },
    {
      id: 'eco-explore-1',
      phase: 'EXPLORATION',
      type: 'choice',
      content: {
        zoriExpression: 'thinking',
        dialogue: "Help me understand — what is happening when that human gives paper for fruit?",
        choices: [
          {
            id: 'eco-c1-correct',
            text: "That paper is money — it represents value that everyone agrees on. The human is buying the fruit.",
            isCorrect: true,
            feedback: {
              type: 'correct',
              title: 'Exactly right!',
              explanation: 'Money is a medium of exchange. Instead of trading items directly (like trading a fish for bread), humans use money. Everyone agrees that money has value, so it can be exchanged for almost anything.',
              zoriReaction: "So the paper is not valuable because of what it is made of... it is valuable because everyone agrees it is valuable? That is a remarkable system!",
              zoriExpression: 'surprised',
            },
          },
          {
            id: 'eco-c1-wrong1',
            text: "The human is giving a gift to the vendor.",
            isCorrect: false,
            feedback: {
              type: 'incorrect',
              title: 'Not quite!',
              explanation: "A gift is something given freely. But in this case, the human expects to receive the fruit in return for the paper. This is an exchange — the paper is actually money, and it represents value.",
              zoriReaction: "Hmm, so it is not a gift... there is something special about that paper. Let me think about this again.",
              zoriExpression: 'thinking',
              hint: "Think about what happens in return — does the human get something back?",
            },
          },
          {
            id: 'eco-c1-wrong2',
            text: "The human does not want the paper anymore, so they are throwing it away.",
            isCorrect: false,
            feedback: {
              type: 'incorrect',
              title: 'Interesting guess, but no!',
              explanation: "The human is not throwing the paper away. That paper is money — something very important to humans. They are using it to pay for the fruit. Each piece of money has a specific value.",
              zoriReaction: "If the paper were worthless, why would the vendor accept it so happily? There must be something more to this...",
              zoriExpression: 'confused',
              hint: "Notice how the vendor smiles and carefully keeps the paper. It must be valuable!",
            },
          },
        ],
      },
    },
    {
      id: 'eco-explain-1',
      phase: 'EXPLORATION',
      type: 'explanation',
      content: {
        zoriExpression: 'thinking',
        dialogue: "So let me make sure I understand this correctly...",
        narrative: "**What is money?**\n\nMoney is something that people use to trade for goods and services. Instead of exchanging items directly (like trading a fish for a hat), people use money because:\n\n• Everyone agrees it has value\n• It is easy to carry\n• It can be exchanged for many different things\n• It has specific amounts (prices) for different items",
        conceptIds: ['money-medium-of-exchange'],
      },
    },
    {
      id: 'eco-explore-2',
      phase: 'EXPLORATION',
      type: 'choice',
      content: {
        zoriExpression: 'curious',
        dialogue: "But how do humans decide how much money to give for each item? Can you just give any amount?",
        choices: [
          {
            id: 'eco-c2-correct',
            text: "Every item has a price — a specific amount of money that the seller asks for. The buyer must pay that amount.",
            isCorrect: true,
            feedback: {
              type: 'correct',
              title: 'That is correct!',
              explanation: "Prices tell buyers how much money they need. Different items have different prices based on how much effort it takes to make them, how many people want them, and how rare they are.",
              zoriReaction: "Prices! So every item has a number attached to it. The bigger the number, the more money you need. This is starting to make sense!",
              zoriExpression: 'happy',
            },
          },
          {
            id: 'eco-c2-wrong',
            text: "Humans can pay whatever they feel like. There are no rules.",
            isCorrect: false,
            feedback: {
              type: 'incorrect',
              title: 'Not exactly!',
              explanation: "While some items can be negotiated, most goods in a marketplace have a set price. The seller decides how much the item costs, and the buyer must pay that amount to receive the item.",
              zoriReaction: "So there must be some system to it... Tell me more about how amounts are decided.",
              zoriExpression: 'thinking',
              hint: "Look at the numbers displayed next to items in a shop — those are prices!",
            },
          },
        ],
      },
    },
    {
      id: 'eco-explain-2',
      phase: 'EXPLORATION',
      type: 'explanation',
      content: {
        zoriExpression: 'happy',
        dialogue: "Wonderful! Now I understand prices. But what happens when you do not have enough money for everything?",
        narrative: "**Prices and Budgeting**\n\nEvery item has a price. When you have a limited amount of money, you have to choose carefully:\n\n• Add up the prices of things you want\n• Compare the total to the money you have\n• If the total is more than your money, you must choose what matters most\n• This process of choosing how to spend limited money is called **budgeting**",
        conceptIds: ['goods-have-prices'],
      },
    },
    {
      id: 'eco-simulation',
      phase: 'INTERACTION',
      type: 'simulation',
      content: {
        zoriExpression: 'curious',
        dialogue: "I have been given 100 Earth Credits to spend at the marketplace. Can I purchase everything? Let us find out together!",
        simulationId: 'marketplace',
        conceptIds: ['spending-reduces-resources'],
      },
    },
    {
      id: 'eco-saving',
      phase: 'DISCOVERY',
      type: 'explanation',
      content: {
        zoriExpression: 'thinking',
        dialogue: "I noticed something interesting. What if I do not spend all my money today? What happens to the leftover money?",
        narrative: "**Saving Money**\n\nSaving means keeping some of your money for later instead of spending it all now. People save money because:\n\n• They might need it for something important in the future\n• Unexpected situations can arise that require money\n• Some items are expensive and require saving over time\n• Having savings provides security and peace of mind",
        conceptIds: ['saving-for-future'],
      },
    },
    {
      id: 'eco-summary',
      phase: 'DISCOVERY',
      type: 'summary',
      content: {
        zoriExpression: 'celebrating',
        dialogue: "I understand now! Money is a remarkable human invention. It is not about the paper or metal — it is about the agreement between people. This marketplace experience has taught me so much about how humans exchange value!",
      },
    },
  ],
};
