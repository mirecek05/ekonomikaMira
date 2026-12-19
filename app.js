const quizQuestions = [
  { category: "Podnik a účetnictví", statement: "Tržby podniku mohou být nižší než jeho výnosy.", answer: "ANO", explanation: "Tržby jsou pouze část výnosů." },
  { category: "Náklady", statement: "Čím vyšší je variabilní režie, tím vyšší je rozdíl mezi příspěvkem na úhradu a hrubým rozpětím.", answer: "ANO" },
  { category: "Zásoby", statement: "Obratová zásoba materiálu nikdy nemůže být nulová.", answer: "NE" },
  { category: "Podnik a účetnictví", statement: "Herfindahlův index slouží k identifikaci, zda je podnik malý, střední či velký.", answer: "NE" },
  { category: "Financování", statement: "Minimální hodnoty WACC by podnik dosáhl tehdy, pokud by nevyužíval cizí zdroje financování svých aktiv.", answer: "NE" },
  { category: "Rozvaha", statement: "Věcný vklad společníka do obchodní společnosti se v rozvaze promítne zvýšením celkových aktiv podniku při konstantních celkových zdrojích financování aktiv.", answer: "NE" },
  { category: "Výrobní kapacita", statement: "Snížení skutečné pracnosti výrobků vede k vyššímu využití výrobní kapacity intenzivním způsobem.", answer: "ANO" },
  { category: "Zásoby", statement: "Zásoby jsou likvidním podnikovým majetkem.", answer: "NE", explanation: "Zásoby jsou oběžným majetkem, ale jejich přeměna na peníze obvykle trvá déle než u pohledávek nebo hotovosti." },
  { category: "Podnik a účetnictví", statement: "Podniky v primárním sektoru se zaměřují na zpracování statků získaných prvovýrobou.", answer: "NE", explanation: "Primární sektor zahrnuje samotnou prvovýrobu." },
  { category: "Bod zvratu", statement: "Snížení ceny za jednotku produkce povede za jinak stejných okolností ke zvýšení objemu produkce, který odpovídá bodu zvratu.", answer: "ANO" },
  { category: "Náklady", statement: "Odpisy stroje, na kterém jsou vyráběny pouze výrobky A, lze považovat za přímý náklad.", answer: "ANO" },
  { category: "Podnik a účetnictví", statement: "Družstvo je jednou z obchodních společností.", answer: "NE" },
  { category: "Podnik a účetnictví", statement: "Základní kapitál je vyjádřen fixní částkou, kterou v průběhu existence podniku nelze žádným způsobem změnit.", answer: "NE" },
  { category: "Výrobní kapacita", statement: "Hodnota ukazatele produktivity práce stroje zapojeného do výroby daného výrobku je totožná s hodnotou koeficientu využití výrobní kapacity daného stroje.", answer: "NE" },
  { category: "Zásoby", statement: "Jestliže je potřeba dodávek v daném období nižší než výrobní spotřeba v tomto období, pak zásoba na počátku období převyšuje zásobu na konci období.", answer: "ANO" },
  { category: "Náklady", statement: "Implicitní náklady jsou zahrnovány do nákladových položek evidovaných ve výkazu zisku a ztráty.", answer: "NE", explanation: "Implicitní náklady nejsou účetními náklady vykazovanými ve výkazu zisku a ztráty." },
  { category: "Náklady", statement: "Ekonomický zisk je zpravidla nižší než zisk účetní.", answer: "ANO" },
  { category: "Výrobní kapacita", statement: "Při výrobě stejnorodé produkce na úrovni bodu zvratu je skutečné využití výrobní kapacity na úrovni kritického využití výrobní kapacity.", answer: "ANO" },
  { category: "Bod zvratu", statement: "Při výrobě stejnorodé produkce na úrovni bodu zvratu platí, že hrubé rozpětí je rovno nepřímým nákladům.", answer: "ANO" },
  { category: "Podnik a účetnictví", statement: "Jestliže dochází k fúzi podniků splynutím, všechny podniky zanikají a vzniká nový podnik.", answer: "ANO" },
  { category: "Podnik a účetnictví", statement: "Herfindahlův index slouží k měření koncentrace v odvětví.", answer: "ANO" },
  { category: "Podnik a účetnictví", statement: "Klasifikace NACE slouží ke klasifikaci podniků podle jejich velikosti.", answer: "NE", explanation: "NACE klasifikuje ekonomické činnosti." },
  { category: "Podnik a účetnictví", statement: "Účetní zisk je vždy roven základu daně z příjmu.", answer: "NE" },
  { category: "Podnik a účetnictví", statement: "U komanditní společnosti je povinnost tvorby základního kapitálu.", answer: "ANO", explanation: "Minimální výše základního kapitálu není stanovena." },
  { category: "Financování", statement: "Vážený průměr nákladů podniku na kapitál může s růstem zadluženosti klesat.", answer: "ANO", explanation: "V podkladech je odpověď označena jako „ANO?“; záleží na konkrétní kapitálové struktuře." },
  { category: "Výrobní kapacita", statement: "Hodnota koeficientu intenzivního využití výrobní kapacity udává, kolik procent činí skutečná výrobnost z kapacitní výrobnosti.", answer: "ANO" },
  { category: "Zásoby", statement: "Potřeba dodávek materiálu je za předpokladu rovnoměrného čerpání zásob vždy totožná s jeho výrobní spotřebou.", answer: "NE", explanation: "Potřeba dodávek závisí také na počáteční a požadované konečné zásobě." },
  { category: "Náklady", statement: "Celkové náklady podniku jsou při nulovém objemu produkce rovny nákladům fixním.", answer: "ANO" },
  { category: "Bod zvratu", statement: "Pokud podnik vyrábí menší objem produkce, než odpovídá bodu zvratu, tržby z prodeje jsou nižší než náklady na výrobu.", answer: "ANO" },
  { category: "Podnik a účetnictví", statement: "Společnost s ručením omezeným je kapitálovou společností.", answer: "ANO" },
  { category: "Rozvaha", statement: "Vlastní kapitál lze definovat jako souhrn peněžních a nepeněžních vkladů společníků.", answer: "NE" },
  { category: "Financování", statement: "Vlastní kapitál podniku je vždy kapitálem, jehož využití s sebou nepřináší žádné náklady.", answer: "NE" },
  { category: "Rozvaha", statement: "Věcný vklad společníka do obchodní společnosti se v rozvaze promítne zvýšením hodnoty majetku podniku při současném snížení cizích zdrojů.", answer: "NE" },
  { category: "Zásoby", statement: "Jestliže je výrobní spotřeba materiálu v daném období totožná s potřebou dodávek tohoto materiálu v tomtéž období, pak musí být zásoba tohoto materiálu na začátku a na konci období stejná.", answer: "NE" },
  { category: "Náklady", statement: "Rozdíl mezi hrubým rozpětím a příspěvkem na úhradu tvoří fixní režie.", answer: "NE" },
  { category: "Výrobní kapacita", statement: "Výrobní kapacita při sériovém řazení strojů je dána součtem výrobních kapacit jednotlivých strojů.", answer: "ANO" },
  { category: "Zásoby", statement: "Délka dodávkového cyklu odpovídá časovému úseku mezi zjištěním potřeby materiálu a jeho dodáním.", answer: "NE" },
  { category: "Zásoby", statement: "Délka dodávkového cyklu odpovídá časovému úseku mezi dvěma po sobě jdoucími dodávkami.", answer: "ANO" },
  { category: "Náklady", statement: "Jednicové náklady mohou být nižší než náklady přímé.", answer: "ANO", explanation: "Jednicové náklady tvoří část přímých nákladů." },
  { category: "Podnik a účetnictví", statement: "Fúze sloučením dříve samostatně působících podniků znamená, že jeden z podniků existuje dál a ostatní do něj vplynou.", answer: "NE" },
  { category: "Výrobní kapacita", statement: "Odstraňování prostojů ve výrobě vede ke zvýšení využití výrobní kapacity intenzivním způsobem.", answer: "NE", explanation: "Odstraňování prostojů zvyšuje časové neboli extenzivní využití kapacity." },
  { category: "Zásoby", statement: "Jestliže je potřeba dodávek materiálu v daném období nižší než jeho výrobní spotřeba, musí zákonitě dojít k narušení plynnosti výroby kvůli nedostatku materiálu.", answer: "NE", explanation: "Podnik může potřebnou část spotřeby pokrýt zásobou z minulého období." },
  { category: "Podnik a účetnictví", statement: "Vázaná živnost je živností ohlašovací.", answer: "ANO" },
  { category: "Rozvaha", statement: "Peněžní prostředky na účtech jsou v rozvaze položkou vlastního kapitálu.", answer: "NE" },
  { category: "Podnik a účetnictví", statement: "Likvidnost vyjadřuje schopnost podniku dostát svým závazkům v blízké budoucnosti.", answer: "NE", explanation: "Schopnost podniku plnit závazky označuje likvidita; likvidnost popisuje přeměnitelnost majetku na peníze." },
  { category: "Výrobní kapacita", statement: "Kapacitní pracnost udává minimální čas nezbytný pro zhotovení jednotky produkce.", answer: "ANO" },
  { category: "Zásoby", statement: "Časová norma zásob vyjadřuje počet dní, po které může výrobní spotřebu pokrýt průměrná zásoba.", answer: "ANO" },
  { category: "Náklady", statement: "Výše průměrných fixních nákladů je nezávislá na objemu produkce.", answer: "NE" },
  { category: "Bod zvratu", statement: "Příspěvek na úhradu fixních nákladů a tvorbu zisku na jednotku produkce je rozdíl mezi cenou za jednotku produkce a variabilními náklady na jednotku produkce.", answer: "ANO" },
  { category: "Podnik a účetnictví", statement: "Pojem tržby je alternativním označením pro příjmy podniku.", answer: "NE" },
  { category: "Bod zvratu", statement: "Zvýšení fixních nákladů povede ke snížení objemu produkce odpovídajícího bodu zvratu.", answer: "NE" },
  { category: "Podnik a účetnictví", statement: "Protikladné cíle zájmových skupin lze označit za extrémní případ cílů komplementárních.", answer: "NE" },
  { category: "Rozvaha", statement: "Kapitálové fondy jsou tvořeny z výsledku hospodaření vytvořeného vlastní činností.", answer: "NE" },
  { category: "Podnik a účetnictví", statement: "Výsledek hospodaření podniku je rozdílem příjmů a výdajů.", answer: "NE", explanation: "Výsledek hospodaření je rozdílem výnosů a nákladů." },
  { category: "Podnik a účetnictví", statement: "Růst tržeb v běžných cenách za hotové výrobky v meziročním srovnání vždy signalizuje, že firma prodala větší množství výrobků.", answer: "NE" }
];

let currentIndex = 0;
const answers = new Map();

const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[character]);

function renderQuiz() {
  const question = quizQuestions[currentIndex];
  const answer = answers.get(currentIndex);
  const checkedCount = [...answers.values()].filter(item => item.checked).length;
  const correctCount = [...answers.entries()].filter(([index, item]) =>
    item.checked && item.selected === quizQuestions[index].answer
  ).length;

  document.querySelector("#quiz-count").textContent = `${quizQuestions.length} celkem`;
  document.querySelector("#quiz-nav").innerHTML = quizQuestions.map((item, index) => {
    const savedAnswer = answers.get(index);
    const state = savedAnswer?.checked
      ? (savedAnswer.selected === item.answer ? "correct" : "incorrect")
      : "";
    return `<button type="button" class="${index === currentIndex ? "active" : ""} ${state}" data-quiz-index="${index}" aria-current="${index === currentIndex ? "step" : "false"}" aria-label="Otázka ${index + 1}: ${escapeHtml(item.statement)}">
      <span class="quiz-nav-index">${savedAnswer?.checked ? (state === "correct" ? "✓" : "×") : String(index + 1).padStart(2, "0")}</span>
      <span>${escapeHtml(item.statement)}</span>
    </button>`;
  }).join("");

  document.querySelector("#quiz-number").textContent = `OTÁZKA ${String(currentIndex + 1).padStart(2, "0")} / ${quizQuestions.length}`;
  document.querySelector("#quiz-category").textContent = question.category;
  document.querySelector("#quiz-question").textContent = question.statement;
  document.querySelector("#quiz-progress-label").textContent = `${checkedCount} z ${quizQuestions.length} zkontrolováno`;
  document.querySelector("#quiz-progress-bar").style.width = `${checkedCount / quizQuestions.length * 100}%`;
  document.querySelector("#quiz-score").textContent = `${correctCount} správně`;

  document.querySelectorAll("[data-quiz-answer]").forEach(button => {
    const value = button.dataset.quizAnswer;
    const selected = answer?.selected === value;
    const correct = answer?.checked && question.answer === value;
    button.classList.toggle("selected", selected);
    button.classList.toggle("correct", correct);
    button.classList.toggle("incorrect", Boolean(answer?.checked && selected && !correct));
    button.setAttribute("aria-pressed", String(selected));
  });

  const feedback = document.querySelector("#quiz-feedback");
  feedback.className = "quiz-feedback";
  if (answer?.checked) {
    const isCorrect = answer.selected === question.answer;
    feedback.classList.add(isCorrect ? "correct" : "incorrect");
    feedback.innerHTML = `<strong>${isCorrect ? "Správně." : `Správná odpověď: ${question.answer}.`}</strong>${question.explanation ? `<span>${escapeHtml(question.explanation)}</span>` : ""}`;
  } else {
    feedback.textContent = answer?.selected
      ? "Odpověď je vybraná. Potvrď ji tlačítkem Zkontrolovat."
      : "Nejprve vyber ANO nebo NE.";
  }

  document.querySelector("#quiz-previous").disabled = currentIndex === 0;
  document.querySelector("#quiz-next").disabled = currentIndex === quizQuestions.length - 1;
}

document.addEventListener("click", event => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const navButton = target.closest("[data-quiz-index]");
  if (navButton) {
    currentIndex = Number(navButton.dataset.quizIndex);
    renderQuiz();
    return;
  }

  const answerButton = target.closest("[data-quiz-answer]");
  if (answerButton) {
    answers.set(currentIndex, { selected: answerButton.dataset.quizAnswer, checked: false });
    renderQuiz();
    return;
  }

  if (target.closest("#quiz-check")) {
    const answer = answers.get(currentIndex);
    if (!answer?.selected) {
      const feedback = document.querySelector("#quiz-feedback");
      feedback.className = "quiz-feedback warning";
      feedback.textContent = "Vyber nejprve odpověď ANO nebo NE.";
      return;
    }
    answer.checked = true;
    renderQuiz();
    return;
  }

  if (target.closest("#quiz-previous")) {
    currentIndex = Math.max(0, currentIndex - 1);
    renderQuiz();
    return;
  }
  if (target.closest("#quiz-next")) {
    currentIndex = Math.min(quizQuestions.length - 1, currentIndex + 1);
    renderQuiz();
  }
});

renderQuiz();
