import { NextResponse } from 'next/server';

// Only send questions to the client, NOT answers
const questions = [
  {
    id: 1,
    question: "What dating app did we first meet on?",
    image: "/phonesheep.png", // Add image path here (e.g., "/question-1.jpg")
  },
  {
    id: 2,
    question: "Where did we go after our first date?",
    image: "/carsheep.png", // Add image path here
  },
  {
    id: 3,
    question: "What is our most notorious fast food spot?",
    image: "/sheepfood.png", // Add image path here
  },
  {
    id: 4,
    question: "Where did you first say I love you?",
    image: "/sheepheart.png", // Add image path here
  },
  {
    id: 5,
    question: "Where did we go on our first trip together?",
    image: "/planesheep.png", // Add image path here
  },
  {
    id: 6,
    question: "What is a nickname for each other that means stupid",
    image: "/sillysheep.png", // Add image path here
  },
  {
    id: 7,
    question: "What is the name of our son?",
    image: "/catsheep.png", // Add image path here
  },
  {
    id: 8,
    question: "What we were for our first halloween?",
    image: "", // Add image path here
  },
  {
    id: 9,
    question: "What is a nickname for each other named from a show?",
    image: "", // Add image path here
  },
  {
    id: 10,
    question: "What day is on our anniversary on?",
    image: "", // Add image path here
  },
  {
    id: 11,
    question: "What did you do in my car on our first date?",
    image: "", // Add image path here
  },
];

export async function GET() {
  // Filter out incomplete questions
  const validQuestions = questions.filter(q => q.question.trim() !== '');
  
  return NextResponse.json({ questions: validQuestions });
}

