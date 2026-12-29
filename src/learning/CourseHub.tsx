import { COURSE_CATALOG, type CourseId } from "../game/courseCatalog";
import { readCareer } from "../game/navigation";
import { readAcademy } from "../game/academy";
import type { CharacterId } from "../game/characters";
import CareerCard from "./CareerCard";

export default function CourseHub({character,onChoose,onBack,onChangeCharacter}:{character:CharacterId;onChoose:(course:CourseId)=>void;onBack:()=>void;onChangeCharacter:()=>void}){
 const career=readCareer(character),academy=readAcademy(character,career);
 return <main className="app-shell course-shell academy-shell" aria-label="I miei corsi">
  <header className="course-top"><img className="game-logo" src={import.meta.env.BASE_URL+"assets/branding/codequest-logo.png"} alt="CODEQUEST"/><button className="scene-back" onClick={onBack}>← Menu principale</button></header>
  <h1>I miei corsi</h1>
  <CareerCard career={career} character={character} academy={academy} compact/>
  <div className="academy-overview"><div><strong>{academy.started}</strong><small>Corsi iniziati</small></div><div><strong>{academy.coursesCompleted}</strong><small>Corsi conclusi</small></div><div><strong>{academy.completed}</strong><small>Missioni superate</small></div></div>
  <section className="academy-course-list" aria-label="Percorsi disponibili">
  {COURSE_CATALOG.map(course=>{
   const progress=academy.courses.find(c=>c.course===course.id);
   if(!course.available||!progress)return <article className="academy-course academy-locked" key={course.id}><img src={import.meta.env.BASE_URL+course.icon} alt=""/><div><h2>{course.title}</h2><p>{course.description}</p><small>In preparazione{course.antagonist?" · "+course.antagonist:""}</small></div><span className="academy-lock" aria-label="Non ancora disponibile">🔒</span></article>;
   return <button className="academy-course academy-playable" key={course.id} onClick={()=>onChoose(course.id)} aria-label={course.title+" · "+(progress.started?"Prosegui corso":"Inizia corso")}><img src={import.meta.env.BASE_URL+course.icon} alt=""/><div><h2>{course.title}</h2><p>{progress.completed}/{progress.total} missioni · {progress.xp} XP corso</p><progress value={progress.completed} max={Math.max(1,progress.total)} aria-label={"Avanzamento "+course.title}/><small>{progress.checkpoint??"Percorso completato"}</small></div><span className="academy-arrow" aria-hidden="true">›</span></button>;
  })}
  </section>
  <button className="scene-back academy-change" onClick={onChangeCharacter}>Cambia personaggio</button>
 </main>;
}
