"use client";
import {useState} from "react";
import {CheckCircle2,RotateCcw,XCircle} from "lucide-react";
import type {AcademyQuestion} from "@/lib/academy";
export function AcademyPracticeQuiz({questions}:{questions:AcademyQuestion[]}){
 const [answers,setAnswers]=useState<Record<number,number>>({});const [submitted,setSubmitted]=useState(false);
 const score=questions.reduce((n,q,i)=>n+(answers[i]===q.answer?1:0),0);
 return <div className="vq-quiz"><div className="vq-quiz-head"><div><span className="vq-kicker">Knowledge check</span><h3>Test your understanding</h3></div><span>{questions.length} practice questions</span></div>
 {questions.map((q,i)=><fieldset className="vq-quiz-question" key={i} disabled={submitted}><legend>{i+1}. {q.question}</legend>{q.options.map((option,j)=><label className={submitted?(j===q.answer?"correct":answers[i]===j?"incorrect":""):""} key={j}><input type="radio" name={"q"+i} checked={answers[i]===j} onChange={()=>setAnswers(a=>({...a,[i]:j}))}/><span>{option}</span>{submitted&&j===q.answer&&<CheckCircle2 size={16}/ >}{submitted&&answers[i]===j&&j!==q.answer&&<XCircle size={16}/>}</label>)}{submitted&&<p className="vq-quiz-explanation">{q.explanation}</p>}</fieldset>)}
 <div className="vq-quiz-actions">{!submitted?<button className="vq-button-primary" disabled={Object.keys(answers).length!==questions.length} onClick={()=>setSubmitted(true)}>Check answers</button>:<><strong className="vq-quiz-score">You scored {score} of {questions.length}</strong><button className="vq-button-secondary" onClick={()=>{setAnswers({});setSubmitted(false)}}><RotateCcw size={15}/> Try again</button></>}</div>
 <p className="vq-quiz-note">Practice questions are learning aids only. They are not the paid certification examination and do not award a credential.</p></div>
}
