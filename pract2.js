export class Questions {
    constructor(questions, answer, correct) {
        this.questions = questions;
        this.answer = answer;
        this.correct = correct;
    }
}

export let arrayQuiz = [
    {
        question: "В каком году была основана компания BMW?",
        answerText: ["1916", "1923", "1930", "1945"],
        correct: 0,
    },
    {
        question: "Что означает аббревиатура BMW?",
        answerText: [
            "Bayerische Motoren Werke",
            "Berlin Motor Works",
            "Bavarian Modern Wheels",
            "Benz Motoren Werke"
        ],
        correct: 0,
    },
    {
        question: "Какая серия BMW считается представительским седаном?",
        answerText: ["3 Series", "5 Series", "7 Series", "X5"],
        correct: 2,
    },
    {
        question: "Какой культовый автомобиль BMW получил прозвище 'Акула'?",
        answerText: ["BMW E30", "BMW E24", "BMW E39", "BMW i8"],
        correct: 1,
    },
    {
        question: "Как называется спортивное подразделение BMW?",
        answerText: ["BMW X", "BMW Sport", "BMW M", "BMW RS"],
        correct: 2,
    },
    {
        question: "Какой автомобиль BMW стал первым серийным электрокаром марки?",
        answerText: ["BMW i3", "BMW i8", "BMW X5 Hybrid", "BMW 330e"],
        correct: 0,
    },
    {
        question: "Какой кузов BMW E30 особенно ценится среди коллекционеров?",
        answerText: ["Купе", "Кабриолет", "M3", "Touring"],
        correct: 2,
    },
    {
        question: "Где находится штаб-квартира BMW?",
        answerText: ["Берлин", "Мюнхен", "Штутгарт", "Франкфурт"],
        correct: 1,
    },
    {
        question: "Какой внедорожник стал первым в линейке BMW X?",
        answerText: ["X1", "X3", "X5", "X7"],
        correct: 2,
    },
    {
        question: "Какой фирменный элемент дизайна BMW называют 'ноздри'?",
        answerText: ["Фары", "Радиаторная решётка", "Зеркала", "Воздухозаборники"],
        correct: 1,
    }
];
