import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import VariablesMission, { missionDraftKey } from "./VariablesMission";
import { conditionsQuestions } from "./conditions";
import CharacterSelect from "./CharacterSelect";
import CourseMenu from "./CourseMenu";
import { careerSnapshot } from "../game/career";
import LevelBoss from "./LevelBoss";
const menuProps={courseNodes:[{topic:"variables" as const,unlocked:true,progress:{briefingDone:true,bossDone:false,xp:10}}],onRestartTopic:()=>true,onPracticeTopic:()=>{},career:careerSnapshot(),onPlayBoss:()=>{},onPlayCycles:()=>{},cycleProgress:{briefingDone:false,bossDone:false,xp:0},onRestartCycles:()=>true};
import { MissionBriefing, VariablesLesson, MethodLesson } from "./VariablesLessons";
import { ConditionsLesson } from "./ConditionsLessons";
import { CyclesLesson } from "./CyclesLessons";
import { GuidedExercise, AutonomousExercise, MiniBossExercise, FinalBossExercise } from "./ExerciseBriefs";
import { getMissionVariant, questionsForRun } from "./missionVariants";
import { cyclesQuestions } from "./cycles";
import { PLACEMENT_QUESTIONS } from "./placement";

describe("optional placement and mission review content", () => {
  it("offers direct entry without a placement result", () => {
    const markup = renderToStaticMarkup(<CourseMenu {...menuProps} onPlay={() => {}} hasProgress={false} />);
    expect(markup).toContain("Inizia senza test");
    expect(markup).toContain("Fai il test di livello");
    expect(markup).toContain("facoltativo");
  });
  it("renders all four heroes and restart controls", () => { const selection = renderToStaticMarkup(<CharacterSelect onChoose={() => {}} />); for (const name of ["Il Nerd","La Secchiona","Impiegato","Hacker"]) expect(selection).toContain(name); expect(renderToStaticMarkup(<CourseMenu {...menuProps} onPlay={()=>{}} hasProgress onRestart={()=>true}/>)).toContain("RICOMINCIA MISSIONE"); });
  it("offers resume without a placement result", () => {
    expect(renderToStaticMarkup(<CourseMenu {...menuProps} onPlay={() => {}} hasProgress />)).toContain("Riprendi la missione");
  });
  it("shares the briefing and both teaching modules", () => {
    const briefing = renderToStaticMarkup(<MissionBriefing />);
    expect(briefing).toContain("Lucia");
    expect(briefing).toContain("€2,50");
    expect(briefing).toContain("quantità");
    expect(renderToStaticMarkup(<VariablesLesson />)).toContain("float");
    expect(renderToStaticMarkup(<MethodLesson />)).toContain("Individua i dati");
  });
});

describe("independent mission screens",()=>{
  it("keeps the validated guided code and its result on step 3 until explicit continuation",()=>{
    vi.stubGlobal("localStorage",{getItem:()=>JSON.stringify({briefingDone:true,lessonDone:true,exercisePassed:true,guidedLabDone:true,guidedOutput:"5.0"})});
    const props={onAdvance:()=>{},onWorkingChanged:()=>{},onUnlockRoute:()=>{},onPriceUpdated:()=>{},onEncounterUpdated:()=>{}};
    try {
      const lab=renderToStaticMarkup(<VariablesMission stopId="shelves" {...props}/>);
      expect(lab).toContain("Risultato del codice");expect(lab).toContain("5.0");expect(lab).toContain("Laboratorio guidato Python");expect(lab).toContain("Ho imparato il codice");
      const lesson=renderToStaticMarkup(<VariablesMission stopId="lesson" {...props}/>);
      expect(lesson).toContain("Una variabile è un nome associato a un valore");expect(lesson).toContain("Come funziona");expect(lesson).toContain("Riepilogo completo della lezione");expect(lesson).not.toContain("Checkpoint di comprensione");expect(lesson).not.toContain("lesson-review-nav");expect(lesson).not.toContain("Laboratorio guidato Python");
      const briefing=renderToStaticMarkup(<VariablesMission stopId="entrance" {...props}/>);
      expect(briefing).toContain("Vai alla lezione");expect(briefing).not.toContain("Laboratorio guidato Python");
    } finally {vi.unstubAllGlobals();}
  });
});

it("renders answer buttons without an extra confirmation step",()=>{
  vi.stubGlobal("localStorage",{getItem:()=>JSON.stringify({briefingDone:true,lessonDone:true})});
  try {
    const quiz=renderToStaticMarkup(<VariablesMission stopId="produce" onAdvance={()=>{}} onWorkingChanged={()=>{}} onUnlockRoute={()=>{}} onPriceUpdated={()=>{}} onEncounterUpdated={()=>{}} />);
    expect(quiz).toContain('class="quiz-option"');
    expect(quiz).not.toContain("Conferma risposta");
    expect(quiz).toContain("ESERCIZIO");
  } finally {vi.unstubAllGlobals();}
});

it("preserves legacy rewards and unlocks Cycles without the final boss",()=>{
 const won={bossDone:true,xp:100};
 const menu=(boss:boolean)=>renderToStaticMarkup(<CourseMenu {...menuProps} career={careerSnapshot(won,won,undefined,boss)} courseNodes={[{topic:"variables",unlocked:true,progress:{...won,briefingDone:true}},{topic:"conditions",unlocked:true,progress:{...won,briefingDone:true}},{topic:"cycles",unlocked:true,progress:{briefingDone:false,bossDone:false,xp:0}}]} onPlay={()=>{}} hasProgress variablesComplete conditionProgress={{...won,briefingDone:true}}/>);
 expect(menu(false)).toContain("Chip delle variabili");
 expect(menu(false)).toContain("200 XP");
 expect(menu(false)).toContain("ALLENATI");
 expect(menu(false).match(/>ALLENATI</g)).toHaveLength(2);
 expect(menu(false).match(/>RICOMINCIA MISSIONE</g)).toHaveLength(1);
 expect(menu(false)).toContain("Cicli");
 expect(menu(false)).not.toContain("Affronta il Boss finale");
 expect(menu(true)).toContain("350 XP");
 expect(menu(true)).toContain("Medaglia del Terminale Centrale");
 expect(menu(true)).toContain("ALLENATI");
});
it("renders a separate real-code level boss and victory with next world",()=>{
 const props={character:"impiegato" as const,onBack:()=>{},onVictory:()=>{},onNext:()=>{}};
 expect(renderToStaticMarkup(<LevelBoss {...props} won={false}/>)).toContain("Codice per il Boss finale");
 const victory=renderToStaticMarkup(<LevelBoss {...props} won/>);
 expect(victory).toContain("BOSS SCONFITTO!");
 expect(victory).toContain("Torna al menu corsi");
});

it("restores selected answer and prominent feedback from a saved conditions quiz",()=>{
  const question=conditionsQuestions(0,0)[11];
  const wrong=(question.correctIndex+1)%4;
  const draft={run:0,guidedCode:"",autonomousCode:"",bossCode:"",quizAttempt:0,quizIndex:11,answers:[...Array(11).fill(0),wrong],feedback:true,quizScore:null};
  vi.stubGlobal("localStorage",{getItem:(key:string)=>JSON.stringify(key===missionDraftKey("nerd","conditions")?draft:{briefingDone:true,lessonDone:true})});
  try {
    const html=renderToStaticMarkup(<VariablesMission topic="conditions" stopId="produce" onAdvance={()=>{}} onWorkingChanged={()=>{}} onUnlockRoute={()=>{}} onPriceUpdated={()=>{}} onEncounterUpdated={()=>{}} />);
    expect(html).toContain("RISPOSTA ERRATA");
    expect(html).toContain("quiz-answer-tile is-incorrect");
    expect(html).toContain("quiz-answer-tile is-correct");
    expect(html).toContain("strettamente minore");
    expect(html).toContain("quiz-example");
  } finally {vi.unstubAllGlobals();}
});

it("keeps the active quiz compact and allows the player to consult lessons",()=>{
  vi.stubGlobal("localStorage",{getItem:()=>JSON.stringify({briefingDone:true,lessonDone:true})});
  try {
    const html=renderToStaticMarkup(<VariablesMission stopId="produce" onAdvance={()=>{}} onWorkingChanged={()=>{}} onUnlockRoute={()=>{}} onPriceUpdated={()=>{}} onEncounterUpdated={()=>{}}/>);
    expect(html).toContain("mission-quiz-card");
    expect(html).not.toContain('class="mission-header"');
    expect(html).not.toContain('class="mission-footer"');
    expect(html).toContain('class="quiz-review-menu"');
    expect(html).toContain("Ripassa Variabili");
    expect(html).toContain('class="quiz-question"');
    expect(html).toContain('class="quiz-option"');
  } finally {vi.unstubAllGlobals();}
});

describe("concise teaching content",()=>{
  it("distinguishes all four types, uses lists and keeps each lesson free of semicolons in prose",()=>{
    const variables=renderToStaticMarkup(<VariablesLesson/>);
    for(const name of ["str","int","float","bool"]) expect(variables).toContain(">"+name+"</code>");
    expect(variables.match(/class="data-type-card /g)).toHaveLength(4);
    for(const html of [variables,renderToStaticMarkup(<ConditionsLesson/>),renderToStaticMarkup(<CyclesLesson/>)]) {
      expect(html).toContain("teaching-block");
      expect(html).toContain("<ul");
      expect(html.replace(/&(?:[a-z]+|#(?:\d+|x[0-9a-f]+));/gi,"")).not.toContain(";");
    }
  });
  it("uses the same data, task, output and validation sections for every coding exercise",()=>{
    const variant=getMissionVariant(2);
    for(const topic of ["variables","conditions","cycles"] as const){
      const props={topic,run:2,variant};
      for(const html of [renderToStaticMarkup(<GuidedExercise {...props}/>),renderToStaticMarkup(<AutonomousExercise {...props}/>),renderToStaticMarkup(<MiniBossExercise {...props}/>)]) {
        for(const label of ["Dati disponibili","Cosa devi fare","Output richiesto","Verifica e vincoli"]) expect(html).toContain(label);
        expect(html).toContain("<ol");
        expect(html).toContain("<ul");
        expect(html.replace(/&(?:[a-z]+|#(?:\d+|x[0-9a-f]+));/gi,"")).not.toContain(";");
      }
    }
    const final=renderToStaticMarkup(<FinalBossExercise/>);
    expect(final).toContain("Dati disponibili");
    expect(final).toContain("8 casi");
    expect(final).toContain("Output richiesto");
    const auto=renderToStaticMarkup(<AutonomousExercise topic="variables" run={2} variant={variant}/>);
    expect(auto).toContain(variant.bakery.label);
    expect(auto).not.toContain("totale = prezzo * quantita");
  });
  it("keeps all question and feedback prose free of semicolons",()=>{
    for(const q of [...questionsForRun(2,1),...conditionsQuestions(2,1),...cyclesQuestions(2,1),...PLACEMENT_QUESTIONS.medium,...PLACEMENT_QUESTIONS.basic]){
      expect(q.question).not.toContain(";");
      expect(q.explanation).not.toContain(";");
    }
    expect(questionsForRun(0,0)[15].code).toContain("b = a");
    expect(conditionsQuestions(0,0)[15].code).toContain("elif");
  });
});

it("puts the earned reward and the next distinct world together on the victory screen",()=>{
 vi.stubGlobal("localStorage",{getItem:()=>JSON.stringify({briefingDone:true,lessonDone:true,exercisePassed:true,guidedLabDone:true,autonomousCodePassed:true,bossDone:true,xp:100,bossOutput:"11.0"})});
 try{
  const html=renderToStaticMarkup(<VariablesMission stopId="manager" onNextMission={()=>{}} onAdvance={()=>{}} onWorkingChanged={()=>{}} onUnlockRoute={()=>{}} onPriceUpdated={()=>{}} onEncounterUpdated={()=>{}}/>);
  expect(html).toContain("OGGETTO CONQUISTATO");
  expect(html).toContain("Chip delle variabili");
  expect(html).toContain("Prossima missione: Condizioni");
  expect(html).not.toContain("Codice Python per il mini-Boss");
 }finally{vi.unstubAllGlobals();}
});


it("starts practice at the briefing instead of restoring the earned victory",()=>{
 vi.stubGlobal("localStorage",{getItem:()=>JSON.stringify({run:0,briefingDone:true,lessonDone:true,exercisePassed:true,guidedLabDone:true,autonomousCodePassed:true,bossDone:true,xp:100})});
 try{const html=renderToStaticMarkup(<VariablesMission stopId="entrance" practiceRun={1} onAdvance={()=>{}} onWorkingChanged={()=>{}} onUnlockRoute={()=>{}} onPriceUpdated={()=>{}} onEncounterUpdated={()=>{}}/>);expect(html).toContain("Ho capito, iniziamo");expect(html).not.toContain("Vai alla lezione");}finally{vi.unstubAllGlobals();}
});


it("shows the new block puzzle, restores selection and keeps edited legacy drafts",()=>{
 const props={onAdvance:()=>{},onWorkingChanged:()=>{},onUnlockRoute:()=>{},onPriceUpdated:()=>{},onEncounterUpdated:()=>{}};
 const baseline={run:0,briefingDone:true,lessonDone:true,exercisePassed:true};
 const draft={run:0,guidedCode:"print(7)",autonomousCode:"",bossCode:"",quizAttempt:0,quizIndex:0,answers:[],feedback:false,quizScore:null};
 let saved:unknown=null;
 vi.stubGlobal("localStorage",{getItem:(key:string)=>JSON.stringify(key===missionDraftKey("nerd","variables")?saved:baseline)});
 try{
  const fresh=renderToStaticMarkup(<VariablesMission stopId="shelves" {...props}/>);
  expect(fresh).toContain("Ricomponi il codice");expect(fresh).not.toContain('aria-label="Laboratorio guidato Python"');
  saved={...draft,guidedCode:"",guidedPuzzle:[0]};
  expect(renderToStaticMarkup(<VariablesMission stopId="shelves" {...props}/>)).toContain("Rimuovi il blocco 1");
  saved=draft;
  const legacy=renderToStaticMarkup(<VariablesMission stopId="shelves" {...props}/>);
  expect(legacy).toContain("print(7)");expect(legacy).toContain('aria-label="Laboratorio guidato Python"');
 }finally{vi.unstubAllGlobals();}
});
