

const ques = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },

    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },


    {
        question: "What does CSS stand for?",
        answer: "cascading style sheets"
    },
    {
        question: "Which symbol is used for comments in JavaScript (single line)?",
        answer: "//"
    },
    {
        question: "Which method converts a string to lowercase?",
        answer: "tolowercase()"
    },

    {
        question: "Which function displays a popup message in JavaScript?",
        answer: "alert()"
    }
];


function run() {

    
    let score = 0;

    
    for (let i = 0; i < ques.length; i++) {

        
        let userAnswer = prompt(
            "Question " + (i + 1) + ":\n" +
            ques[i].question
        );

        
        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        
        userAnswer = userAnswer.toLowerCase().trim();

        
        if (userAnswer === ques[i].answer) {

            score++;

            alert("Correct Answer! Well Done!");

        } else {

            alert(
                "Wrong Answer!\n" +
                "Correct Answer: " + ques[i].answer
            );
        }
    }

    
    alert(
        "Quiz Completed!\n\n" +
        "Final Score: " + score +
        " out of " + ques.length
    );

    console.log("Quiz Completed!");
    console.log("Final Score: " + score + "/" + ques.length);
}


run();
