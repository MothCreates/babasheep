import { NextRequest, NextResponse } from 'next/server';

// Store answers on the server - NOT visible to clients
const correctAnswers: Record<number, string[]> = {
  1: ["Hinge", "hinge"],
  2: ["The Lake", "lake", "white rock", "white rock lake", "White Rock", "White Rock Lake"],
  3: ["Sonic", "sonic"],
  4: ["Moms", "Bed", "Mom's bedroom", "Mom's bed room","Mom's bed room", "Mom's bedroom", "Bed", "Moms", "my moms bed, my moms bedroom" ,"guest room"], 
  5: ["San Francisco", "San Francisco, CA", "San Francisco, California", "San Francisco, CA", "San Francisco, California", "Bay", "Pleasanton"], 
  6: ["Baka"],
  7: ["Mak"],
  8: ["Vampire", "Vampires"],
  9: ["Chef", "Chefs", "Jeff"],
 10: ["14", "12", "13, 14th"],
 11: ['sleep', 'sleeping', 'sleepy']

};

export async function POST(request: NextRequest) {
  try {
    const { questionId, answer } = await request.json();

    if (!questionId || !answer) {
      return NextResponse.json(
        { error: 'Question ID and answer are required' },
        { status: 400 }
      );
    }

    const answers = correctAnswers[questionId];
    
    if (!answers || answers.length === 0) {
      return NextResponse.json(
        { error: 'Question not found' },
        { status: 404 }
      );
    }

    // Case-insensitive comparison
    const normalizedAnswer = answer.trim().toLowerCase();
    const isCorrect = answers.some(
      correctAnswer => correctAnswer.toLowerCase() === normalizedAnswer
    );

    return NextResponse.json({ 
      correct: isCorrect,
      // Don't send back the correct answer!
    });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }
}

