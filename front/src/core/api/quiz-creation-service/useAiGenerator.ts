import type { Question } from "../../../features/quiz-creation/manual-create/create-context/reducer";

interface AddQuestionRequestDTO{
  topic: string;
  complexity: number;
  quantityQuestions: number;
  existsQuestionsText: string[];
}

export default function useAiGenerator() {

  // GENERATE ADDINTIONAL QUESTIONS
  async function generateAdditionalQuestions(
    topic: string, 
    complexity: number, 
    quantityQuestions: number, 
    existsQuestionsText: string[]) : Promise<Question[] | undefined>{
    const req: AddQuestionRequestDTO = {
      topic,
      complexity,
      quantityQuestions,
      existsQuestionsText
    }

    const response = await fetch(`${import.meta.env.VITE_QUIZ_CREATION_ADDRESS}api/generator/add-questions`, {
      method: "POST",
      headers: {
        "Content-type": "application/json"
      },
      body: JSON.stringify(req)
    })

    if(!response.ok){
      console.log("generate addintional questions");
      return;
    }

    const data = await response.json();
    return data;
  }

  async function generateByThema(thema: string, quizId: number) {
    const response = await fetch(`${import.meta.env.VITE_QUIZ_CREATION_ADDRESS}api/generator/by-thema`,{
        method: "POST",
        headers: {
          "Content-type": "application/json"
        },
        body: JSON.stringify({thema, quizId})
    });

    if(!response.ok){
        console.log("Error generate");
        return null;
    }

    const data = await response.json();
    return data;
  }

  return {generateByThema, generateAdditionalQuestions}
}
