function updateProgressBar() {
  const progress = ((currentQuestionIndex) / currentQuestions.length) * 100;
  document.getElementById('progress-bar').style.width = progress + '%';
}

// Llama a esta función cada vez que muestres una pregunta
function showQuestion() {
  const question = currentQuestions[currentQuestionIndex];
  document.getElementById('question-text').textContent = question.text;

  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = '';

  question.options.forEach((opt, index) => {
    const btn = document.createElement('button');
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(index);
    optionsDiv.appendChild(btn);
  });

  updateProgressBar(); // actualizar barra cada pregunta
}
